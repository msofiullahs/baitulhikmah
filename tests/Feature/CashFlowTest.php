<?php

namespace Tests\Feature;

use App\Models\Cashbox;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class CashFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_jakarta_new_year_carries_balance_and_resets_monthly_activity(): void
    {
        $this->travelTo(now()->parse('2026-12-31 17:05:00 UTC'));
        $this->actingAs(User::factory()->create());
        $box = Cashbox::create(['nama' => 'Kas', 'kode' => 'KAS', 'saldo_awal' => 100]);
        $category = TransactionCategory::create(['nama' => 'Infak', 'tipe' => 'pemasukan']);
        foreach ([
            ['2026-01-01', 'pemasukan', 200, 'approved'],
            ['2026-12-31', 'pengeluaran', 50, 'approved'],
            ['2027-01-01', 'pemasukan', 30, 'approved'],
            ['2027-01-01', 'pengeluaran', 10, 'approved'],
            ['2027-01-01', 'pemasukan', 80, 'pending'],
            ['2027-01-02', 'pemasukan', 60, 'approved'],
        ] as $i => [$tanggal, $jenis, $jumlah, $status]) {
            Transaction::create(compact('tanggal', 'jenis', 'jumlah', 'status') + [
                'no_transaksi' => "TEST-$i",
                'cashbox_id' => $box->id,
                'category_id' => $category->id,
            ]);
        }

        foreach (['dashboard', 'transactions.index'] as $route) {
            $response = $this->get(route($route))->assertOk()->assertInertia(fn (Assert $page) => $page
                ->where('stats.total_saldo', 270)
                ->where('stats.pemasukan_bulan_ini', 30)
                ->where('stats.pengeluaran_bulan_ini', 10));
            if ($route === 'dashboard') {
                $response->assertInertia(fn (Assert $page) => $page
                    ->has('chart_data.labels', 12)
                    ->where('chart_data.labels.10', 'Des 2026')
                    ->where('chart_data.labels.11', 'Jan 2027')
                    ->where('chart_data.pengeluaran.10', 50)
                    ->where('chart_data.pemasukan.11', 30)
                    ->where('chart_data.pengeluaran.11', 10));
            }
        }
    }
}
