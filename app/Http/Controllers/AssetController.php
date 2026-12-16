<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\AssetCategory;
use App\Support\PublicUploads;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Endroid\QrCode\Builder\Builder;
use Endroid\QrCode\Encoding\Encoding;
use Endroid\QrCode\ErrorCorrectionLevel;
use Endroid\QrCode\Label\Font\OpenSans;
use Endroid\QrCode\RoundBlockSizeMode;
use Endroid\QrCode\Writer\PngWriter;

class AssetController extends Controller
{
    public function index(Request $request)
    {
        $query = Asset::with(['category', 'maintenances'])
            ->orderBy('created_at', 'desc');

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('kode_aset', 'like', "%{$request->search}%")
                  ->orWhere('nama', 'like', "%{$request->search}%");
            });
        }

        if ($request->filled('kondisi')) {
            $query->where('kondisi', $request->kondisi);
        }

        $assets = $query->paginate(15)->withQueryString();
        $categories = AssetCategory::all(['id', 'nama']);

        $stats = [
            'total_items' => Asset::count(),
            'total_value' => Asset::sum('nilai_sisa'),
            'baik' => Asset::where('kondisi', 'baik')->count(),
            'perlu_perbaikan' => Asset::whereIn('kondisi', ['rusak_ringan', 'rusak_berat'])->count(),
        ];

        return Inertia::render('Assets/Index', [
            'assets' => $assets,
            'categories' => $categories,
            'stats' => $stats,
            'filters' => $request->only(['search', 'kondisi']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:asset_categories,id',
            'nama' => 'required|string|max:255',
            'merk' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'jumlah' => 'required|integer|min:1',
            'tanggal_perolehan' => 'required|date',
            'harga_perolehan' => 'required|numeric|min:0',
            'kondisi' => 'required|in:baik,rusak_ringan,rusak_berat,dihapuskan',
            'lokasi' => 'required|string|max:255',
            'deskripsi' => 'nullable|string|max:5000',
            'foto' => 'nullable|image|max:2048',
        ]);

        $validated['kode_aset'] = 'AST-'.strtoupper(Str::random(16));
        $validated['nilai_sisa'] = $validated['harga_perolehan'];

        PublicUploads::save(new Asset, $validated, ['foto' => 'assets']);

        return redirect()->route('assets.index')->with('success', 'Aset berhasil ditambahkan.');
    }

    public function qr(Asset $asset)
    {
        $result = Builder::create()
            ->writer(new PngWriter())
            ->data(route('public.inventory', ['asset' => $asset->id]))
            ->encoding(new Encoding('UTF-8'))
            ->errorCorrectionLevel(ErrorCorrectionLevel::High)
            ->size(300)
            ->margin(10)
            ->roundBlockSizeMode(RoundBlockSizeMode::Margin)
            ->build();

        $qr = $result->getImage();
        $font = new OpenSans(12);
        $labels = "Kode: {$asset->kode_aset}\n".Str::wordWrap("Nama Aset: {$asset->nama}", 32, "\n", true);
        $lines = explode("\n", $labels);
        $width = imagesx($qr);
        foreach ($lines as $line) {
            $bounds = imagettfbbox($font->getSize(), 0, $font->getPath(), $line);
            $width = max($width, $bounds[2] - $bounds[0] + 24);
        }

        $lineHeight = 24;
        $image = imagecreatetruecolor($width, imagesy($qr) + count($lines) * $lineHeight + 12);
        imagefill($image, 0, 0, imagecolorallocate($image, 255, 255, 255));
        imagecopy($image, $qr, intdiv($width - imagesx($qr), 2), 0, 0, 0, imagesx($qr), imagesy($qr));
        $ink = imagecolorallocate($image, 0, 0, 0);
        foreach ($lines as $index => $line) {
            $baseline = imagesy($qr) + 18 + $index * $lineHeight;
            imagettftext($image, $font->getSize(), 0, 12, $baseline, $ink, $font->getPath(), $line);
        }

        return response()->stream(fn () => imagepng($image), 200, ['Content-Type' => 'image/png']);
    }

    public function update(Request $request, Asset $asset)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:asset_categories,id',
            'nama' => 'required|string|max:255',
            'merk' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'jumlah' => 'required|integer|min:1',
            'tanggal_perolehan' => 'required|date',
            'harga_perolehan' => 'required|numeric|min:0',
            'kondisi' => 'required|in:baik,rusak_ringan,rusak_berat,dihapuskan',
            'lokasi' => 'required|string|max:255',
            'deskripsi' => 'nullable|string|max:5000',
            'foto' => 'nullable|image|max:2048',
        ]);

        PublicUploads::save($asset, $validated, ['foto' => 'assets']);

        return redirect()->route('assets.index')->with('success', 'Aset berhasil diperbarui.');
    }

    public function destroy(Asset $asset)
    {
        $asset->delete();
        return redirect()->route('assets.index')->with('success', 'Aset berhasil dihapus.');
    }
}