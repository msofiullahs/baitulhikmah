<?php

namespace Tests\Feature;

use App\Models\SholatSchedule;
use App\Services\SihatPrayerSchedule;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SihatPrayerScheduleTest extends TestCase
{
    use RefreshDatabase;

    public function test_sync_reuses_saved_days_and_public_pages_use_the_jakarta_calendar(): void
    {
        $this->travelTo(CarbonImmutable::parse('2026-11-29 18:00:00', 'UTC'));
        config(['services.sihat.token' => 'test-token', 'inertia.ssr.enabled' => false]);
        Http::preventStrayRequests();
        Http::fake([
            'https://sihat.kemenag.go.id/*' => Http::response(['data' => ['jadwal' => [
                'subuh' => '03:55', 'zuhur' => '11:24', 'asar' => '14:48', 'magrib' => '17:35', 'isya' => '18:52',
            ]]]),
        ]);

        $this->artisan('sholat:sync')->assertSuccessful();
        $this->artisan('sholat:sync')->assertSuccessful();

        Http::assertSentCount(32);
        Http::assertSent(fn (Request $request) =>
            $request->hasHeader('Authorization', 'Bearer test-token')
            && str_contains($request->url(), 'wilayah=3515')
            && str_contains($request->url(), 'tanggal=2026-11-30'));

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('jadwal_sholat.date', '2026-11-30')->where('jadwal_sholat.dzuhur', '11:24'));
        $this->get(route('public.schedule.sholat'))->assertInertia(fn (Assert $page) => $page
            ->where('today', '2026-11-30')->has('schedules', 32)->where('schedules.31.date', '2026-12-31'));
    }

    public function test_upstream_failure_keeps_previously_saved_times(): void
    {
        config(['services.sihat.token' => 'test-token', 'inertia.ssr.enabled' => false]);
        Http::fake(['https://sihat.kemenag.go.id/*' => Http::response([], 429)]);
        $today = SihatPrayerSchedule::today()->toDateString();
        SholatSchedule::create([
            'tanggal' => $today, 'subuh' => '03:55', 'dzuhur' => '11:24',
            'ashar' => '14:48', 'maghrib' => '17:35', 'isya' => '18:52', 'sihat_synced_at' => now(),
        ]);

        $this->artisan('sholat:sync', ['--refresh' => true])->assertFailed();
        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page->where('jadwal_sholat.subuh', '03:55'));
    }
}
