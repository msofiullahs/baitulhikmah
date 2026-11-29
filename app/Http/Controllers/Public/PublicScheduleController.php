<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\SholatSchedule;
use App\Models\Activity;
use App\Models\JumahSchedule;
use App\Models\Khatib;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Inertia\Inertia;
use Carbon\Carbon;

class PublicScheduleController extends Controller
{
    /**
     * Jadwal Sholat (7 hari ke depan)
     */
    public function sholat()
    {
        $schedules = SholatSchedule::where('tanggal', '>=', Carbon::today())
            ->where('tanggal', '<=', Carbon::today()->addDays(6))
            ->orderBy('tanggal')
            ->get();

        return Inertia::render('Public/Schedule/Sholat', [
            'schedules' => $schedules->map(fn($s) => [
                'tanggal' => $s->tanggal->translatedFormat('l, d F Y'),
                'tanggal_short' => $s->tanggal->translatedFormat('D, d M'),
                'is_today' => $s->tanggal->isToday(),
                'subuh' => $s->subuh,
                'dzuhur' => $s->dzuhur,
                'ashar' => $s->ashar,
                'maghrib' => $s->maghrib,
                'isya' => $s->isya,
            ]),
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
                    'kelas-tahsin' => 'Kelas Tahsin',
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
            ->where('tanggal_jumat', '>=', Carbon::today())
            ->where('tanggal_jumat', '<=', Carbon::today()->addMonths(3))
            ->where('status', 'terjadwal')
            ->orderBy('tanggal_jumat')
            ->get();

        return Inertia::render('Public/Schedule/Jumat', [
            'schedules' => $schedules->map(fn($s) => [
                'tanggal' => $s->tanggal_jumat->translatedFormat('l, d F Y'),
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