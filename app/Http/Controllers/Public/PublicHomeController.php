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

        return Inertia::render('Public/Home', [
            // Jadwal Sholat Hari Ini
            'jadwal_sholat' => SholatSchedule::where('tanggal', $today)->first(),

            // Pengumuman Terbaru (max 3)
            'announcements' => Announcement::visibleOnWebsite()
                ->latest('published_at')
                ->latest('id')
                ->limit(3)
                ->get()
                ->map(fn (Announcement $announcement) => $announcement->publicDetails()),

            // Kegiatan mendatang terdekat
            'upcoming_activities' => Activity::upcomingPublic()
                ->get()
                ->map(fn (Activity $activity) => [$activity, $activity->nextOccurrence()])
                ->filter(fn (array $entry) => $entry[1] !== null)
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