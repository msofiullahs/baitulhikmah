<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\SholatSchedule;
use App\Models\Activity;
use App\Models\JumahSchedule;
use App\Services\SihatPrayerSchedule;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Carbon\Carbon;

class PublicScheduleController extends Controller
{
    public function sholat()
    {
        $today = SihatPrayerSchedule::today();
        $end = SihatPrayerSchedule::horizon($today);
        $schedules = SholatSchedule::synced()
            ->where('tanggal', '>=', $today->toDateString())
            ->where('tanggal', '<', $end->addDay()->toDateString())
            ->orderBy('tanggal')->orderByRaw('CASE WHEN sihat_synced_at IS NOT NULL THEN 0 ELSE 1 END')->get()->unique(fn (SholatSchedule $row) => $row->tanggal->toDateString());

        return Inertia::render('Public/Schedule/Sholat', [
            'schedules' => $schedules->map(SihatPrayerSchedule::publicData(...))->values(),
            'today' => $today->toDateString(),
            'period' => $today->locale('id')->translatedFormat('j F Y').' – '.$end->locale('id')->translatedFormat('j F Y'),
            'expectedDays' => (int) $today->diffInDays($end->startOfDay()) + 1,
        ]);
    }

    /**
     * Jadwal Pengajian & Kegiatan
     */
    public function pengajian(Request $request)
    {
        $query = Activity::visibleOnWebsite();

        if ($request->filled('kategori')) {
            $query->where('kategori', $request->input('kategori'));
        }
        if ($request->filled('search')) {
            $pattern = '%'.$request->input('search').'%';
            $query->where(fn ($query) => $query->where('nama', 'like', $pattern)->orWhere('deskripsi', 'like', $pattern));
        }

        $activities = $query->get()
            ->map(fn (Activity $activity) => [$activity, $activity->nextOccurrence()])
            ->sortBy(fn (array $entry) => $entry[1]?->timestamp ?? PHP_INT_MAX);
        $page = LengthAwarePaginator::resolveCurrentPage();
        $items = $activities->forPage($page, 12)
            ->map(fn (array $entry) => $entry[0]->publicSchedule($entry[1]))
            ->values();

        return Inertia::render('Public/Schedule/Pengajian', [
            'items' => new LengthAwarePaginator($items, $activities->count(), 12, $page, [
                'path' => $request->url(),
                'query' => $request->query(),
            ]),
            'hero_title' => 'Jadwal Pengajian & Kegiatan',
            'hero_description' => 'Jadwal dan riwayat kegiatan masjid.',
            'filters' => [
                'kategori' => $request->input('kategori'),
                'search' => $request->input('search'),
                'kategori_list' => [
                    'pengajian' => 'Pengajian Rutin',
                    'kajian_akbar' => 'Kajian Akbar',
                    'phbi' => 'Peringatan Hari Besar Islam',
                    'rapat' => 'Rapat',
                    'sosial' => 'Kegiatan Sosial',
                    'olahraga' => 'Olahraga',
                    'lainnya' => 'Lainnya',
                ],
            ],
        ]);
    }

    /**
     * Jadwal Khatib Jumat (3 bulan ke depan)
     */
    public function jumat()
    {
        $schedules = JumahSchedule::with(['khatib', 'imam', 'muadzin'])
            ->where('tanggal_jumat', '>=', Carbon::today(config('app.business_timezone')))
            ->where('tanggal_jumat', '<=', Carbon::today(config('app.business_timezone'))->addMonths(3))
            ->where('status', 'terjadwal')
            ->orderBy('tanggal_jumat')
            ->get();

        return Inertia::render('Public/Schedule/Jumat', [
            'schedules' => $schedules->map(fn($s) => [
                'image' => $s->image,
                'tanggal' => $s->tanggal_jumat->locale('id')->translatedFormat('l, d F Y'),
                'tanggal_short' => $s->tanggal_jumat->translatedFormat('d M Y'),
                'tema' => $s->tema,
                'judul_khutbah' => $s->judul_khutbah,
                'khatib' => $s->khatib ? [
                    'nama' => $s->khatib->nama,
                    'spesialisasi' => $s->khatib->spesialisasi,
                ] : null,
                'imam' => $s->imam ? $s->imam->nama : null,
                'muadzin' => $s->muadzin ? $s->muadzin->nama : null,
            ]),
        ]);
    }
}