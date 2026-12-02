<?php

namespace App\Services;

use App\Models\SholatSchedule;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class AladhanPrayerSchedule
{
    private const FIELDS = [
        'subuh' => 'Fajr', 'dzuhur' => 'Dhuhr', 'ashar' => 'Asr',
        'maghrib' => 'Maghrib', 'isya' => 'Isha',
    ];

    public function syncMonth(CarbonImmutable $month, bool $refresh): int
    {
        $start = $month->startOfMonth();
        $end = $start->addMonth();
        $saved = SholatSchedule::where('tanggal', '>=', $start->toDateString())
            ->where('tanggal', '<', $end->toDateString())
            ->synced()
            ->pluck('tanggal')->map->toDateString()->unique();

        if (! $refresh && $saved->count() === $start->daysInMonth) {
            return 0;
        }

        $latitude = -7.4478;
        $longitude = 112.7183;
        $response = Http::baseUrl('https://api.aladhan.com')
            ->acceptJson()->withoutRedirecting()->connectTimeout(3)->timeout(10)
            ->get("/v1/calendar/{$start->year}/{$start->month}", [
                'latitude' => $latitude,
                'longitude' => $longitude,
                'method' => 20,
                'timezonestring' => 'Asia/Jakarta',
            ]);

        $days = $response->json('data');
        if (! $response->successful() || ! is_array($days) || count($days) !== $start->daysInMonth) {
            throw new RuntimeException('AlAdhan did not return a complete month.');
        }

        $rows = [];
        foreach (array_values($days) as $index => $day) {
            $date = $start->addDays($index);
            if (data_get($day, 'date.gregorian.date') !== $date->format('d-m-Y')
                || data_get($day, 'meta.timezone') !== 'Asia/Jakarta'
                || (int) data_get($day, 'meta.method.id') !== 20
                || abs((float) data_get($day, 'meta.latitude') - $latitude) > 0.001
                || abs((float) data_get($day, 'meta.longitude') - $longitude) > 0.001) {
                throw new RuntimeException('AlAdhan returned an unexpected date, location, or method.');
            }

            $values = [];
            foreach (self::FIELDS as $field => $alias) {
                $time = data_get($day, "timings.{$alias}");
                if (! is_string($time) || ! preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d(?: \(WIB\))?$/D', $time)) {
                    throw new RuntimeException("AlAdhan returned an invalid {$field} time.");
                }
                $values[$field] = substr($time, 0, 5).':00';
            }
            $rows[$date->toDateString()] = $values;
        }

        return DB::transaction(function () use ($rows) {
            $count = 0;
            foreach ($rows as $date => $times) {
                $schedule = SholatSchedule::whereDate('tanggal', $date)
                    ->whereNull('sihat_synced_at')->orderBy('id')->first();
                if ($schedule === null && SholatSchedule::whereDate('tanggal', $date)->whereNotNull('sihat_synced_at')->exists()) {
                    continue;
                }
                $schedule ??= new SholatSchedule(['tanggal' => $date]);
                $schedule->fill($times + ['aladhan_synced_at' => now()])->save();
                $count++;
            }

            return $count;
        });
    }
}
