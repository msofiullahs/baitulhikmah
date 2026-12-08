<?php

namespace Tests\Feature;

use App\Models\Cashbox;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransactionDescriptionTest extends TestCase
{
    use RefreshDatabase;

    public function test_transaction_description_can_be_omitted_on_create_and_cleared_on_edit(): void
    {
        $this->actingAs(User::factory()->create());

        $cashbox = Cashbox::create(['nama' => 'Kas Umum', 'kode' => 'UMUM']);
        $category = TransactionCategory::create(['nama' => 'Infak', 'tipe' => 'pemasukan']);
        $entry = [
            'cashbox_id' => $cashbox->id,
            'category_id' => $category->id,
            'jenis' => 'pemasukan',
            'jumlah' => '25000',
            'tanggal' => '2026-12-08',
            'metode' => 'tunai',
        ];

        $this->post(route('transactions.store'), $entry)
            ->assertRedirect(route('transactions.index'))
            ->assertSessionHasNoErrors();

        $transaction = Transaction::sole();
        $this->assertNull($transaction->keterangan);

        $this->put(route('transactions.update', $transaction), $entry + ['keterangan' => 'Infak'])
            ->assertRedirect(route('transactions.index'))
            ->assertSessionHasNoErrors();
        $this->assertSame('Infak', $transaction->refresh()->keterangan);

        $this->put(route('transactions.update', $transaction), $entry + ['keterangan' => ''])
            ->assertRedirect(route('transactions.index'))
            ->assertSessionHasNoErrors();
        $this->assertNull($transaction->refresh()->keterangan);
    }
}
