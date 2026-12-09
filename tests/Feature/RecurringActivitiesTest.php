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
            ->has('items.data', 4)
            ->where('items.data.0.recurrence_label', 'Mingguan · Senin')
            ->where('items.data.0.tanggal', 'Senin, 30 November 2026')
            ->where('items.data.0.waktu', '19:30')
            ->where('items.data.1.recurrence_label', '2 Mingguan · Senin')
            ->where('items.data.1.tanggal', 'Senin, 30 November 2026')
            ->where('items.data.1.waktu', 'Ba’da Isya')
            ->where('items.data.2.nama', 'Kajian Pribadi')
            ->where('items.data.3.recurrence_label', 'Bulanan · Rabu ke-5')
            ->where('items.data.3.tanggal', 'Rabu, 30 Desember 2026'));

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->has('upcoming_activities', 4)
            ->where('upcoming_activities.0.recurrence_label', 'Bulanan · Rabu ke-5')
            ->where('upcoming_activities.0.tanggal', 'Rabu, 30 Desember 2026')
            ->where('upcoming_activities.1.tanggal', 'Senin, 30 November 2026'));
    }

    public function test_public_one_off_activity_is_visible_for_its_scheduled_day(): void
    {
        $this->travelTo(CarbonImmutable::parse('2026-11-29 12:00', 'Asia/Jakarta'));
        $this->actingAs(User::factory()->create());

        $this->post(route('activities.store'), $this->activityData())
            ->assertSessionHasErrors('recurrence_time');

        $this->post(route('activities.store'), [
            'nama' => 'Kegiatan Hari Ini',
            'deskripsi' => '',
            'recurrence_time' => 'Ba’da Maghrib',
            'tanggal_mulai' => '2026-11-29',
        ] + $this->activityData())->assertSessionHasNoErrors();

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('upcoming_activities.0.nama', 'Kegiatan Hari Ini')
            ->where('upcoming_activities.0.waktu', 'Ba’da Maghrib')
            ->where('upcoming_activities.0.deskripsi', null));
        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page
            ->where('items.data.0.nama', 'Kegiatan Hari Ini')
            ->where('items.data.0.waktu', 'Ba’da Maghrib'));
    }

    public function test_public_activity_lists_include_past_canceled_and_ended_activities(): void
    {
        $this->travelTo(CarbonImmutable::parse('2026-11-29 12:00', 'Asia/Jakarta'));
        $user = User::factory()->create();
        $routine = [
            'created_by' => $user->id, 'recurrence' => 'weekly', 'recurrence_day' => 1, 'recurrence_time' => '19:30',
        ] + $this->activityData();
        for ($index = 1; $index <= 6; $index++) {
            Activity::create(['nama' => "Rutin $index", 'status' => 'selesai'] + $routine);
        }
        $ending = Activity::create([
            'nama' => 'Rutin Terakhir', 'status' => 'selesai', 'tanggal_selesai' => '2026-11-29',
        ] + $routine);
        Activity::create(['nama' => 'Sudah Berakhir', 'tanggal_selesai' => '2026-11-28'] + $routine);
        Activity::create(['nama' => 'Tidak Publik', 'is_public' => false] + $routine);
        Activity::create(['nama' => 'Draf', 'status' => 'draft'] + $routine);
        $canceled = Activity::create(['nama' => 'Dibatalkan', 'status' => 'dibatalkan'] + $routine);
        Activity::create(['nama' => 'Dihapus'] + $routine)->delete();
        $past = Activity::create(['nama' => 'Kegiatan Lampau', 'created_by' => $user->id] + $this->activityData());

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->has('upcoming_activities', 11)
            ->where('upcoming_activities.8.id', $past->id)
            ->where('upcoming_activities.7.id', $canceled->id)
            ->where('upcoming_activities.7.status', 'dibatalkan')
            ->where('upcoming_activities.9.id', $ending->id)
            ->where('upcoming_activities.9.tanggal', null));
        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page
            ->has('items.data', 11)
            ->where('items.data.0.id', $past->id)
            ->where('items.data.8.id', $canceled->id)
            ->where('items.data.8.status', 'dibatalkan')
            ->where('items.data.9.id', $ending->id));

        $this->travelTo(CarbonImmutable::parse('2026-11-30 00:00', 'Asia/Jakarta'));
        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page->has('upcoming_activities', 11));
        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page->has('items.data', 11));

        $this->travelTo(CarbonImmutable::parse('2027-11-29 12:00', 'Asia/Jakarta'));
        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page
            ->has('items.data', 11)
            ->where('items.data.1.tanggal', 'Senin, 29 November 2027'));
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

        $this->put(route('activities.update', $activity), ['recurrence' => null, 'recurrence_time' => '08:00'] + $this->activityData())
            ->assertSessionHasNoErrors();
        $this->assertDatabaseHas('activities', [
            'id' => $activity->id, 'recurrence' => null, 'recurrence_day' => null,
            'recurrence_week' => null, 'recurrence_time' => '08:00',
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
