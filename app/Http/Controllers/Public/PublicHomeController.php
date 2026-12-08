<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Activity;
use App\Models\JumahSchedule;
use App\Models\SholatSchedule;
use App\Models\Transaction;
use App\Services\SihatPrayerSchedule;
use Inertia\Inertia;
use Carbon\Carbon;

class PublicHomeController extends Controller
{
    public function index()
    {
        $today = Carbon::today(config('app.business_timezone'))->locale('id');

        $schedule = SholatSchedule::whereDate('tanggal', $today->toDateString())->synced()->orderByRaw('CASE WHEN sihat_synced_at IS NOT NULL THEN 0 ELSE 1 END')->first();

        return Inertia::render('Public/Home', [
            // Jadwal Sholat Hari Ini
            'jadwal_sholat' => $schedule ? SihatPrayerSchedule::publicData($schedule) : null,

            'sholat_region' => config('services.sihat.region'),

            // Pengumuman Terbaru
            'announcements' => Announcement::visibleOnWebsite()
                ->latest('published_at')
                ->latest('id')
                ->get()
                ->map(fn (Announcement $announcement) => $announcement->publicDetails()),

            // Kegiatan masjid
            'upcoming_activities' => Activity::visibleOnWebsite()
                ->get()
                ->map(fn (Activity $activity) => [$activity, $activity->nextOccurrence()])
                ->sortBy(fn (array $entry) => $entry[1]?->timestamp ?? PHP_INT_MAX)
                ->map(fn (array $entry) => $entry[0]->publicSchedule($entry[1]))
                ->values(),

            // Jadwal Khatib Jumat Berikutnya
            'next_jumat' => JumahSchedule::with(['khatib', 'imam', 'muadzin'])
                ->where('tanggal_jumat', '>=', $today)
                ->where('status', 'terjadwal')
                ->orderBy('tanggal_jumat')
                ->first(),

            // Highlight Keuangan Bulan Ini (agregat, tanpa detail)
            'finance_highlight' => [
                'bulan' => $today->translatedFormat('F Y'),
                'total_pemasukan' => Transaction::where('jenis', 'pemasukan')
                    ->where('status', 'approved')
                    ->where('is_public', true)
                    ->whereMonth('tanggal', $today->month)
                    ->whereYear('tanggal', $today->year)
                    ->sum('jumlah'),
                'total_pengeluaran' => Transaction::where('jenis', 'pengeluaran')
                    ->where('status', 'approved')
                    ->where('is_public', true)
                    ->whereMonth('tanggal', $today->month)
                    ->whereYear('tanggal', $today->year)
                    ->sum('jumlah'),
            ],
        ]);
    }
}