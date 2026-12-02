<?php

namespace Tests\Feature;

use App\Models\SholatSchedule;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AladhanPrayerScheduleTest extends TestCase
{
    use RefreshDatabase;

    public function test_open_sync_imports_both_months_and_keeps_saved_days_when_refresh_fails(): void
    {
        $this->travelTo(CarbonImmutable::parse('2026-12-02', 'Asia/Jakarta'));
        config(['services.sihat.token' => null, 'inertia.ssr.enabled' => false]);
        Http::preventStrayRequests();
        $sequence = Http::sequence()
            ->push($this->calendar('2026-12-01'))
            ->push($this->calendar('2027-01-01'))
            ->push([], 503)
            ->push($this->calendar('2027-01-01', latitude: 8.8888888));
        Http::fake(['https://api.aladhan.com/*' => $sequence]);

        $this->artisan('sholat:sync')->assertSuccessful();
        $this->artisan('sholat:sync')->assertSuccessful();
        Http::assertSentCount(2);
        $this->artisan('sholat:sync', ['--refresh' => true])->assertFailed();
        $this->assertDatabaseCount('sholat_schedules', 62);

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('jadwal_sholat.source', 'aladhan')->where('jadwal_sholat.subuh', '03:40'));
        $this->get(route('public.schedule.sholat'))->assertInertia(fn (Assert $page) => $page
            ->has('schedules', 61)->where('schedules.60.date', '2027-01-31')
            ->where('schedules.60.subuh', '03:40'));
        $this->assertSame(62, SholatSchedule::synced()->count());
    }

    private function calendar(string $firstDay, float $latitude = -7.4478): array
    {
        $start = CarbonImmutable::parse($firstDay);
        $days = [];

        for ($day = 0; $day < $start->daysInMonth; $day++) {
            $days[] = [
                'date' => ['gregorian' => ['date' => $start->addDays($day)->format('d-m-Y')]],
                'meta' => ['timezone' => 'Asia/Jakarta', 'method' => ['id' => 20], 'latitude' => $latitude, 'longitude' => 112.7183],
                'timings' => ['Fajr' => '03:40 (WIB)', 'Dhuhr' => '11:22 (WIB)', 'Asr' => '14:40 (WIB)', 'Maghrib' => '17:34 (WIB)', 'Isha' => '18:51 (WIB)'],
            ];
        }

        return ['data' => $days];
    }
}
