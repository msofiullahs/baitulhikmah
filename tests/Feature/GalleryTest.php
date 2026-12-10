<?php

namespace Tests\Feature;

use App\Models\GalleryPhoto;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class GalleryTest extends TestCase
{
    use RefreshDatabase;

    public function test_access_is_controlled_by_the_gallery_permission(): void
    {
        $photo = GalleryPhoto::create(['title' => 'Kajian', 'image' => 'gallery/photo.webp']);
        $this->get(route('public.gallery'))->assertInertia(fn (Assert $page) => $page
            ->component('Public/Gallery')->where('photos.data.0.title', 'Kajian'));
        $this->get(route('gallery.index'))->assertRedirect(route('login'));

        $user = User::factory()->create();
        $this->actingAs($user);
        $this->get(route('gallery.index'))->assertForbidden();
        $this->post(route('gallery.store'))->assertForbidden();
        $this->put(route('gallery.update', $photo))->assertForbidden();
        $this->delete(route('gallery.destroy', $photo))->assertForbidden();

        $role = Role::create(['name' => 'Dokumentasi', 'guard_name' => 'web']);
        $role->givePermissionTo(Permission::findByName('manage-gallery', 'web'));
        $user->assignRole($role);

        $this->get(route('gallery.index'))->assertInertia(fn (Assert $page) => $page
            ->component('Gallery/Index')->where('auth.user.canManageGallery', true));
    }

    public function test_photo_upload_is_compressed_and_can_be_edited_replaced_and_deleted(): void
    {
        $disk = Storage::fake('public');
        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findByName('manage-gallery', 'web'));
        $this->actingAs($user)->from(route('gallery.index'));

        $this->post(route('gallery.store'), [
            'title' => 'Kajian',
            'image' => UploadedFile::fake()->create('file.pdf'),
        ])->assertSessionHasErrors('image');
        $this->assertDatabaseCount('gallery_photos', 0);

        $this->post(route('gallery.store'), [
            'title' => 'Kajian',
            'caption' => 'Kajian di masjid',
            'image' => UploadedFile::fake()->image('kajian.png', 2400, 1200),
        ])->assertRedirect(route('gallery.index'))->assertSessionHasNoErrors();

        $photo = GalleryPhoto::firstOrFail();
        $firstPath = $photo->image;
        $this->assertStringEndsWith('.webp', $firstPath);
        [$width, $height, $format] = getimagesize($disk->path($firstPath));
        $this->assertSame([1920, 960, IMAGETYPE_WEBP], [$width, $height, $format]);
        $this->get(route('public.gallery'))->assertInertia(fn (Assert $page) => $page
            ->where('photos.data.0.title', 'Kajian')
            ->where('photos.data.0.caption', 'Kajian di masjid')
            ->where('photos.data.0.image_url', $disk->url($firstPath)));

        $this->put(route('gallery.update', $photo), [
            'title' => 'Kajian rutin',
            'caption' => null,
        ])->assertRedirect(route('gallery.index'))->assertSessionHasNoErrors();
        $this->assertSame($firstPath, $photo->fresh()->image);
        $this->assertNull($photo->fresh()->caption);

        $this->post(route('gallery.update', $photo), [
            '_method' => 'PUT',
            'title' => 'Kajian terbaru',
            'image' => UploadedFile::fake()->image('baru.jpg', 640, 480),
        ])->assertRedirect(route('gallery.index'))->assertSessionHasNoErrors();

        $replacement = $photo->fresh()->image;
        $disk->assertMissing($firstPath);
        $disk->assertExists($replacement);

        $this->delete(route('gallery.destroy', $photo))->assertRedirect(route('gallery.index'));
        $this->assertModelMissing($photo);
        $disk->assertMissing($replacement);
    }

    public function test_public_video_entries_use_provider_embeds_and_can_be_updated_and_deleted(): void
    {
        $disk = Storage::fake('public');
        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findByName('manage-gallery', 'web'));
        $this->actingAs($user)->from(route('gallery.index'));

        $videos = [
            ['https://youtu.be/dQw4w9WgXcQ?si=share', 'YouTube', 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'],
            ['https://www.instagram.com/reel/ABC123/?igsh=share', 'Instagram', 'https://www.instagram.com/reel/ABC123/embed/'],
            ['https://www.tiktok.com/@scout2015/video/6718335390845095173', 'TikTok', 'https://www.tiktok.com/player/v1/6718335390845095173'],
            ['https://www.facebook.com/reel/2202394560311119/', 'Facebook', 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2202394560311119%2F&show_text=false'],
        ];

        foreach ($videos as [$url, $provider, $embed]) {
            $this->post(route('gallery.store'), ['title' => $provider, 'video_url' => $url])
                ->assertRedirect(route('gallery.index'))->assertSessionHasNoErrors();

            $this->get(route('public.gallery'))->assertInertia(fn (Assert $page) => $page
                ->where('photos.data.0.title', $provider)
                ->where('photos.data.0.image_url', null)
                ->where('photos.data.0.video.provider', $provider)
                ->where('photos.data.0.video.embed_url', $embed));
        }

        $photo = GalleryPhoto::latest('id')->firstOrFail();
        $this->post(route('gallery.update', $photo), [
            '_method' => 'PUT',
            'title' => 'Cuplikan kegiatan',
            'video_url' => 'https://www.youtube.com/shorts/dQw4w9WgXcQ?feature=share',
        ])->assertRedirect(route('gallery.index'))->assertSessionHasNoErrors();
        $this->assertSame('https://www.youtube.com/watch?v=dQw4w9WgXcQ', $photo->fresh()->video_url);

        $this->delete(route('gallery.destroy', $photo))->assertRedirect(route('gallery.index'));
        $this->assertModelMissing($photo);
        $this->assertSame([], $disk->allFiles());
    }

    public function test_video_upload_rejects_arbitrary_iframes_and_urls(): void
    {
        $user = User::factory()->create();
        $user->givePermissionTo(Permission::findByName('manage-gallery', 'web'));
        $this->actingAs($user)->from(route('gallery.index'));

        foreach ([
            '<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>',
            'https://www.youtube.com.example.com/watch?v=dQw4w9WgXcQ',
            'https://www.youtube.com@evil.example/watch?v=dQw4w9WgXcQ',
            'javascript:alert(1)',
            'https://www.youtube.com/watch?v[]=dQw4w9WgXcQ',
        ] as $url) {
            $this->post(route('gallery.store'), ['title' => 'Video', 'video_url' => $url])
                ->assertSessionHasErrors('video_url');
        }

        $this->post(route('gallery.store'), [
            'title' => 'Video dan foto',
            'video_url' => 'https://youtu.be/dQw4w9WgXcQ',
            'image' => UploadedFile::fake()->image('photo.jpg'),
        ])->assertSessionHasErrors('image');

        $this->assertDatabaseCount('gallery_photos', 0);
    }
}
