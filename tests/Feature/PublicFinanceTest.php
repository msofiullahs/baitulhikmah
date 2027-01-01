<?php

namespace Tests\Feature;

use App\Models\Cashbox;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Mockery;
use Tests\TestCase;

class PublicFinanceTest extends TestCase
{
    use RefreshDatabase;

    public function test_finance_page_and_monthly_report_include_approved_transactions_regardless_of_publication(): void
    {
        $this->travelTo(Carbon::parse('2026-12-02', 'Asia/Jakarta'));

        $cashbox = Cashbox::create(['nama' => 'Kas Umum', 'kode' => 'UMUM']);
        $category = TransactionCategory::create(['nama' => 'Umum', 'tipe' => 'pemasukan']);
        $transactions = [
            ['PUBLIC-IN', '2025-12-01', 'pemasukan', 125, 'approved', true],
            ['PUBLIC-OUT', '2025-12-31', 'pengeluaran', 50, 'approved', true],
            ['LEGACY-IN', '2025-12-12', 'pemasukan', 900, 'approved', false],
            ['PENDING', '2025-12-12', 'pemasukan', 800, 'pending', true],
            ['NEXT-YEAR', '2026-01-01', 'pemasukan', 700, 'approved', true],
            ['CURRENT-MONTH', '2026-12-01', 'pengeluaran', 25, 'approved', true],
            ['FUTURE', '2026-12-31', 'pengeluaran', 100, 'approved', true],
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
            $transaction->bukti = match ($number) {
                'PUBLIC-OUT' => 'transactions/receipt.jpg',
                'PENDING' => 'transactions/pending.pdf',
                default => null,
            };
            $transaction->is_public = $public;
            $transaction->save();
        }

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('finance_highlight.total_pemasukan', 0)
            ->where('finance_highlight.total_pengeluaran', 25)
            ->where('finance_highlight.total_saldo', 1650));

        $this->get(route('public.finance', ['year' => 2024]))->assertInertia(fn (Assert $page) => $page
            ->where('filters.years', [2026, 2025, 2024])
            ->where('stats.jumlah_transaksi', 0));

        $this->get(route('public.finance', ['year' => 2026]))->assertInertia(fn (Assert $page) => $page
            ->where('stats.saldo_bulan_lalu', 975)
            ->where('stats.total_pengeluaran', 25)
            ->where('stats.total_saldo', 1650));

        $period = ['year' => 2025, 'month' => 12];
        $this->get(route('public.finance', $period))->assertInertia(fn (Assert $page) => $page
            ->where('stats.bulan', 'Desember')
            ->where('stats.jumlah_transaksi', 3)
            ->where('stats.saldo', 975)
            ->has('transactions.data', 3)
            ->where('transactions.data.0.bukti', 'transactions/receipt.jpg')
            ->where('transactions.data.1.bukti', null)
            ->where('monthly_chart.Des.pemasukan', 1025)
            ->where('monthly_chart.Des.pengeluaran', 50)
            ->where('filters.years', [2026, 2025]));

        $this->get(route('public.finance', ['year' => 2026, 'month' => 1]))
            ->assertInertia(fn (Assert $page) => $page
                ->where('stats.saldo_bulan_lalu', 975)
                ->where('stats.total_saldo', 1675));

        Pdf::partialMock()->shouldReceive('loadView')
            ->once()
            ->with('public.finance.report', Mockery::on(fn (array $data) =>
                $data['periode'] === 'Desember 2025'
                && $data['saldo'] === 975.0
                && $data['transactions']->pluck('no_transaksi')->all() === ['PUBLIC-OUT', 'LEGACY-IN', 'PUBLIC-IN']
            ))
            ->andReturnSelf();
        Pdf::shouldReceive('setPaper')->once()->with('a4', 'landscape')->andReturnSelf();
        Pdf::shouldReceive('download')->once()->with('laporan_keuangan_2025_12.pdf')
            ->andReturn(response('PDF'));

        $this->get(route('public.finance.download', $period))->assertOk();
    }

    public function test_transactions_appear_automatically_and_history_is_paginated(): void
    {
        $this->travelTo(Carbon::parse('2026-12-02', 'Asia/Jakarta'));
        $this->actingAs(User::factory()->create());

        $cashbox = Cashbox::create(['nama' => 'Kas Umum', 'kode' => 'UMUM']);
        $category = TransactionCategory::create(['nama' => 'Umum', 'tipe' => 'pemasukan']);
        $entry = [
            'cashbox_id' => $cashbox->id,
            'category_id' => $category->id,
            'tanggal' => '2025-12-01',
            'jenis' => 'pemasukan',
            'jumlah' => '125',
            'metode' => 'tunai',
        ];

        $this->post(route('transactions.store'), $entry)
            ->assertRedirect(route('transactions.index'))
            ->assertSessionHasNoErrors();

        $this->get(route('public.finance'))->assertInertia(fn (Assert $page) => $page
            ->where('filters.selected_year', 2026)
            ->where('stats.opening_label', 'Saldo Akhir 2025')
            ->where('stats.saldo_bulan_lalu', 125)
            ->where('stats.total_pemasukan', 0)
            ->where('stats.total_saldo', 125)
            ->where('stats.jumlah_transaksi', 0));

        $this->get(route('public.finance', ['year' => 2025]))->assertInertia(fn (Assert $page) => $page
            ->where('filters.selected_year', 2025)
            ->where('stats.jumlah_transaksi', 1));

        $transaction = Transaction::sole();

        for ($i = 1; $i <= 20; $i++) {
            $transaction->replicate()->fill(['no_transaksi' => "TRX-20251201-{$i}"])->save();
        }

        $this->get(route('public.finance', ['year' => 2025, 'month' => 12, 'page' => 2]))
            ->assertInertia(fn (Assert $page) => $page
                ->where('filters.selected_month', 12)
                ->where('stats.jumlah_transaksi', 21)
                ->has('transactions.data', 1)
                ->where('transactions.data.0.id', $transaction->id));
    }

    public function test_cash_balance_is_saved_from_the_dashboard_and_shared_on_public_finance(): void
    {
        $amounts = ['saldo_tunai' => '125000.25', 'saldo_rekening' => '0'];
        $this->put(route('transactions.cash-balance.update'), $amounts)->assertRedirect(route('login'));

        $this->actingAs(User::factory()->create())
            ->from(route('transactions.index'))
            ->put(route('transactions.cash-balance.update'), $amounts)
            ->assertRedirect(route('transactions.index'))
            ->assertSessionHasNoErrors();

        $this->get(route('transactions.index'))->assertInertia(fn (Assert $page) => $page
            ->where('cashBalance', $amounts));

        $this->put(route('transactions.cash-balance.update'), [
            'saldo_tunai' => '-1',
            'saldo_rekening' => '15.555',
        ])->assertSessionHasErrors(['saldo_tunai', 'saldo_rekening']);

        $this->post(route('logout'));
        $this->get(route('public.finance', ['year' => 2025, 'month' => 12]))
            ->assertInertia(fn (Assert $page) => $page->where('cashBalance', $amounts));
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
