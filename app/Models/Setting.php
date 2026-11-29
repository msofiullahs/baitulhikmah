<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    public const MOSQUE_OFFICERS = [
        'ketua' => "Ketua Ta’mir",
        'sekretaris' => 'Sekretaris',
        'bendahara' => 'Bendahara',
    ];

    protected $fillable = ['key', 'value', 'type', 'group', 'description'];

    protected $casts = [
        'value' => 'string',
    ];

    /**
     * Get setting value by key
     */
    public static function get(string $key, $default = null)
    {
        $setting = self::where('key', $key)->first();
        return $setting ? $setting->value : $default;
    }

    /**
     * Set setting value
     */
    public static function set(string $key, $value, string $group = 'general', string $description = ''): void
    {
        self::updateOrCreate(
            ['key' => $key],
            [
                'value' => is_array($value) ? json_encode($value) : $value,
                'type' => is_array($value) ? 'json' : 'string',
                'group' => $group,
                'description' => $description,
            ]
        );
    }

    public static function groupValues(string $group): array
    {
        $prefix = $group.'.';
        $stored = self::where('group', $group)
            ->orWhere('key', 'like', $prefix.'%')
            ->pluck('value', 'key')
            ->all();
        $values = $stored;

        foreach ($stored as $key => $value) {
            if (str_starts_with($key, $prefix)) {
                $values[substr($key, strlen($prefix))] = $value;
                unset($values[$key]);
            }
        }

        return $values;
    }

    public static function mosqueProfile(): array
    {
        $social = self::groupValues('social');
        $socialLinks = [];
        foreach (['facebook', 'instagram', 'twitter', 'youtube', 'tiktok', 'whatsapp_group', 'website'] as $field) {
            $value = $social[$field] ?? $social[$field.'_url'] ?? null;
            if (filled($value)) {
                $socialLinks[$field] = $value;
            }
        }

        $defaults = [
            'nama_masjid' => config('masjid.nama'),
            'alamat' => config('masjid.alamat'),
            'no_telepon' => config('masjid.no_hp'),
            'email' => config('masjid.email'),
            'facebook' => config('masjid.facebook'),
            'instagram' => config('masjid.instagram'),
            'youtube' => config('masjid.youtube'),
            'tiktok' => config('masjid.tiktok'),
            'jam_buka' => '04:00',
            'jam_tutup' => '22:00',
        ];

        foreach (array_keys(self::MOSQUE_OFFICERS) as $role) {
            $defaults[$role.'_nama'] = config("masjid.$role.nama");
            $phone = preg_replace('/[+\s().-]+/', '', (string) config("masjid.$role.no_hp"));
            $defaults[$role.'_hp'] = str_starts_with($phone, '0') ? '62'.substr($phone, 1) : $phone;
        }

        $legacyFields = array_flip([
            'nama_masjid', 'nama_tamir', 'alamat', 'kota', 'provinsi', 'kode_pos',
            'no_telepon', 'email', 'logo_url', 'latitude', 'longitude',
        ]);

        return array_replace(
            $defaults,
            $socialLinks,
            array_intersect_key(self::groupValues('general'), $legacyFields),
            self::groupValues('masjid'),
        );
    }

    /**
     * Get all settings by group
     */
    public static function group(string $group)
    {
        return self::where('group', $group)->pluck('value', 'key')->toArray();
    }
}