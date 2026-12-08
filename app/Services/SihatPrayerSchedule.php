<?php

namespace App\Services;

use App\Models\SholatSchedule;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class SihatPrayerSchedule
{
    public static function today(): CarbonImmutable
    {
        return CarbonImmutable::today(config('app.business_timezone'));
    }

    public static function horizon(CarbonImmutable $today): CarbonImmutable
    {
        return $today->startOfMonth()->addMonth()->endOfMonth();
    }

    public function syncDate(CarbonImmutable $date): void
    {
        $response = Http::baseUrl('https://sihat.kemenag.go.id')
            ->acceptJson()
            ->withToken(config('services.sihat.token'))
            ->withoutRedirecting()
            ->connectTimeout(3)
            ->timeout(8)
            ->get('/api/v1/public/jadwal-salat/harian', [
                'wilayah' => config('services.sihat.region'),
                'tanggal' => $date->toDateString(),
            ]);

        if (! $response->successful()) {
            throw new RuntimeException('SIHAT returned HTTP '.$response->status().'.');
        }

        $payload = $response->json();
        $data = data_get($payload, 'data') ?? $payload;
        $times = data_get($data, 'jadwal') ?? data_get($data, 'waktu') ?? $data;
        if (! is_array($times)) {
            throw new RuntimeException('SIHAT returned an invalid schedule.');
        }

        $times = array_change_key_case($times);
        $values = [];
        foreach ([
            'subuh' => ['subuh'],
            'dzuhur' => ['zuhur', 'dzuhur', 'dhuhr'],
            'ashar' => ['asar', 'ashar'],
            'maghrib' => ['magrib', 'maghrib'],
            'isya' => ['isya'],
        ] as $field => $aliases) {
            $time = collect($aliases)->map(fn ($alias) => $times[$alias] ?? null)->first(fn ($time) => $time !== null);
            if (! is_string($time) || ! preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/D', $time)) {
                throw new RuntimeException("SIHAT returned an invalid {$field} time.");
            }
            $values[$field] = substr($time, 0, 5).':00';
        }

        $schedule = SholatSchedule::whereDate('tanggal', $date->toDateString())
            ->orderBy('id')->firstOrNew(['tanggal' => $date->toDateString()]);
        $schedule->fill($values + ['sihat_synced_at' => now(), 'aladhan_synced_at' => null])->save();
    }

    public static function publicData(SholatSchedule $row): array
    {
        return [
            'source' => $row->sihat_synced_at ? 'sihat' : 'aladhan',
            'date' => $row->tanggal->toDateString(),
            'label' => $row->tanggal->locale('id')->translatedFormat('l, j F Y'),
            'subuh' => $row->subuh->format('H:i'),
            'dzuhur' => $row->dzuhur->format('H:i'),
            'ashar' => $row->ashar->format('H:i'),
            'maghrib' => $row->maghrib->format('H:i'),
            'isya' => $row->isya->format('H:i'),
        ];
    }
}
