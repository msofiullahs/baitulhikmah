<?php

namespace App\Http\Controllers;

use App\Models\JumahSchedule;
use App\Models\Khatib;
use App\Support\PublicUploads;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class JumahController extends Controller
{
    public function index()
    {
        return Inertia::render('Jumah/Index', [
            'items' => Khatib::orderBy('nama')->paginate(15),
            'schedules' => JumahSchedule::with(['khatib', 'imam', 'muadzin'])
                ->orderBy('tanggal_jumat', 'desc')->paginate(15),
            'khatibs' => Khatib::where('is_active', true)->get(['id', 'nama']),
        ]);
    }

    public function storeKhatib(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'gelar' => 'nullable|string|max:50',
            'no_hp' => 'nullable|string|max:20',
            'spesialisasi' => 'nullable|string',
            'tipe' => 'required|in:internal,tamu',
        ]);
        Khatib::create($validated);

        return back()->with('success', 'Data khatib berhasil ditambahkan.');
    }

    public function updateKhatib(Request $request, Khatib $khatib)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'gelar' => 'nullable|string|max:50',
            'no_hp' => 'nullable|string|max:20',
            'spesialisasi' => 'nullable|string',
            'tipe' => 'required|in:internal,tamu',
        ]);
        $khatib->update($validated);

        return back()->with('success', 'Data khatib berhasil diperbarui.');
    }

    public function destroyKhatib(Khatib $khatib)
    {
        $khatib->delete();

        return back()->with('success', 'Data khatib berhasil dihapus.');
    }

    public function storeSchedule(Request $request, ?JumahSchedule $schedule = null)
    {
        $validated = $request->validate([
            'tanggal_jumat' => ['required', 'date', Rule::unique('jumah_schedules')->ignore($schedule?->id)],
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'khatib_id' => 'required|exists:khatibs,id',
            'imam_id' => 'nullable|exists:khatibs,id',
            'muadzin_id' => 'nullable|exists:khatibs,id',
            'tema' => 'nullable|string|max:255',
        ]);
        PublicUploads::save($schedule ?? new JumahSchedule, $validated, ['image' => 'jumat']);

        return back()->with('success', 'Jadwal Jumat berhasil disimpan.');
    }

    public function destroySchedule(JumahSchedule $schedule)
    {
        $schedule->delete();
        if ($schedule->image) {
            Storage::disk('public')->delete($schedule->image);
        }

        return back()->with('success', 'Jadwal berhasil dihapus.');
    }
}
