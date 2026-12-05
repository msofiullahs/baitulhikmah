<?php

namespace App\Exports;

use App\Models\Transaction;
use Illuminate\Database\Eloquent\Builder;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithCustomValueBinder;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStrictNullComparison;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Cell\Cell;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Cell\DefaultValueBinder;
use PhpOffice\PhpSpreadsheet\Shared\Date;

class FinanceReportExport extends DefaultValueBinder implements FromQuery, WithColumnFormatting, WithCustomValueBinder, WithHeadings, WithMapping, WithStrictNullComparison, WithTitle
{
    public function __construct(private Builder $transactions) {}

    public function query(): Builder
    {
        return $this->transactions;
    }

    public function headings(): array
    {
        return ['Tanggal', 'No. Transaksi', 'Keterangan', 'Kategori', 'Kas Box', 'Jenis', 'Jumlah (Rp)', 'Status'];
    }

    /** @param Transaction $transaction */
    public function map($transaction): array
    {
        return [
            Date::dateTimeToExcel($transaction->tanggal),
            $transaction->no_transaksi,
            $transaction->keterangan,
            $transaction->category?->nama,
            $transaction->cashbox?->nama,
            ucfirst($transaction->jenis),
            (float) $transaction->jumlah,
            $transaction->status,
        ];
    }

    public function bindValue(Cell $cell, $value): bool
    {
        if (is_string($value)) {
            $cell->setValueExplicit($value, DataType::TYPE_STRING);

            return true;
        }

        return parent::bindValue($cell, $value);
    }

    public function columnFormats(): array
    {
        return ['A' => 'dd/mm/yyyy', 'G' => '#,##0.00'];
    }

    public function title(): string
    {
        return 'Transaksi';
    }
}
