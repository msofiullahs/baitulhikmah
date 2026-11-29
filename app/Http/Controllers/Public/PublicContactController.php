<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Inertia\Inertia;

class PublicContactController extends Controller
{
    public function index()
    {
        return Inertia::render('Public/Contact', [
            'map' => $this->map(),
            'pengurus' => [
                [
                    'jabatan' => 'Ketua Ta\'mir',
                    'nama' => config('masjid.ketua.nama'),
                    'no_hp' => config('masjid.ketua.no_hp'),
                ],
                [
                    'jabatan' => 'Sekretaris',
                    'nama' => config('masjid.sekretaris.nama'),
                    'no_hp' => config('masjid.sekretaris.no_hp'),
                ],
                [
                    'jabatan' => 'Bendahara',
                    'nama' => config('masjid.bendahara.nama'),
                    'no_hp' => config('masjid.bendahara.no_hp'),
                ],
            ],
        ]);
    }
    private function map(): array
    {
        $social = Setting::groupValues('social');
        $profile = Setting::mosqueProfile();
        $latitude = $profile['latitude'] ?? null;
        $longitude = $profile['longitude'] ?? null;
        $location = is_numeric($latitude) && is_numeric($longitude)
            && abs((float) $latitude) <= 90 && abs((float) $longitude) <= 180
            ? "$latitude,$longitude"
            : implode(', ', array_filter([$profile['alamat'] ?? null, $profile['kota'] ?? null, $profile['provinsi'] ?? null]));

        $embed = $social['google_maps_embed'] ?? config('masjid.maps_embed_url');
        if (! is_string($embed) || ! preg_match('~^https://(?:www\.)?google\.com/maps/embed(?:\?|/)~', $embed)) {
            $embed = $location ? 'https://maps.google.com/maps?'.http_build_query(['q' => $location, 'output' => 'embed']) : null;
        }

        $directions = $social['google_maps'] ?? config('masjid.maps_url');
        if (! is_string($directions) || ! preg_match('~^https://~i', $directions) || ! filter_var($directions, FILTER_VALIDATE_URL)) {
            $directions = $location ? 'https://www.google.com/maps/dir/?'.http_build_query(['api' => 1, 'destination' => $location]) : null;
        }

        return ['embed' => $embed, 'directions' => $directions];
    }
}
