<?php

namespace App\Http\Controllers;

use App\Models\JumatBerkahEntry;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as DownloadResponse;

class JumatBerkahController extends Controller
{
    public function publicReport(Request $request): Response
    {
        $friday = $this->selectedFriday($request);

        $mealFriday = CarbonImmutable::parse($friday, config('app.business_timezone'))->subWeek()->toDateString();

        return Inertia::render('Public/JumatBerkah', $this->report($friday, $mealFriday));
    }

    public function index(Request $request): Response
    {
        $friday = $this->selectedFriday($request);

        return Inertia::render('JumatBerkah/Index', $this->report($friday) + [
            'today' => CarbonImmutable::today(config('app.business_timezone'))->toDateString(),
        ] + $this->weeklyTable($friday));
    }

    public function exportPdf(Request $request): DownloadResponse
    {
        $friday = $this->selectedFriday($request);

        return Pdf::loadView('jumat-berkah.entries-pdf', $this->weeklyTable($friday))
            ->setPaper('a4', 'landscape')
            ->download("jumat-berkah-{$friday}.pdf");
    }

    private function weeklyTable(string $friday): array
    {
        $columns = ['Jenis', 'Makanan / minuman', 'Jumlah', 'Tanggal donasi', 'Donatur / sumber', 'Catatan'];
        $entries = JumatBerkahEntry::where('friday', $friday)
            ->latest('id')->get(['id', 'type', 'quantity', 'item', 'unit', 'donor', 'note', 'donation_date'])
            ->map(fn (JumatBerkahEntry $entry) => $entry->toArray() + ['cells' => [
                match ($entry->type) {
                    'donation' => 'Donasi uang',
                    'expense' => 'Pengeluaran',
                    'meal' => 'Makanan / minuman',
                },
                $entry->item,
                $entry->type === 'meal'
                    ? number_format($entry->quantity, 0, ',', '.').' '.$entry->unit
                    : 'Rp '.number_format($entry->quantity, 0, ',', '.'),
                $entry->donation_date ? $this->formatDate($entry->donation_date) : null,
                $entry->donor,
                $entry->note,
            ]]);

        return ['entries' => $entries, 'columns' => $columns, 'weekLabel' => $this->formatDate($friday)];
    }

    private function formatDate(string $date): string
    {
        return CarbonImmutable::parse($date)->locale('id')->translatedFormat('j F Y');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validatedEntry($request);
        JumatBerkahEntry::create($data + ['created_by' => $request->user()->id]);

        return $this->backToWeek($data['friday'], 'Catatan berhasil disimpan.');
    }

    public function update(Request $request, JumatBerkahEntry $entry): RedirectResponse
    {
        $data = $this->validatedEntry($request);
        $entry->update($data);

        return $this->backToWeek($data['friday'], 'Catatan berhasil diperbarui.');
    }

    public function destroy(JumatBerkahEntry $entry): RedirectResponse
    {
        $entry->delete();

        return $this->backToWeek($entry->friday, 'Catatan berhasil dihapus.');
    }

    private function validatedEntry(Request $request): array
    {
        $data = $request->validate([
            'friday' => ['bail', 'required', 'date_format:Y-m-d', 'before_or_equal:'.$this->currentFriday(),
                function ($attribute, $value, $fail) {
                    if (! CarbonImmutable::parse($value, config('app.business_timezone'))->isFriday()) {
                        $fail('Pilih tanggal hari Jumat.');
                    }
                }],
            'donation_date' => ['exclude_if:type,expense', 'nullable', 'date_format:Y-m-d',
                'before_or_equal:'.CarbonImmutable::today(config('app.business_timezone'))->toDateString()],
            'type' => ['required', Rule::in(JumatBerkahEntry::TYPES)],
            'quantity' => ['required', 'integer', 'min:1', 'max:'.($request->input('type') === 'meal' ? '1000000' : '999999999999')],
            'item' => ['exclude_unless:type,meal', 'required', 'string', 'max:100'],
            'unit' => ['exclude_unless:type,meal', 'required', 'string', 'max:30'],
            'donor' => ['nullable', 'string', 'max:100'],
            'note' => ['nullable', 'string', 'max:255'],
        ], [
            'friday.required' => 'Masukkan tanggal Jumat.',
            'friday.date_format' => 'Masukkan tanggal yang valid.',
            'friday.before_or_equal' => 'Pilih Jumat minggu ini atau sebelumnya.',
            'donation_date.date_format' => 'Masukkan tanggal donasi yang valid.',
            'donation_date.before_or_equal' => 'Tanggal donasi tidak boleh setelah hari ini.',
            'type.required' => 'Pilih jenis catatan.',
            'type.in' => 'Pilih jenis catatan yang tersedia.',
            'quantity.required' => 'Masukkan nominal atau jumlah porsi.',
            'quantity.integer' => 'Masukkan angka bulat tanpa titik atau koma.',
            'quantity.min' => 'Jumlah harus lebih besar dari nol.',
            'quantity.max' => 'Jumlah melebihi batas yang diperbolehkan.',
            'item.required' => 'Masukkan nama makanan atau minuman.',
            'item.max' => 'Nama makanan atau minuman maksimal 100 karakter.',
            'unit.required' => 'Masukkan satuan, misalnya bungkus atau cup.',
            'unit.max' => 'Satuan maksimal 30 karakter.',
            'donor.max' => 'Nama donatur atau sumber maksimal 100 karakter.',
            'note.max' => 'Catatan maksimal 255 karakter.',
        ]);

        if ($data['type'] === 'meal') {
            $data['unit'] = mb_strtolower($data['unit']);
        }

        if ($data['type'] === 'expense') {
            $data['donation_date'] = null;
        }

        return $data + ['item' => null, 'unit' => null, 'donor' => null, 'note' => null];
    }

    private function report(string $friday, ?string $mealFriday = null): array
    {
        $totals = JumatBerkahEntry::where('friday', '<=', $friday)
            ->select('type')
            ->selectRaw('SUM(CASE WHEN friday = ? THEN quantity ELSE 0 END) AS weekly_total', [$friday])
            ->selectRaw('SUM(CASE WHEN friday < ? THEN quantity ELSE 0 END) AS earlier_total', [$friday])
            ->groupBy('type')->get()->keyBy('type');

        $incoming = (int) ($totals->get('donation')->weekly_total ?? 0);
        $expenses = (int) ($totals->get('expense')->weekly_total ?? 0);
        $opening = (int) ($totals->get('donation')->earlier_total ?? 0)
            - (int) ($totals->get('expense')->earlier_total ?? 0);
        $current = $this->currentFriday();
        $mealFriday ??= $friday;
        $meals = JumatBerkahEntry::where('friday', $mealFriday)->where('type', 'meal')
            ->orderBy('id')->get(['item', 'unit', 'quantity'])
            ->groupBy(fn (JumatBerkahEntry $entry) => json_encode([mb_strtolower($entry->item), $entry->unit]))
            ->map(fn ($entries) => [
                'item' => $entries->first()->item,
                'unit' => $entries->first()->unit,
                'quantity' => $entries->sum('quantity'),
            ])->values();

        return [
            'friday' => $friday,
            'currentFriday' => $current,
            'weeks' => JumatBerkahEntry::distinct()->pluck('friday')
                ->push($current, $friday)->unique()->sortDesc()->values(),
            'meals' => $meals,
            'mealFriday' => $mealFriday,
            'summary' => [
                'opening' => $opening,
                'incoming' => $incoming,
                'expenses' => $expenses,
                'closing' => $opening + $incoming - $expenses,
            ],
        ];
    }

    private function selectedFriday(Request $request): string
    {
        $current = $this->currentFriday();
        $friday = $request->query('week') ?? $current;
        abort_unless(is_string($friday) && preg_match('/^\d{4}-\d{2}-\d{2}$/D', $friday), 404);
        [$year, $month, $day] = array_map('intval', explode('-', $friday));
        abort_unless(checkdate($month, $day, $year), 404);
        $date = CarbonImmutable::parse($friday, config('app.business_timezone'));
        abort_unless($date->toDateString() === $friday && $date->isFriday() && $friday <= $current, 404);

        return $friday;
    }

    private function currentFriday(): string
    {
        return CarbonImmutable::today(config('app.business_timezone'))->startOfWeek(CarbonInterface::MONDAY)->addDays(4)->toDateString();
    }

    private function backToWeek(string $friday, string $message): RedirectResponse
    {
        return redirect()->route('jumat-berkah.index', ['week' => $friday])->with('success', $message);
    }
}
