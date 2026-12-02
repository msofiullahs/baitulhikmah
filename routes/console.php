<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('sholat:sync {--refresh : Ambil ulang jadwal yang sudah tersimpan}', function (\App\Services\SihatPrayerSchedule $sihat, \App\Services\AladhanPrayerSchedule $aladhan) {
    $today = $sihat::today();
    $end = $sihat::horizon($today);

    if (! config('services.sihat.token')) {
        $count = 0;
        $failed = false;
        foreach ([$today, $end] as $month) {
            try {
                $count += $aladhan->syncMonth($month, $this->option('refresh'));
            } catch (\Illuminate\Http\Client\ConnectionException | \RuntimeException) {
                $this->error('AlAdhan belum dapat menyinkronkan '.$month->format('Y-m').'. Jadwal tersimpan tetap tersedia.');
                $failed = true;
            }
        }

        $this->info("Jadwal tersimpan: {$count}.");

        return $failed ? 1 : 0;
    }

    $saved = \App\Models\SholatSchedule::where('tanggal', '>=', $today->toDateString())
        ->where('tanggal', '<', $end->addDay()->toDateString())
        ->whereNotNull('sihat_synced_at')
        ->pluck('tanggal')->map->toDateString()->flip();
    $count = 0;

    for ($date = $today; $date <= $end; $date = $date->addDay()) {
        if (! $this->option('refresh') && $saved->has($date->toDateString())) {
            continue;
        }

        try {
            $sihat->syncDate($date);
            $count++;
        } catch (\Illuminate\Http\Client\ConnectionException | \RuntimeException) {
            $this->error('Sinkronisasi berhenti pada '.$date->toDateString().'. Jadwal yang sudah tersimpan tetap tersedia.');

            return 1;
        }
    }

    $this->info("Jadwal tersimpan: {$count}.");

    return 0;
})->purpose('Sinkronkan jadwal sholat Kabupaten Sidoarjo');

\Illuminate\Support\Facades\Schedule::command('sholat:sync')
    ->dailyAt('01:00')
    ->timezone('Asia/Jakarta')
    ->withoutOverlapping();
