<?php
namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Jamaah;
use App\Models\Activity;
use App\Support\CashFlow;
use Inertia\Inertia;
use Carbon\CarbonImmutable;

class DashboardController extends Controller
{
    public function index()
    {
        $today = CarbonImmutable::today(config('app.business_timezone'));

        return Inertia::render('Dashboard/Index', [
            'stats' => [
                'total_jamaah' => Jamaah::where('status', 'aktif')->count(),
                ...CashFlow::summary($today),
            ],
            'recent_transactions' => Transaction::with(['category', 'cashbox'])
                ->latest('tanggal')->limit(5)->get(),
            'upcoming_activities' => Activity::where('tanggal_mulai', '>=', $today)
                ->orderBy('tanggal_mulai')->limit(5)->get(['id', 'nama', 'tanggal_mulai', 'lokasi']),
            'chart_data' => CashFlow::chart($today),
        ]);
    }
}
