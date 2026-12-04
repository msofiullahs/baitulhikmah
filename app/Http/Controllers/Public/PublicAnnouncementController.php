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
        $query = Announcement::visibleOnWebsite();

        if ($request->filled('tipe')) {
            $query->where('tipe', $request->input('tipe'));
        }

        if ($request->filled('search')) {
            $query->where('judul', 'like', '%'.$request->input('search').'%');
        }

        $announcements = $query->latest('published_at')->latest('id')->paginate(12)->withQueryString()
            ->through(fn (Announcement $announcement) => $announcement->publicDetails());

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

    public function show(Request $request, string $announcement)
    {
        $details = Announcement::visibleOnWebsite()->findOrFail($announcement)->publicDetails();
        $request->attributes->set('publicAnnouncement', $details);

        return Inertia::render('Public/Announcements/Show', [
            'announcement' => $details,
        ]);
    }
}
