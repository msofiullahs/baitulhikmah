<?php

namespace Tests\Feature;

use App\Models\Cashbox;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Mockery;
use Tests\TestCase;

class PublicFinanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_finance_page_and_monthly_report_include_only_approved_public_transactions(): void
    {
        $this->travelTo(Carbon::parse('2026-12-02', 'Asia/Jakarta'));

        $cashbox = Cashbox::create(['nama' => 'Kas Umum', 'kode' => 'UMUM']);
        $category = TransactionCategory::create(['nama' => 'Umum', 'tipe' => 'pemasukan']);
        $transactions = [
            ['PUBLIC-IN', '2025-12-01', 'pemasukan', 125, 'approved', true],
            ['PUBLIC-OUT', '2025-12-31', 'pengeluaran', 50, 'approved', true],
            ['PRIVATE', '2025-12-12', 'pemasukan', 900, 'approved', false],
            ['PENDING', '2025-12-12', 'pemasukan', 800, 'pending', true],
            ['NEXT-YEAR', '2026-01-01', 'pemasukan', 700, 'approved', true],
        ];

        foreach ($transactions as [$number, $date, $type, $amount, $status, $public]) {
            $transaction = new Transaction([
                'no_transaksi' => $number,
                'cashbox_id' => $cashbox->id,
                'category_id' => $category->id,
                'tanggal' => $date,
                'jenis' => $type,
                'jumlah' => $amount,
                'status' => $status,
            ]);
            $transaction->is_public = $public;
            $transaction->save();
        }

        $this->get(route('public.finance', ['year' => 2024]))->assertInertia(fn (Assert $page) => $page
            ->where('filters.years', [2026, 2025, 2024])
            ->where('stats.jumlah_transaksi', 0));

        $period = ['year' => 2025, 'month' => 12];
        $this->get(route('public.finance', $period))->assertInertia(fn (Assert $page) => $page
            ->where('stats.bulan', 'Desember')
            ->where('stats.jumlah_transaksi', 2)
            ->where('stats.saldo', 75)
            ->where('monthly_chart.Des.pemasukan', 125)
            ->where('monthly_chart.Des.pengeluaran', 50)
            ->where('filters.years', [2026, 2025]));

        Pdf::partialMock()->shouldReceive('loadView')
            ->once()
            ->with('public.finance.report', Mockery::on(fn (array $data) =>
                $data['periode'] === 'Desember 2025'
                && $data['saldo'] === 75.0
                && $data['transactions']->pluck('no_transaksi')->all() === ['PUBLIC-IN', 'PUBLIC-OUT']
            ))
            ->andReturnSelf();
        Pdf::shouldReceive('download')->once()->with('laporan_keuangan_2025_12.pdf')
            ->andReturn(response('PDF'));

        $this->get(route('public.finance.download', $period))->assertOk();
    }

    public function test_empty_annual_and_monthly_reports_download_as_pdfs(): void
    {
        foreach ([null, 12] as $month) {
            $parameters = ['year' => 2025, 'month' => $month];
            $suffix = $month === null ? '2025' : "2025_{$month}";
            $response = $this->get(route('public.finance.download', $parameters))
                ->assertOk()
                ->assertHeader('Content-Type', 'application/pdf')
                ->assertDownload("laporan_keuangan_{$suffix}.pdf");

            $this->assertStringStartsWith('%PDF-', $response->getContent());
        }
    }
}
