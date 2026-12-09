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

    public function test_public_header_and_footer_receive_saved_mosque_contact_details(): void
    {
        config(['masjid.no_hp' => '08123456789', 'masjid.email' => 'old@example.com']);
        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findOrCreate('manage-settings', 'web'));
        $this->actingAs($user);

        $this->post(route('settings.masjid.update'), [
            'nama_masjid' => 'Masjid Uji',
            'alamat' => 'Pesona Sari Residence, Kebonsari, Candi',
            'kelurahan' => 'Kebonsari',
            'kecamatan' => 'Candi',
            'kota' => 'Sidoarjo',
            'provinsi' => 'Jawa Timur',
            'kode_pos' => '61271',
            'no_telepon' => '0857-1234-5678',
            'email' => null,
        ])->assertSessionHasNoErrors();

        foreach (['public.home', 'public.contact'] as $route) {
            $this->get(route($route))->assertInertia(fn (Assert $page) => $page
                ->where('mosqueProfile.nama_masjid', 'Masjid Uji')
                ->where('mosqueProfile.alamat_lengkap', 'Pesona Sari Residence, Kebonsari, Candi, Sidoarjo, Jawa Timur, 61271')
                ->where('mosqueProfile.no_telepon', '0857-1234-5678')
                ->where('mosqueProfile.whatsapp_url', 'https://wa.me/6285712345678')
                ->where('mosqueProfile.email', null)
                ->where('mosqueProfile.email_url', null));
        }
    }

    public function test_public_email_link_encodes_the_address_and_invalid_phones_have_no_link(): void
    {
        Setting::set('masjid.email', 'info+masjid@example.com', 'masjid');
        Setting::set('masjid.no_telepon', 'Tanya pengurus', 'masjid');

        $this->get(route('public.contact'))->assertInertia(fn (Assert $page) => $page
            ->where('mosqueProfile.email_url', 'mailto:info%2Bmasjid@example.com')
            ->where('mosqueProfile.whatsapp_url', null));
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
        config(['inertia.ssr.enabled' => false]);
        $canonical = rtrim(config('app.url'), '/').route('public.announcements.show', $announcement, false);
        $this->get(route('public.announcements.show', $announcement).'?utm_source=test')
            ->assertSee('<link inertia="canonical" rel="canonical" href="'.$canonical.'">', false)
            ->assertSee('property="og:type" content="article"', false)
            ->assertSee('name="description" content="Isi pengumuman"', false)
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Announcements/Show')
                ->where('announcement.judul', 'Jadwal baru')
                ->where('announcement.isi', 'Isi pengumuman')
                ->where('seo.tags.og:image', asset('storage/announcements/jadwal.png')));
    }

    public function test_homepage_shows_six_public_announcements_newest_first(): void
    {
        $user = User::factory()->create();
        foreach ([4, 1, 3, 2, 5, 7, 6] as $daysAgo) {
            Announcement::create([
                'judul' => "Pengumuman $daysAgo", 'isi' => 'Informasi', 'tipe' => 'umum',
                'status' => 'published', 'published_at' => now()->subDays($daysAgo), 'created_by' => $user->id,
            ]);
        }

        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->has('announcements', 6)
            ->where('announcements.0.judul', 'Pengumuman 1')
            ->where('announcements.5.judul', 'Pengumuman 6'));
        $this->get(route('public.announcements'))->assertInertia(fn (Assert $page) => $page
            ->has('items.data', 7));
    }

    public function test_draft_can_be_published_and_expired_announcements_are_hidden_everywhere(): void
    {
        $this->travelTo(\Carbon\CarbonImmutable::parse('2026-11-29 14:00', 'Asia/Jakarta'));
        $this->actingAs(User::factory()->create());
        $data = ['judul' => 'Informasi Uji', 'isi' => 'Isi pengumuman', 'tipe' => 'umum'];

        $this->post(route('announcements.store'), $data + ['status' => 'draft'])->assertSessionHasNoErrors();
        $announcement = Announcement::firstOrFail();
        $this->get(route('public.announcements.show', $announcement))->assertNotFound();

        $this->put(route('announcements.update', $announcement), $data + [
            'status' => 'published', 'expired_at' => '2026-11-29',
        ])->assertSessionHasNoErrors();
        $this->assertNotNull($announcement->fresh()->published_at);
        $this->get(route('public.announcements.show', $announcement))->assertOk();
        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('announcements.0.judul', 'Informasi Uji'));

        $this->travelTo(\Carbon\CarbonImmutable::parse('2026-11-30 00:01', 'Asia/Jakarta'));
        $this->get(route('public.announcements.show', $announcement))->assertNotFound();
        $this->get(route('public.announcements'))->assertInertia(fn (Assert $page) => $page->has('items.data', 0));
        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page->has('announcements', 0));
    }
}
