<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Activity;
use App\Models\JumahSchedule;
use App\Models\SholatSchedule;
use App\Models\Transaction;
use Inertia\Inertia;
use Carbon\Carbon;

class PublicHomeController extends Controller
{
    public function index()
    {
        $today = Carbon::today();
        $activityHorizon = now('Asia/Jakarta')->addDays(7)->endOfDay();

        return Inertia::render('Public/Home', [
            // Jadwal Sholat Hari Ini
            'jadwal_sholat' => SholatSchedule::where('tanggal', $today)->first(),

            // Pengumuman Terbaru (max 3)
            'announcements' => Announcement::where('status', 'published')
                ->where(function ($q) use ($today) {
                    $q->whereNull('expired_at')
                      ->orWhere('expired_at', '>=', $today);
                })
                ->orderBy('published_at', 'desc')
                ->limit(3)
                ->get(['id', 'judul', 'isi', 'gambar', 'tipe', 'published_at']),

            // Kegiatan Mendatang (7 hari ke depan)
            'upcoming_activities' => Activity::upcomingPublic()
                ->where('tanggal_mulai', '<=', $activityHorizon->toDateTimeString())
                ->get()
                ->map(fn (Activity $activity) => [$activity, $activity->nextOccurrence()])
                ->filter(fn (array $entry) => $entry[1] && $entry[1]->lessThanOrEqualTo($activityHorizon))
                ->sortBy(fn (array $entry) => $entry[1]->timestamp)
                ->take(5)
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
                'bulan' => Carbon::now()->translatedFormat('F Y'),
                'total_pemasukan' => Transaction::where('jenis', 'pemasukan')
                    ->where('status', 'approved')
                    ->where('is_public', true)
                    ->whereMonth('tanggal', Carbon::now()->month)
                    ->whereYear('tanggal', Carbon::now()->year)
                    ->sum('jumlah'),
                'total_pengeluaran' => Transaction::where('jenis', 'pengeluaran')
                    ->where('status', 'approved')
                    ->where('is_public', true)
                    ->whereMonth('tanggal', Carbon::now()->month)
                    ->whereYear('tanggal', Carbon::now()->year)
                    ->sum('jumlah'),
            ],
        ]);
    }
}