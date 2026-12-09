<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PublicInventoryController extends Controller
{
    public function __invoke()
    {
        $assets = Asset::with('category:id,nama')
            ->orderBy('nama')
            ->orderBy('id')
            ->paginate(12, ['id', 'category_id', 'nama', 'jumlah', 'kondisi', 'foto'])
            ->through(fn (Asset $asset) => [
                'id' => $asset->id,
                'nama' => $asset->nama,
                'kategori' => $asset->category?->nama,
                'jumlah' => $asset->jumlah,
                'kondisi' => $asset->kondisi,
                'foto_url' => $asset->foto ? Storage::disk('public')->url($asset->foto) : null,
            ]);

        return Inertia::render('Public/Inventory/Index', ['assets' => $assets]);
    }
}
