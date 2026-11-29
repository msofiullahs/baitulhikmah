<?php

namespace Tests\Feature;

use App\Models\Announcement;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Tests\TestCase;

class PublicContentTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_map_uses_coordinates_and_accepts_a_saved_google_embed(): void
    {
        config(['masjid.maps_embed_url' => null, 'masjid.maps_url' => null]);
        Setting::set('masjid.latitude', '-7.45', 'masjid');
        Setting::set('masjid.longitude', '112.72', 'masjid');
        $this->get(route('public.contact'))->assertInertia(fn (Assert $page) => $page
            ->where('map.embed', 'https://maps.google.com/maps?q=-7.45%2C112.72&output=embed')
            ->where('map.directions', 'https://www.google.com/maps/dir/?api=1&destination=-7.45%2C112.72'));

        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findOrCreate('manage-settings', 'web'));
        $this->actingAs($user);
        $embed = 'https://www.google.com/maps/embed?pb=example';
        $this->post(route('settings.social.update'), ['google_maps_embed' => $embed])
            ->assertSessionHasNoErrors();
        $this->post(route('settings.social.update'), ['google_maps_embed' => 'https://example.com/maps/embed'])
            ->assertSessionHasErrors('google_maps_embed');
        $this->get(route('public.contact'))->assertInertia(fn (Assert $page) => $page->where('map.embed', $embed));
    }

    public function test_dashboard_officer_details_override_and_can_clear_legacy_contact_details(): void
    {
        config(['masjid.ketua.nama' => 'Ketua Lama', 'masjid.ketua.no_hp' => '0812-3456-7890']);
        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findOrCreate('manage-settings', 'web'));
        $this->actingAs($user);

        $this->get(route('settings.masjid'))->assertInertia(fn (Assert $page) => $page
            ->where('settings.ketua_nama', 'Ketua Lama')
            ->where('settings.ketua_hp', '6281234567890'));

        $this->post(route('settings.masjid.update'), [
            'nama_masjid' => 'Masjid Uji',
            'alamat' => 'Jalan Uji',
            'kota' => 'Sidoarjo',
            'provinsi' => 'Jawa Timur',
            'ketua_nama' => null,
            'ketua_hp' => null,
            'sekretaris_nama' => 'Sekretaris Baru',
            'sekretaris_hp' => '628111222333',
        ])->assertSessionHasNoErrors();

        $this->get(route('public.contact'))->assertInertia(fn (Assert $page) => $page
            ->has('pengurus', 1)
            ->where('pengurus.0.jabatan', 'Sekretaris')
            ->where('pengurus.0.nama', 'Sekretaris Baru')
            ->where('pengurus.0.no_hp', '628111222333'));
    }

    public function test_published_announcement_data_is_available_on_the_list_and_detail_pages(): void
    {
        $announcement = Announcement::create([
            'judul' => 'Jadwal baru',
            'isi' => 'Isi pengumuman',
            'gambar' => 'announcements/jadwal.png',
            'tipe' => 'umum',
            'status' => 'published',
            'published_at' => now(),
            'created_by' => User::factory()->create()->id,
        ]);
        $this->get(route('public.announcements', ['search' => 'Jadwal', 'tipe' => 'umum']))
            ->assertInertia(fn (Assert $page) => $page
                ->has('items.data', 1)
                ->where('items.data.0.gambar', asset('storage/announcements/jadwal.png')));
        $this->get(route('public.announcements.show', $announcement))->assertInertia(fn (Assert $page) => $page
            ->component('Public/Announcements/Show')
            ->where('announcement.judul', 'Jadwal baru')
            ->where('announcement.isi', 'Isi pengumuman'));
    }
}
