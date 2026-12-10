<?php

namespace App\Http\Controllers;

use App\Models\GalleryPhoto;
use App\Support\GalleryImage;
use App\Support\GalleryVideo;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class GalleryController extends Controller
{
    public function publicIndex(): Response
    {
        return Inertia::render('Public/Gallery', ['photos' => $this->photos()]);
    }

    public function index(): Response
    {
        return Inertia::render('Gallery/Index', ['photos' => $this->photos()]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validateEntry($request);
        if (isset($data['image'])) {
            $data['image'] = GalleryImage::store($data['image']);
        }

        try {
            GalleryPhoto::create($data);
        } catch (Throwable $exception) {
            if (isset($data['image'])) {
                Storage::disk('public')->delete($data['image']);
            }
            throw $exception;
        }

        return to_route('gallery.index')->with('success', 'Konten ditambahkan ke galeri.');
    }

    public function update(Request $request, GalleryPhoto $photo): RedirectResponse
    {
        $data = $this->validateEntry($request, $photo);
        $image = $data['image'] ?? null;
        unset($data['image']);
        if ($image !== null) {
            $data['image'] = GalleryImage::store($image);
        }

        try {
            $previous = DB::transaction(function () use ($photo, $data) {
                $current = GalleryPhoto::lockForUpdate()->findOrFail($photo->id);
                $oldImage = $current->image;
                $current->update($data);

                return $oldImage;
            });
        } catch (Throwable $exception) {
            if (isset($data['image'])) {
                Storage::disk('public')->delete($data['image']);
            }
            throw $exception;
        }

        if (isset($data['image'])) {
            Storage::disk('public')->delete($previous);
        }

        return back()->with('success', 'Konten galeri diperbarui.');
    }

    public function destroy(GalleryPhoto $photo): RedirectResponse
    {
        $image = DB::transaction(function () use ($photo) {
            $current = GalleryPhoto::lockForUpdate()->findOrFail($photo->id);
            $current->delete();

            return $current->image;
        });
        if ($image !== null) {
            Storage::disk('public')->delete($image);
        }

        return back()->with('success', 'Konten dihapus dari galeri.');
    }

    private function photos(): LengthAwarePaginator
    {
        return GalleryPhoto::latest('id')->paginate(12)->through(fn (GalleryPhoto $photo) => [
            'id' => $photo->id,
            'title' => $photo->title,
            'caption' => $photo->caption,
            'image_url' => $photo->image === null ? null : Storage::disk('public')->url($photo->image),
            'video' => $photo->video_url === null ? null : GalleryVideo::fromUrl($photo->video_url),
        ]);
    }

    private function validateEntry(Request $request, ?GalleryPhoto $photo = null): array
    {
        $isVideo = $photo ? $photo->video_url !== null : $request->filled('video_url');

        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'caption' => ['nullable', 'string', 'max:1000'],
            'image' => $isVideo ? ['prohibited'] : [
                $photo === null ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240',
            ],
            'video_url' => $isVideo ? ['required', 'string', 'max:2048'] : ['prohibited'],
        ], [
            'title.required' => 'Judul wajib diisi.',
            'title.max' => 'Judul maksimal 150 karakter.',
            'caption.max' => 'Keterangan maksimal 1.000 karakter.',
            'image.required' => 'Pilih foto untuk diunggah.',
            'image.image' => 'Pilih file gambar yang valid.',
            'image.mimes' => 'Format foto harus JPG, PNG, atau WebP.',
            'image.max' => 'Ukuran file maksimal 10 MB.',
            'image.uploaded' => 'Unggahan gagal. Periksa ukuran file dan coba lagi.',
            'image.prohibited' => 'Unggahan foto hanya untuk konten foto.',
            'video_url.required' => 'Masukkan tautan video.',
            'video_url.prohibited' => 'Tautan video hanya untuk konten video.',
            'video_url.string' => 'Masukkan tautan video yang valid.',
            'video_url.max' => 'Tautan video terlalu panjang.',
        ]);

        unset($data[$isVideo ? 'image' : 'video_url']);
        if ($isVideo) {
            $video = GalleryVideo::fromUrl($data['video_url']);
            if ($video === null) {
                throw ValidationException::withMessages([
                    'video_url' => 'Gunakan tautan HTTPS langsung dari YouTube, Instagram, TikTok, atau Facebook.',
                ]);
            }
            $data['video_url'] = $video['url'];
        }

        return $data;
    }
}
