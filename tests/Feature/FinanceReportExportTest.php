<?php

namespace Tests\Feature;

use App\Models\Cashbox;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\IOFactory;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Tests\TestCase;

class FinanceReportExportTest extends TestCase
{
    use RefreshDatabase;

    public function test_excel_download_contains_all_matching_rows_and_preserves_cell_types(): void
    {
        $cashbox = Cashbox::create(['nama' => 'Kas Utama', 'kode' => 'UTAMA']);
        $otherCashbox = Cashbox::create(['nama' => 'Kas Lain', 'kode' => 'LAIN']);
        $category = TransactionCategory::create(['nama' => 'Umum', 'tipe' => 'pemasukan']);
        $otherCategory = TransactionCategory::create(['nama' => 'Lainnya', 'tipe' => 'pemasukan']);
        $attributes = [
            'tanggal' => '2026-10-15',
            'cashbox_id' => $cashbox->id,
            'category_id' => $category->id,
            'jenis' => 'pemasukan',
            'jumlah' => 1234.50,
            'keterangan' => '=1+1',
        ];

        foreach (range(1, 51) as $number) {
            Transaction::create(['no_transaksi' => sprintf('%04d', $number)] + $attributes);
        }
        foreach ([
            ['tanggal' => '2026-11-01'],
            ['jenis' => 'pengeluaran'],
            ['category_id' => $otherCategory->id],
            ['cashbox_id' => $otherCashbox->id],
        ] as $index => $mismatch) {
            Transaction::create(['no_transaksi' => "EXCLUDE-{$index}"] + $mismatch + $attributes);
        }

        $url = route('reports.finance.export', [
            'start_date' => '2026-10-01',
            'end_date' => '2026-10-31',
            'type' => 'pemasukan',
            'category' => $category->id,
            'kas_box' => $cashbox->id,
        ]);
        $this->get($url)->assertRedirect(route('login'));

        $response = $this->actingAs(User::factory()->create())->get($url)
            ->assertOk()
            ->assertDownload('laporan-keuangan-2026-10-01-2026-10-31.xlsx');
        $this->assertInstanceOf(BinaryFileResponse::class, $response->baseResponse);
        $path = $response->baseResponse->getFile()->getPathname();

        try {
            $sheet = IOFactory::load($path)->getActiveSheet();
            $this->assertSame(52, $sheet->getHighestDataRow());
            $this->assertSame('0051', $sheet->getCell('B2')->getValue());
            $this->assertSame('0001', $sheet->getCell('B52')->getValue());
            $this->assertSame('=1+1', $sheet->getCell('C2')->getValue());
            $this->assertSame(DataType::TYPE_STRING, $sheet->getCell('C2')->getDataType());
            $this->assertSame(DataType::TYPE_NUMERIC, $sheet->getCell('G2')->getDataType());
            $this->assertEquals(1234.50, $sheet->getCell('G2')->getValue());
        } finally {
            unlink($path);
        }
    }
}
