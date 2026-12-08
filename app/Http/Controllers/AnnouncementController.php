<?php
namespace App\Http\Controllers;

use App\Models\Announcement;
use Carbon\CarbonImmutable;
use App\Support\PublicUploads;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class AnnouncementController extends Controller
{
    public function index(Request $request)
    {
        $query = Announcement::with('creator')->latest();
        if ($request->filled('search')) {
            $query->where('judul', 'like', '%'.$request->input('search').'%');
        }
        if ($request->filled('tipe')) {
            $query->where('tipe', $request->input('tipe'));
        }

        return Inertia::render('Announcements/Index', [
            'announcements' => $query->paginate(15)->withQueryString(),
            'filters' => $request->only('search', 'tipe'),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->announcementData($request) + ['status' => 'published'];
        PublicUploads::save(new Announcement, $data + [
            'created_by' => Auth::id(),
            'published_at' => $data['status'] === 'published' ? now() : null,
        ], ['gambar' => 'announcements']);

        return back()->with('success', 'Pengumuman berhasil disimpan.');
    }

    public function update(Request $request, Announcement $announcement)
    {
        $data = $this->announcementData($request);
        $status = $data['status'] ?? $announcement->status;
        if ($status === 'published' && (! $announcement->published_at || $announcement->status !== 'published')) {
            $data['published_at'] = now();
        }
        PublicUploads::save($announcement, $data, ['gambar' => 'announcements']);

        return back()->with('success', 'Pengumuman berhasil diperbarui.');
    }

    private function announcementData(Request $request): array
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'isi' => 'required|string',
            'tipe' => 'required|in:umum,urgent,info_sholat',
            'status' => 'sometimes|required|in:draft,published,archived',
            'expired_at' => 'nullable|date_format:Y-m-d',
            'is_running_text' => 'boolean',
            'send_whatsapp' => 'boolean',
            'send_email' => 'boolean',
            'gambar' => 'nullable|image|max:2048',
        ]);

        if (! empty($validated['expired_at'])) {
            $validated['expired_at'] = CarbonImmutable::parse($validated['expired_at'], config('app.business_timezone'))
                ->endOfDay()->setTimezone(config('app.timezone'));
        }

        return $validated;
    }

    public function destroy(Announcement $announcement)
    {
        $announcement->delete();
        return back()->with('success', 'Pengumuman berhasil dihapus.');
    }
}