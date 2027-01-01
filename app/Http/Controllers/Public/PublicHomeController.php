<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Activity;
use App\Models\JumahSchedule;
use App\Models\SholatSchedule;
use App\Models\Transaction;
use App\Models\Cashbox;
use App\Services\SihatPrayerSchedule;
use Inertia\Inertia;
use Carbon\Carbon;

class PublicHomeController extends Controller
{
    public function index()
    {
        $today = Carbon::today(config('app.business_timezone'))->locale('id');

        $schedule = SholatSchedule::whereDate('tanggal', $today->toDateString())->synced()->orderByRaw('CASE WHEN sihat_synced_at IS NOT NULL THEN 0 ELSE 1 END')->first();

        $publicTransactions = Transaction::approved()->where('tanggal', '<=', $today->toDateString());
        $monthTransactions = (clone $publicTransactions)
            ->where('tanggal', '>=', $today->copy()->startOfMonth()->toDateString());

        return Inertia::render('Public/Home', [
            // Jadwal Sholat Hari Ini
            'jadwal_sholat' => $schedule ? SihatPrayerSchedule::publicData($schedule) : null,

            'sholat_region' => config('services.sihat.region'),

            // Pengumuman Terbaru
            'announcements' => Announcement::visibleOnWebsite()
                ->latest('published_at')
                ->latest('id')
                ->limit(6)
                ->get()
                ->map(fn (Announcement $announcement) => $announcement->publicDetails()),

            // Kegiatan masjid
            'upcoming_activities' => Activity::visibleOnWebsite()
                ->get()
                ->map(fn (Activity $activity) => [$activity, $activity->nextOccurrence()])
                ->sortByDesc(fn (array $entry) => $entry[1]?->toDateString() ?? '')
                ->take(6)
                ->map(fn (array $entry) => $entry[0]->publicSchedule($entry[1]))
                ->values(),

            // Jadwal Khatib Jumat Berikutnya
            'next_jumat' => JumahSchedule::with('khatib:id,nama')
                ->where('tanggal_jumat', '>=', $today)
                ->where('status', 'terjadwal')
                ->orderBy('tanggal_jumat')
                ->first()?->setVisible(['id', 'tanggal_jumat', 'khatib_id', 'tema', 'image', 'khatib']),

            'finance_highlight' => [
                'bulan' => $today->translatedFormat('F Y'),
                'total_pemasukan' => (clone $monthTransactions)->where('jenis', 'pemasukan')->sum('jumlah'),
                'total_pengeluaran' => (clone $monthTransactions)->where('jenis', 'pengeluaran')->sum('jumlah'),
                'total_saldo' => Cashbox::sum('saldo_awal')
                    + (clone $publicTransactions)->where('jenis', 'pemasukan')->sum('jumlah')
                    - (clone $publicTransactions)->where('jenis', 'pengeluaran')->sum('jumlah'),
            ],
        ]);
    }
}
