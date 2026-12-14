<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PublicInventoryController extends Controller
{
    public function __invoke(Request $request)
    {
        $search = trim($request->string('search')->toString());
        $query = Asset::with('category:id,nama')
            ->select(['id', 'kode_aset', 'category_id', 'nama', 'jumlah', 'kondisi', 'foto']);
        $selected = $request->filled('asset') ? (clone $query)->find($request->integer('asset')) : null;
        $assets = $query->when($search !== '', fn ($query) => $query->where(function ($query) use ($search) {
            $query->whereLike('nama', "%{$search}%")
                ->orWhereLike('kode_aset', "%{$search}%")
                ->orWhereHas('category', fn ($category) => $category->whereLike('nama', "%{$search}%"));
        }))
            ->orderBy('nama')
            ->orderBy('id')
            ->paginate(12)
            ->appends(['search' => $search])
            ->through($this->publicDetails(...));

        return Inertia::render('Public/Inventory/Index', [
            'assets' => $assets,
            'search' => $search,
            'selectedAsset' => $selected ? $this->publicDetails($selected) : null,
            'assetUnavailable' => $request->filled('asset') && !$selected,
        ]);
    }

    private function publicDetails(Asset $asset): array
    {
        return [
            'id' => $asset->id,
            'kode_aset' => $asset->kode_aset,
            'nama' => $asset->nama,
            'kategori' => $asset->category?->nama,
            'jumlah' => $asset->jumlah,
            'kondisi' => $asset->kondisi,
            'foto_url' => $asset->foto ? Storage::disk('public')->url($asset->foto) : null,
        ];
    }
}
