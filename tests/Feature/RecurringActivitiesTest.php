<?php

namespace Tests\Feature;

use App\Models\Activity;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class RecurringActivitiesTest extends TestCase
{
    use RefreshDatabase;

    public function test_recurring_activities_show_the_next_date_and_time_on_public_pages(): void
    {
        $this->travelTo(CarbonImmutable::parse('2026-11-29 12:00', 'Asia/Jakarta'));
        $this->actingAs(User::factory()->create());

        foreach ([
            ['nama' => 'Kajian Mingguan', 'recurrence' => 'weekly', 'recurrence_day' => 1, 'recurrence_time' => '19:30'],
            ['nama' => 'Kajian Dua Mingguan', 'recurrence' => 'biweekly', 'recurrence_day' => 1, 'recurrence_time' => 'Ba’da Isya'],
            ['nama' => 'Kajian Bulanan', 'recurrence' => 'monthly', 'recurrence_day' => 3, 'recurrence_week' => 5, 'recurrence_time' => 'Ba’da Isya'],
        ] as $schedule) {
            $this->post(route('activities.store'), $schedule + $this->activityData())->assertSessionHasNoErrors();
        }
        $this->post(route('activities.store'), [
            'nama' => 'Kajian Pribadi',
            'is_public' => false,
            'recurrence' => 'weekly',
            'recurrence_day' => 1,
            'recurrence_time' => '19:30',
        ] + $this->activityData())->assertSessionHasNoErrors();

        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page
            ->component('Public/Schedule/Pengajian')
            ->has('items.data', 3)
            ->where('items.data.0.recurrence_label', 'Mingguan · Senin')
            ->where('items.data.0.tanggal', 'Senin, 30 November 2026')
            ->where('items.data.0.waktu', '19:30')
            ->where('items.data.1.recurrence_label', '2 Mingguan · Senin')
            ->where('items.data.1.tanggal', 'Senin, 30 November 2026')
            ->where('items.data.1.waktu', 'Ba’da Isya')
            ->where('items.data.2.recurrence_label', 'Bulanan · Rabu ke-5')
            ->where('items.data.2.tanggal', 'Rabu, 30 Desember 2026'));

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->has('upcoming_activities', 3)
            ->where('upcoming_activities.0.recurrence_label', 'Mingguan · Senin'));
    }

    public function test_public_one_off_activity_is_visible_for_its_scheduled_day(): void
    {
        $this->travelTo(CarbonImmutable::parse('2026-11-29 12:00', 'Asia/Jakarta'));
        $this->actingAs(User::factory()->create());

        $this->post(route('activities.store'), [
            'nama' => 'Kegiatan Hari Ini',
            'tanggal_mulai' => '2026-11-29',
        ] + $this->activityData())->assertSessionHasNoErrors();

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('upcoming_activities.0.nama', 'Kegiatan Hari Ini')
            ->where('upcoming_activities.0.waktu', null));
        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page
            ->where('items.data.0.nama', 'Kegiatan Hari Ini'));
    }

    public function test_recurrence_is_validated_and_can_be_removed(): void
    {
        $this->actingAs(User::factory()->create());
        $this->post(route('activities.store'), ['recurrence' => 'monthly'] + $this->activityData())
            ->assertSessionHasErrors(['recurrence_day', 'recurrence_week', 'recurrence_time']);

        $this->post(route('activities.store'), [
            'recurrence' => 'monthly', 'recurrence_day' => 7, 'recurrence_week' => 2, 'recurrence_time' => '08:00',
        ] + $this->activityData())->assertSessionHasNoErrors();

        $activity = Activity::firstOrFail();
        $this->put(route('activities.update', $activity), [
            'recurrence' => 'weekly', 'recurrence_day' => 7, 'recurrence_week' => 2, 'recurrence_time' => '08:00',
        ] + $this->activityData())->assertSessionHasNoErrors();
        $this->assertNull($activity->fresh()->recurrence_week);

        $this->put(route('activities.update', $activity), ['recurrence' => null] + $this->activityData())
            ->assertSessionHasNoErrors();
        $this->assertDatabaseHas('activities', [
            'id' => $activity->id, 'recurrence' => null, 'recurrence_day' => null,
            'recurrence_week' => null, 'recurrence_time' => null,
        ]);
    }

    private function activityData(): array
    {
        return [
            'nama' => 'Kajian Test',
            'kategori' => 'pengajian',
            'lokasi' => 'Masjid',
            'tanggal_mulai' => '2026-11-16',
            'status' => 'dijadwalkan',
            'is_public' => true,
        ];
    }
}
