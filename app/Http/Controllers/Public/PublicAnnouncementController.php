<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicAnnouncementController extends Controller
{
    public function index(Request $request)
    {
        $query = Announcement::where('status', 'published')
            ->where(fn ($q) => $q->whereNull('expired_at')->orWhere('expired_at', '>=', now()));

        if ($request->filled('tipe')) {
            $query->where('tipe', $request->input('tipe'));
        }

        if ($request->filled('search')) {
            $query->where('judul', 'like', '%'.$request->input('search').'%');
        }

        $announcements = $query->latest('published_at')->paginate(12)->withQueryString()
            ->through(function (Announcement $announcement) {
                $announcement->gambar = $announcement->gambar ? asset('storage/'.$announcement->gambar) : null;

                return $announcement;
            });

        return Inertia::render('Public/Announcements/Index', [
            'items' => $announcements,
            'filters' => [
                'tipe' => $request->input('tipe'),
                'search' => $request->input('search'),
                'tipe_list' => [
                    'umum' => 'Pengumuman Umum',
                    'urgent' => 'Penting / Mendesak',
                    'info_sholat' => 'Info Sholat',
                ],
            ],
            'hero_title' => 'Pengumuman',
            'hero_description' => 'Informasi terbaru dari masjid',
        ]);
    }

    public function show(Announcement $announcement)
    {
        // Validasi bahwa pengumuman masih aktif
        if ($announcement->status !== 'published') {
            abort(404);
        }

        if ($announcement->expired_at && $announcement->expired_at->isPast()) {
            abort(404);
        }

        return Inertia::render('Public/Announcements/Show', [
            'announcement' => [
                'id' => $announcement->id,
                'judul' => $announcement->judul,
                'isi' => $announcement->isi,
                'tipe' => $announcement->tipe,
                'gambar' => $announcement->gambar ? asset('storage/' . $announcement->gambar) : null,
                'published_at' => $announcement->published_at?->translatedFormat('d F Y, H:i'),
            ],
        ]);
    }
}