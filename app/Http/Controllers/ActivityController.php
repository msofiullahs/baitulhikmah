<?php
namespace App\Http\Controllers;

use App\Models\Activity;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class ActivityController extends Controller
{
    public function index(Request $request)
    {
        $query = Activity::with('creator')->orderBy('tanggal_mulai', 'desc');

        if ($request->filled('search')) $query->where('nama', 'like', '%'.$request->input('search').'%');
        if ($request->filled('status')) $query->where('status', $request->status);

        return Inertia::render('Activities/Index', [
            'activities' => $query->paginate(15)->withQueryString()->through(fn (Activity $activity) => $activity->toArray() + ['recurrence_label' => $activity->recurrenceLabel()]),
            'filters' => $request->only(['search', 'status']),
            'recurrences' => Activity::RECURRENCES,
            'weekdays' => Activity::WEEKDAYS,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validatedData($request);

        if ($request->hasFile('poster')) {
            $validated['poster'] = $request->file('poster')->store('activities', 'public');
        }
        $validated['created_by'] = Auth::id();

        Activity::create($validated);
        return redirect()->route('activities.index')->with('success', 'Kegiatan berhasil ditambahkan.');
    }

    public function update(Request $request, Activity $activity)
    {
        $validated = $this->validatedData($request);

        foreach (['tanggal_mulai', 'tanggal_selesai'] as $field) {
            if (isset($validated[$field]) && $validated[$field] === $activity->{$field}?->toDateString()) {
                $validated[$field] = $activity->{$field};
            }
        }

        if ($request->hasFile('poster')) {
            if ($activity->poster) \Storage::disk('public')->delete($activity->poster);
            $validated['poster'] = $request->file('poster')->store('activities', 'public');
        }

        $activity->update($validated);
        return redirect()->route('activities.index')->with('success', 'Kegiatan berhasil diperbarui.');
    }

    private function validatedData(Request $request): array
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'kategori' => 'required|in:pengajian,rapat,phbi,kajian_akbar,sosial,olahraga,lainnya',
            'tanggal_mulai' => 'required|date',
            'tanggal_selesai' => 'nullable|date|after_or_equal:tanggal_mulai',
            'lokasi' => 'required|string|max:255',
            'penanggung_jawab' => 'nullable|string|max:255',
            'anggaran' => 'nullable|numeric|min:0',
            'status' => 'sometimes|required|in:draft,dijadwalkan,berlangsung,selesai,dibatalkan',
            'is_public' => 'sometimes|boolean',
            'poster' => 'nullable|image|max:2048',
            'recurrence' => ['nullable', Rule::in(array_keys(Activity::RECURRENCES))],
            'recurrence_day' => ['exclude_unless:recurrence,monthly,biweekly,weekly', 'required', 'integer', 'between:1,7'],
            'recurrence_week' => ['exclude_unless:recurrence,monthly', 'required', 'integer', 'between:1,5'],
            'recurrence_time' => ['exclude_unless:recurrence,monthly,biweekly,weekly', 'required', 'string', 'max:100'],
        ]);

        unset($validated['poster']);

        return $validated + ['recurrence' => null, 'recurrence_day' => null, 'recurrence_week' => null, 'recurrence_time' => null];
    }

    public function destroy(Activity $activity)
    {
        $activity->delete();
        return redirect()->route('activities.index')->with('success', 'Kegiatan berhasil dihapus.');
    }
}