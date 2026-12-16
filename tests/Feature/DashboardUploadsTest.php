<?php

namespace Tests\Feature;

use App\Models\Activity;
use App\Models\Asset;
use App\Models\AssetCategory;
use App\Models\Cashbox;
use App\Models\InvitationTemplate;
use App\Models\Jamaah;
use App\Models\Transaction;
use App\Models\TransactionCategory;
use App\Models\User;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Mockery;
use Tests\TestCase;

class DashboardUploadsTest extends TestCase
{
    use RefreshDatabase;

    public function test_activity_poster_is_saved_replaced_and_visible_on_the_public_site(): void
    {
        $this->actingAs(User::factory()->create());
        $disk = Storage::fake('public');
        $data = [
            'nama' => 'Kajian dengan poster',
            'kategori' => 'pengajian',
            'lokasi' => 'Masjid',
            'tanggal_mulai' => today('Asia/Jakarta')->addDay()->toDateString(),
            'status' => 'dijadwalkan',
            'recurrence_time' => '19:30',
            'is_public' => true,
        ];

        $this->post(route('activities.store'), $data + ['poster' => UploadedFile::fake()->image('poster.png')])
            ->assertRedirect(route('activities.index'))->assertSessionHasNoErrors();
        $activity = Activity::firstOrFail();
        $firstPath = $activity->poster;
        $disk->assertExists($firstPath);

        $this->put(route('activities.update', $activity), $data + ['poster' => null])
            ->assertRedirect(route('activities.index'));
        $this->assertSame($firstPath, $activity->fresh()->poster);

        $this->post(route('activities.update', $activity), $data + [
            '_method' => 'PUT', 'poster' => UploadedFile::fake()->image('replacement.png'),
        ])->assertRedirect(route('activities.index'))->assertSessionHasNoErrors();

        $currentPath = $activity->fresh()->poster;
        $this->assertNotSame($firstPath, $currentPath);
        $disk->assertExists($currentPath);
        $disk->assertMissing($firstPath);
        $this->get(route('public.home'))->assertInertia(fn (Assert $page) => $page
            ->where('upcoming_activities.0.poster', asset('storage/'.$currentPath)));
        $this->get(route('public.schedule.pengajian'))->assertInertia(fn (Assert $page) => $page
            ->where('items.data.0.poster', asset('storage/'.$currentPath)));
    }

    public function test_a_storage_failure_does_not_replace_the_record(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);
        $data = ['nama' => 'Kajian', 'kategori' => 'pengajian', 'lokasi' => 'Masjid', 'tanggal_mulai' => '2026-12-01', 'recurrence_time' => '19:30'];
        $activity = Activity::create($data + ['created_by' => $user->id, 'poster' => 'activities/previous.png']);
        $disk = Mockery::mock(FilesystemAdapter::class);
        $disk->shouldReceive('putFileAs')->once()->andReturn(false);
        $disk->shouldNotReceive('delete');
        Storage::shouldReceive('disk')->with('public')->andReturn($disk);

        $this->post(route('activities.update', $activity), $data + [
            '_method' => 'PUT', 'poster' => UploadedFile::fake()->image('replacement.png'),
        ])->assertSessionHasErrors('poster');

        $this->assertSame('activities/previous.png', $activity->fresh()->poster);
    }

    public function test_asset_notes_can_be_saved_updated_and_cleared(): void
    {
        $this->actingAs(User::factory()->create());
        $data = [
            'category_id' => AssetCategory::create(['nama' => 'Peralatan'])->id,
            'nama' => 'Mikrofon', 'jumlah' => 1, 'tanggal_perolehan' => '2026-11-29',
            'harga_perolehan' => 100000, 'kondisi' => 'baik', 'lokasi' => 'Masjid',
        ];
        $notes = "Kabel cadangan\nDisimpan di lemari";
        $this->post(route('assets.store'), $data + ['deskripsi' => $notes])->assertSessionHasNoErrors();
        $asset = Asset::firstOrFail();
        $this->assertSame($notes, $asset->deskripsi);

        $this->put(route('assets.update', $asset), $data + ['deskripsi' => 'Sudah diperiksa'])->assertSessionHasNoErrors();
        $this->assertSame('Sudah diperiksa', $asset->refresh()->deskripsi);
        $this->put(route('assets.update', $asset), $data + ['deskripsi' => ''])->assertSessionHasNoErrors();
        $this->assertNull($asset->refresh()->deskripsi);
    }

    public function test_asset_photo_saves_and_qr_code_is_available(): void
    {
        $this->actingAs(User::factory()->create());
        $disk = Storage::fake('public');
        $category = AssetCategory::create(['nama' => 'Peralatan']);
        $data = [
            'category_id' => $category->id, 'nama' => 'Mikrofon', 'jumlah' => 1,
            'tanggal_perolehan' => '2026-11-29', 'harga_perolehan' => 100000, 'kondisi' => 'baik', 'lokasi' => 'Masjid',
        ];
        $this->post(route('assets.store'), $data + ['foto' => UploadedFile::fake()->image('photo.png')])
            ->assertRedirect(route('assets.index'))->assertSessionHasNoErrors();
        $asset = Asset::firstOrFail();
        $disk->assertExists($asset->foto);
        $original = $asset->foto;
        $this->post(route('assets.update', $asset), $data + [
            '_method' => 'PUT', 'foto' => UploadedFile::fake()->image('camera.jpg'),
        ])->assertRedirect(route('assets.index'))->assertSessionHasNoErrors();
        $asset->refresh();
        $disk->assertMissing($original);
        $disk->assertExists($asset->foto);
        $replacement = $asset->foto;
        $this->put(route('assets.update', $asset), $data + ['foto' => null])->assertSessionHasNoErrors();
        $this->assertSame($replacement, $asset->refresh()->foto);
        $disk->assertExists($replacement);

        $response = $this->get(route('assets.qr', $asset))->assertOk()->assertHeader('Content-Type', 'image/png');
        $image = imagecreatefromstring($response->streamedContent());
        $this->assertGreaterThan(imagesx($image), imagesy($image));
        foreach (['Kode', 'Nama Aset'] as $index => $label) {
            $row = imagecrop($image, ['x' => 0, 'y' => imagesy($image) - 60 + $index * 24, 'width' => imagesx($image), 'height' => 24]);
            $this->assertNotFalse(imagecropauto($row, IMG_CROP_WHITE), "Missing {$label} caption");
        }
    }

    public function test_jamaah_and_transaction_uploads_can_be_added_when_editing(): void
    {
        $this->actingAs(User::factory()->create());
        $disk = Storage::fake('public');
        $jamaahData = ['nama' => 'Jamaah Uji', 'jenis_kelamin' => 'L', 'status' => 'aktif'];
        $this->post(route('jamaah.store'), $jamaahData)->assertRedirect(route('jamaah.index'));
        $jamaah = Jamaah::firstOrFail();
        $this->post(route('jamaah.update', $jamaah), $jamaahData + [
            '_method' => 'PUT', 'foto' => UploadedFile::fake()->image('portrait.png'),
        ])->assertRedirect(route('jamaah.index'))->assertSessionHasNoErrors();
        $disk->assertExists($jamaah->fresh()->foto);

        $cashbox = Cashbox::create(['nama' => 'Kas Umum', 'kode' => 'UMUM']);
        $category = TransactionCategory::create(['nama' => 'Infak', 'tipe' => 'pemasukan']);
        $entry = [
            'cashbox_id' => $cashbox->id, 'category_id' => $category->id, 'jenis' => 'pemasukan',
            'jumlah' => 25000, 'tanggal' => '2026-11-29', 'keterangan' => 'Infak', 'metode' => 'tunai',
        ];
        $this->post(route('transactions.store'), $entry)->assertRedirect(route('transactions.index'));
        $transaction = Transaction::firstOrFail();
        $this->post(route('transactions.update', $transaction), $entry + [
            '_method' => 'PUT', 'bukti' => UploadedFile::fake()->create('bukti.pdf', 20, 'application/pdf'),
        ])->assertRedirect(route('transactions.index'))->assertSessionHasNoErrors();
        $disk->assertExists($transaction->fresh()->bukti);
    }

    public function test_invitation_template_stores_both_files_and_preserves_them_on_text_edits(): void
    {
        $this->actingAs(User::factory()->create());
        $disk = Storage::fake('public');
        $data = ['nama' => 'Undangan Pengajian', 'kategori' => 'pengajian', 'is_active' => false];
        $this->post(route('invitation-templates.store'), $data + [
            'preview_image' => UploadedFile::fake()->image('preview.png'),
            'file_template' => UploadedFile::fake()->create('template.pdf', 20, 'application/pdf'),
        ])->assertRedirect(route('invitation-templates.index'))->assertSessionHasNoErrors();
        $template = InvitationTemplate::firstOrFail();
        $this->assertFalse($template->is_active);

        $this->post(route('invitation-templates.update', $template), $data + [
            '_method' => 'PUT', 'preview_image' => null, 'file_template' => null,
        ])->assertRedirect(route('invitation-templates.index'))->assertSessionHasNoErrors();

        $this->assertSame($template->preview_image, $template->fresh()->preview_image);
        $this->assertSame($template->file_template, $template->fresh()->file_template);
        $disk->assertExists([$template->preview_image, $template->file_template]);
    }
}
