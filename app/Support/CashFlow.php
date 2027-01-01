<?php

namespace App\Support;

use App\Models\Cashbox;
use App\Models\Transaction;
use Carbon\CarbonImmutable;

final class CashFlow
{
    public static function summary(CarbonImmutable $today): array
    {
        $entries = Transaction::approved()->where('tanggal', '<=', $today->toDateString());
        $monthly = (clone $entries)->where('tanggal', '>=', $today->startOfMonth()->toDateString());

        return [
            'total_saldo' => Cashbox::sum('saldo_awal')
                + (clone $entries)->where('jenis', 'pemasukan')->sum('jumlah')
                - (clone $entries)->where('jenis', 'pengeluaran')->sum('jumlah'),
            'pemasukan_bulan_ini' => (clone $monthly)->where('jenis', 'pemasukan')->sum('jumlah'),
            'pengeluaran_bulan_ini' => (clone $monthly)->where('jenis', 'pengeluaran')->sum('jumlah'),
        ];
    }

    public static function chart(CarbonImmutable $today): array
    {
        $start = $today->startOfMonth()->subMonths(11);
        $totals = Transaction::approved()
            ->whereBetween('tanggal', [$start->toDateString(), $today->toDateString()])
            ->selectRaw('SUBSTR(tanggal, 1, 7) as period, jenis, SUM(jumlah) as total')
            ->groupBy('period', 'jenis')
            ->get()->groupBy('period');

        $chart = ['labels' => [], 'pemasukan' => [], 'pengeluaran' => []];
        for ($i = 0; $i < 12; $i++) {
            $month = $start->addMonths($i);
            $values = $totals->get($month->format('Y-m'), collect())->pluck('total', 'jenis');
            $chart['labels'][] = $month->locale('id')->translatedFormat('M Y');
            foreach (['pemasukan', 'pengeluaran'] as $type) {
                $chart[$type][] = (float) $values->get($type, 0);
            }
        }

        return $chart;
    }
}
