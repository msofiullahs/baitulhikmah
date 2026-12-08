<?php

namespace App\Http\Controllers\Reports;

use App\Exports\FinanceReportExport;
use App\Http\Controllers\Controller;
use App\Models\Transaction;
use App\Models\Jamaah;
use App\Models\Activity;
use App\Models\Donation;
use App\Models\Asset;
use App\Models\AssetCategory;
use App\Models\Cashbox;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Maatwebsite\Excel\Facades\Excel;
use PhpOffice\PhpSpreadsheet\Cell\Cell;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class ReportController extends Controller
{
    public function index()
    {
        return Inertia::render('Reports/Index', [
            'summary' => $this->getSummary(),
        ]);
    }

    public function finance(Request $request)
    {
        $filters = $this->financeFilters($request);
        $query = $this->financeQuery($filters);

        $transactions = $query->with('creator')->paginate(50)->withQueryString();

        $summary = [
            'total_pemasukan' => (clone $query)->where('jenis', 'pemasukan')->sum('jumlah'),
            'total_pengeluaran' => (clone $query)->where('jenis', 'pengeluaran')->sum('jumlah'),
            'saldo' => 0,
        ];
        $summary['saldo'] = $summary['total_pemasukan'] - $summary['total_pengeluaran'];

        // Get categories for filter
        $categories = DB::table('transaction_categories')->get();

        return Inertia::render('Reports/Finance', [
            'transactions' => $transactions,
            'summary' => $summary,
            'filters' => $filters,
            'categories' => $categories,
            'cashboxes' => Cashbox::orderBy('nama')->get(['id', 'nama']),
        ]);
    }

    public function exportFinance(Request $request): BinaryFileResponse
    {
        $filters = $this->financeFilters($request);
        $filename = "laporan-keuangan-{$filters['startDate']}-{$filters['endDate']}.xlsx";

        $originalBinder = Cell::getValueBinder();

        try {
            return Excel::download(new FinanceReportExport($this->financeQuery($filters)), $filename);
        } finally {
            Cell::setValueBinder($originalBinder);
        }
    }

    private function financeFilters(Request $request): array
    {
        $input = $request->validate([
            'start_date' => ['nullable', 'date_format:Y-m-d'],
            'end_date' => ['nullable', 'date_format:Y-m-d'],
            'type' => ['nullable', 'in:all,pemasukan,pengeluaran'],
            'category' => ['nullable', 'regex:/^(all|[0-9]+)$/'],
            'kas_box' => ['nullable', 'regex:/^(all|[0-9]+)$/'],
        ]);

        $now = Carbon::now(config('app.business_timezone'));

        return [
            'startDate' => $input['start_date'] ?? $now->copy()->startOfMonth()->toDateString(),
            'endDate' => $input['end_date'] ?? $now->copy()->endOfMonth()->toDateString(),
            'type' => $input['type'] ?? 'all',
            'category' => $input['category'] ?? 'all',
            'kasBox' => $input['kas_box'] ?? 'all',
        ];
    }

    private function financeQuery(array $filters): Builder
    {
        ['startDate' => $startDate, 'endDate' => $endDate, 'type' => $type,
            'category' => $category, 'kasBox' => $kasBox] = $filters;

        $query = Transaction::with(['category', 'cashbox'])
            ->whereBetween('tanggal', [$startDate, $endDate])
            ->orderByDesc('tanggal')
            ->orderByDesc('id');

        if ($type !== 'all') {
            $query->where('jenis', $type);
        }

        if ($category !== 'all') {
            $query->where('category_id', $category);
        }

        if ($kasBox !== 'all') {
            $query->where('cashbox_id', $kasBox);
        }

        return $query;
    }

    public function jamaah(Request $request)
    {
        $status = $request->input('status', 'all');
        $gender = $request->input('gender', 'all');
        $category = $request->input('category', 'all');

        $query = Jamaah::with('categories');

        if ($status !== 'all') {
            $query->where('status', $status);
        }

        if ($gender !== 'all') {
            $query->where('jenis_kelamin', $gender);
        }

        if ($category !== 'all') {
            $query->whereHas('categories', fn($q) => $q->whereKey($category));
        }

        $jamaahs = $query->paginate(50)->withQueryString();

        $demographics = [
            'total' => Jamaah::count(),
            'aktif' => Jamaah::where('status', 'aktif')->count(),
            'laki_laki' => Jamaah::where('jenis_kelamin', 'L')->count(),
            'perempuan' => Jamaah::where('jenis_kelamin', 'P')->count(),
            'by_status' => Jamaah::selectRaw('status, COUNT(*) as count')->groupBy('status')->get(),
            'by_category' => DB::table('category_jamaahs')
                ->join('jamaah_category', 'category_jamaahs.id', '=', 'jamaah_category.category_jamaah_id')
                ->selectRaw('category_jamaahs.nama, COUNT(*) as count')
                ->groupBy('category_jamaahs.id', 'category_jamaahs.nama')
                ->get(),
        ];

        $categories = DB::table('category_jamaahs')->get();

        return Inertia::render('Reports/Jamaah', [
            'jamaahs' => $jamaahs,
            'demographics' => $demographics,
            'filters' => compact('status', 'gender', 'category'),
            'categories' => $categories,
        ]);
    }

    public function activities(Request $request)
    {
        $startDate = $request->input('start_date', Carbon::now(config('app.business_timezone'))->startOfMonth()->format('Y-m-d'));
        $endDate = $request->input('end_date', Carbon::now(config('app.business_timezone'))->endOfMonth()->format('Y-m-d'));
        $category = $request->input('category', 'all');
        $status = $request->input('status', 'all');

        $query = Activity::with('creator')
            ->whereBetween('tanggal_mulai', [$startDate, $endDate])
            ->orderBy('tanggal_mulai', 'desc');

        if ($category !== 'all') {
            $query->where('kategori', $category);
        }

        if ($status !== 'all') {
            $query->where('status', $status);
        }

        $activities = $query->paginate(50)->withQueryString();

        $summary = [
            'total' => (clone $query)->count(),
            'total_anggaran' => (clone $query)->sum('anggaran'),
            'by_category' => Activity::selectRaw('kategori, COUNT(*) as count')
                ->whereBetween('tanggal_mulai', [$startDate, $endDate])
                ->groupBy('kategori')
                ->get(),
            'by_status' => Activity::selectRaw('status, COUNT(*) as count')
                ->whereBetween('tanggal_mulai', [$startDate, $endDate])
                ->groupBy('status')
                ->get(),
        ];

        return Inertia::render('Reports/Activities', [
            'activities' => $activities,
            'summary' => $summary,
            'filters' => compact('startDate', 'endDate', 'category', 'status'),
        ]);
    }

    public function ziswaf(Request $request)
    {
        $startDate = $request->input('start_date', Carbon::now(config('app.business_timezone'))->startOfMonth()->format('Y-m-d'));
        $endDate = $request->input('end_date', Carbon::now(config('app.business_timezone'))->endOfMonth()->format('Y-m-d'));
        $type = $request->input('type', 'all');

        $query = Donation::with('category')->whereBetween('tanggal', [$startDate, $endDate]);

        if ($type !== 'all') {
            $query->whereHas('category', fn ($category) => $category->where('kategori', $type));
        }

        $donations = $query->orderBy('tanggal', 'desc')->paginate(50)->withQueryString();

        $summary = [
            'total' => (clone $query)->sum('jumlah'),
            'by_type' => Donation::join('ziswaf_categories', 'ziswaf_categories.id', '=', 'donations.ziswaf_category_id')
                ->selectRaw('ziswaf_categories.kategori as jenis, COUNT(*) as count, SUM(donations.jumlah) as total')
                ->whereBetween('donations.tanggal', [$startDate, $endDate])
                ->groupBy('ziswaf_categories.kategori')
                ->get(),
            'by_month' => Donation::selectRaw('DATE_FORMAT(tanggal, "%Y-%m") as month, SUM(jumlah) as total')
                ->whereBetween('tanggal', [$startDate, $endDate])
                ->groupBy('month')
                ->orderBy('month')
                ->get(),
        ];

        return Inertia::render('Reports/Ziswaf', [
            'donations' => $donations,
            'summary' => $summary,
            'filters' => compact('startDate', 'endDate', 'type'),
        ]);
    }

    public function assets(Request $request)
    {
        $condition = $request->input('condition', 'all');
        $category = $request->input('category', 'all');

        $query = Asset::with('category');

        if ($condition !== 'all') {
            $query->where('kondisi', $condition);
        }

        if ($category !== 'all') {
            $query->where('category_id', $category);
        }

        $assets = $query->paginate(50)->withQueryString();

        $summary = [
            'total_aset' => Asset::count(),
            'nilai_buku' => Asset::sum('nilai_sisa'),
            'by_condition' => Asset::selectRaw('kondisi, COUNT(*) as count, SUM(nilai_sisa) as value')
                ->groupBy('kondisi')
                ->get(),
            'by_category' => Asset::join('asset_categories', 'asset_categories.id', '=', 'assets.category_id')
                ->selectRaw('asset_categories.id as category_id, asset_categories.nama as kategori, COUNT(*) as count, SUM(assets.nilai_sisa) as value')
                ->groupBy('asset_categories.id', 'asset_categories.nama')
                ->get(),
        ];

        return Inertia::render('Reports/Assets', [
            'assets' => $assets,
            'categories' => AssetCategory::orderBy('nama')->get(['id', 'nama']),
            'summary' => $summary,
            'filters' => compact('condition', 'category'),
        ]);
    }

    private function getSummary()
    {
        return [
            'total_jamaah' => Jamaah::where('status', 'aktif')->count(),
            'total_kegiatan' => Activity::where('status', 'dijadwalkan')->count(),
            'pemasukan_bulan_ini' => Transaction::where('jenis', 'pemasukan')
                ->whereMonth('tanggal', Carbon::now(config('app.business_timezone'))->month)
                ->whereYear('tanggal', Carbon::now(config('app.business_timezone'))->year)
                ->sum('jumlah'),
            'pengeluaran_bulan_ini' => Transaction::where('jenis', 'pengeluaran')
                ->whereMonth('tanggal', Carbon::now(config('app.business_timezone'))->month)
                ->whereYear('tanggal', Carbon::now(config('app.business_timezone'))->year)
                ->sum('jumlah'),
            'total_donasi' => Donation::sum('jumlah'),
        ];
    }
}
