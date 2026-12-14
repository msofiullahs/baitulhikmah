<?php

namespace Tests\Feature;

use App\Models\Asset;
use App\Models\AssetCategory;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicInventoryTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_inventory_lists_visible_asset_details_from_the_dashboard(): void
    {
        $category = AssetCategory::create(['nama' => 'Audio']);
        $asset = Asset::create([
            'kode_aset' => 'AST-0001',
            'nama' => 'Mikrofon',
            'category_id' => $category->id,
            'tanggal_perolehan' => '2026-01-01',
            'jumlah' => 2,
            'kondisi' => 'baik',
            'foto' => 'assets/mikrofon.jpg',
            'harga_perolehan' => 125000,
        ]);
        $deleted = $asset->replicate()->fill(['kode_aset' => 'AST-0002']);
        $deleted->save();
        $deleted->delete();

        $this->get(route('public.inventory'))->assertInertia(fn (Assert $page) => $page
            ->component('Public/Inventory/Index')
            ->has('assets.data', 1, fn (Assert $item) => $item
                ->where('id', $asset->id)
                ->where('kode_aset', 'AST-0001')
                ->where('nama', 'Mikrofon')
                ->where('kategori', 'Audio')
                ->where('jumlah', 2)
                ->where('kondisi', 'baik')
                ->where('foto_url', Storage::disk('public')->url('assets/mikrofon.jpg'))));

        foreach (['Mikro', 'AST-0001', 'Audio'] as $search) {
            $this->get(route('public.inventory', ['search' => $search]))
                ->assertInertia(fn (Assert $page) => $page->has('assets.data', 1)->where('assets.data.0.id', $asset->id));
        }

        $this->get(route('public.inventory', ['search' => 'unmatched', 'asset' => $asset->id]))
            ->assertInertia(fn (Assert $page) => $page->has('assets.data', 0)->where('selectedAsset.id', $asset->id));
        $this->get(route('public.inventory', ['asset' => $deleted->id]))
            ->assertInertia(fn (Assert $page) => $page->where('selectedAsset', null)->where('assetUnavailable', true));
    }
}
