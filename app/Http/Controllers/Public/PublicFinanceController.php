<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Cashbox;
use App\Models\Transaction;
use App\Support\CashBalance;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicFinanceController extends Controller
{
    public function index(Request $request)
    {
        [$year, $month] = $this->filters($request);
        $query = $this->publicTransactions($year, $month);

        $stats = [
            'total_pemasukan' => (clone $query)->where('jenis', 'pemasukan')->sum('jumlah'),
            'total_pengeluaran' => (clone $query)->where('jenis', 'pengeluaran')->sum('jumlah'),
            'jumlah_transaksi' => (clone $query)->count(),
            'tahun' => $year,
            'bulan' => $month ? Carbon::create($year, $month, 1)->locale('id')->translatedFormat('F') : 'Semua Bulan',
        ];
        $stats['saldo'] = $stats['total_pemasukan'] - $stats['total_pengeluaran'];

        $stats['opening_label'] = $this->openingLabel($year, $month);
        $stats['saldo_bulan_lalu'] = $this->previousBalance($year, $month);
        $stats['total_saldo'] = round($stats['saldo'] + $stats['saldo_bulan_lalu'], 2);

        // === GRAFIK BULANAN (12 bulan) ===
        $monthlyChart = $this->publicTransactions($year)
            ->select('tanggal')
            ->selectRaw('SUM(CASE WHEN jenis = ? THEN jumlah ELSE 0 END) as pemasukan', ['pemasukan'])
            ->selectRaw('SUM(CASE WHEN jenis = ? THEN jumlah ELSE 0 END) as pengeluaran', ['pengeluaran'])
            ->groupBy('tanggal')
            ->orderBy('tanggal')
            ->get()
            ->groupBy(fn (Transaction $transaction) => $transaction->tanggal->locale('id')->translatedFormat('M'))
            ->map(fn ($days) => [
                'pemasukan' => (float) $days->sum('pemasukan'),
                'pengeluaran' => (float) $days->sum('pengeluaran'),
            ]);

        // === BREAKDOWN PER KATEGORI ===
        $categoriesBreakdown = (clone $query)->with('category')
            ->selectRaw('category_id, jenis, SUM(jumlah) as total')
            ->groupBy('category_id', 'jenis')
            ->get()
            ->groupBy('jenis')
            ->map(fn($items) => $items->map(fn($item) => [
                'id' => $item->category_id,
                'nama' => $item->category->nama ?? 'Lainnya',
                'warna' => $item->category->warna ?? '#6b7280',
                'total' => (float) $item->total,
            ]));

        // === RIWAYAT TRANSAKSI ===
        $transactions = (clone $query)->with('category')
            ->orderBy('tanggal', 'desc')
            ->orderBy('created_at', 'desc')
            ->orderByDesc('id')
            ->paginate(20, ['id', 'no_transaksi', 'tanggal', 'jenis', 'jumlah', 'keterangan', 'category_id', 'bukti'])
            ->appends(['year' => $year, 'month' => $month])
            ->through(fn($t) => [
                'id' => $t->id,
                'no_transaksi' => $t->no_transaksi,
                'tanggal' => $t->tanggal->locale('id')->translatedFormat('d M Y'),
                'jenis' => $t->jenis,
                'jumlah' => (float) $t->jumlah,
                'keterangan' => $t->keterangan,
                'bukti' => $t->bukti,
                'kategori' => [
                    'nama' => $t->category->nama ?? '-',
                    'warna' => $t->category->warna ?? '#6b7280',
                ],
            ]);

        // === DAFTAR TAHUN & BULAN UNTUK FILTER ===
        $availableYears = $this->publicTransactions()
            ->orderByDesc('tanggal')
            ->distinct()
            ->pluck('tanggal')
            ->map(fn (Carbon $date) => $date->year)
            ->push($year, Carbon::now(config('app.business_timezone'))->year)
            ->unique()
            ->sortDesc()
            ->values();

        $months = collect(range(1, 12))->mapWithKeys(fn ($m) => [
            $m => Carbon::create($year, $m, 1)->locale('id')->translatedFormat('F'),
        ]);

        return Inertia::render('Public/Finance/Index', [
            'stats' => $stats,
            'cashBalance' => CashBalance::current(),
            'monthly_chart' => $monthlyChart,
            'categories_breakdown' => [
                'pemasukan' => $categoriesBreakdown->get('pemasukan', collect()),
                'pengeluaran' => $categoriesBreakdown->get('pengeluaran', collect()),
            ],
            'transactions' => $transactions,
            'filters' => [
                'years' => $availableYears,
                'months' => $months,
                'selected_year' => (int) $year,
                'selected_month' => $month ? (int) $month : null,
            ],
        ]);
    }

    /**
     * Download laporan keuangan dalam bentuk PDF
     */
    public function download(Request $request)
    {
        [$year, $month] = $this->filters($request);
        $transactions = $this->publicTransactions($year, $month)
            ->with('category')
            ->orderByDesc('tanggal')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->get();

        $pemasukan = $transactions->where('jenis', 'pemasukan')->sum('jumlah');
        $pengeluaran = $transactions->where('jenis', 'pengeluaran')->sum('jumlah');

        $previousBalance = $this->previousBalance($year, $month);

        // Render ke PDF
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('public.finance.report', [
            'transactions' => $transactions,
            'pemasukan' => $pemasukan,
            'pengeluaran' => $pengeluaran,
            'saldo' => $pemasukan - $pengeluaran,
            'opening_label' => $this->openingLabel($year, $month),
            'saldo_bulan_lalu' => $previousBalance,
            'total_saldo' => round($pemasukan - $pengeluaran + $previousBalance, 2),
            'periode' => $month
                ? Carbon::create($year, $month, 1)->locale('id')->translatedFormat('F Y')
                : "Tahun {$year}",
        ])->setPaper('a4', 'landscape');

        $filename = 'laporan_keuangan_' . ($month ? "{$year}_{$month}" : $year) . '.pdf';

        return $pdf->download($filename);
    }

    private function openingLabel(int $year, ?int $month): string
    {
        $previous = Carbon::create($year, $month ?? 1, 1)->subMonth()->locale('id');

        return 'Saldo Akhir '.$previous->translatedFormat($month ? 'F Y' : 'Y');
    }

    private function previousBalance(int $year, ?int $month): float
    {
        $start = Carbon::create($year, $month ?? 1, 1)->toDateString();
        $earlier = $this->publicTransactions()->where('tanggal', '<', $start);

        return round(Cashbox::sum('saldo_awal')
            + (clone $earlier)->where('jenis', 'pemasukan')->sum('jumlah')
            - (clone $earlier)->where('jenis', 'pengeluaran')->sum('jumlah'), 2);
    }

    private function filters(Request $request): array
    {
        $year = filter_var($request->query('year'), FILTER_VALIDATE_INT, [
            'options' => ['min_range' => 1000, 'max_range' => 9998],
        ]);
        $month = filter_var($request->query('month'), FILTER_VALIDATE_INT, [
            'options' => ['min_range' => 1, 'max_range' => 12],
        ]);

        if ($year === false) {
            $year = Carbon::now(config('app.business_timezone'))->year;
        }

        return [$year, $month ?: null];
    }

    private function publicTransactions(?int $year = null, ?int $month = null): Builder
    {
        $query = Transaction::approved()
            ->where('tanggal', '<=', Carbon::today(config('app.business_timezone'))->toDateString());

        if ($year !== null) {
            $start = Carbon::create($year, $month ?? 1, 1)->startOfDay();
            $end = $month === null ? $start->copy()->addYear() : $start->copy()->addMonth();

            $query->where('tanggal', '>=', $start->toDateString())
                ->where('tanggal', '<', $end->toDateString());
        }

        return $query;
    }
}
