<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Inertia\Inertia;

class PublicContactController extends Controller
{
    public function index()
    {
        $profile = Setting::mosqueProfile();
        $officers = [];

        foreach (Setting::MOSQUE_OFFICERS as $role => $label) {
            $name = $profile[$role.'_nama'];
            $phone = $profile[$role.'_hp'];
            $phone = is_string($phone) && preg_match('/^[1-9][0-9]{7,14}$/D', $phone) ? $phone : null;

            if (filled($name) || $phone) {
                $officers[] = ['jabatan' => $label, 'nama' => $name, 'no_hp' => $phone];
            }
        }

        return Inertia::render('Public/Contact', [
            'map' => $this->map($profile),
            'pengurus' => $officers,
        ]);
    }

    private function map(array $profile): array
    {
        $social = Setting::groupValues('social');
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
