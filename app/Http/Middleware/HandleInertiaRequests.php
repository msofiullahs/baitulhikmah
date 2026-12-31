<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use App\Support\PublicSeo;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $isSignIn = $request->routeIs('login', 'login.store', 'password.request', 'password.email');

        if ($isSignIn || $request->routeIs('profile.show', 'user-profile-information.update', 'user-password.update')) {
            app()->setLocale('id');
        }

        $profile = fn () => once(fn () => $this->publicMosqueProfile());

        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'username' => $request->user()->username,
                    'email' => $request->user()->email,
                    'canManageArticles' => $request->user()->can('manage-articles'),
                    'canManageGallery' => $request->user()->can('manage-gallery'),
                    'canManageJumatBerkah' => $request->user()->can('manage-jumat-berkah'),
                    'roles' => $request->user()->roles->map(fn($role) => [
                        'id' => $role->id,
                        'name' => $role->name,
                    ]),
                ] : null,
            ],
            ...($request->routeIs('public.*') ? [
                'articleCategories' => fn () => \App\Models\ArticleCategory::orderBy('name')->get(['id','name']),
                'mosqueProfile' => $profile,
                'seo' => fn () => PublicSeo::forPage(
                    $request,
                    $profile()['nama_masjid'] ?: config('masjid.nama'),
                    $request->attributes->get('publicAnnouncement'),
                ),
            ] : []),
            ...($isSignIn ? [
                'mosqueBranding' => fn () => array_intersect_key(Setting::mosqueProfile(), array_flip(['nama_masjid'])),
            ] : []),
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
        ]);
    }

    private function publicMosqueProfile(): array
    {
        $profile = Setting::mosqueProfile();
        $address = trim($profile['alamat'] ?? '');

        foreach (['kelurahan', 'kecamatan', 'kota', 'provinsi', 'kode_pos'] as $field) {
            $part = trim($profile[$field] ?? '');
            if ($part !== '' && ! preg_match('/(?<![\p{L}\p{N}])'.preg_quote($part, '/').'(?![\p{L}\p{N}])/iu', $address)) {
                $address = $address === '' ? $part : rtrim($address, " ,").', '.$part;
            }
        }

        $phone = preg_replace('/[\s().-]+/', '', trim($profile['no_telepon'] ?? ''));
        $phone = match (true) {
            str_starts_with($phone, '+') => substr($phone, 1),
            str_starts_with($phone, '00') => substr($phone, 2),
            str_starts_with($phone, '0') => '62'.substr($phone, 1),
            default => $phone,
        };
        $email = trim($profile['email'] ?? '');

        return array_intersect_key($profile, array_flip([
            'nama_masjid', 'alamat', 'no_telepon', 'email', 'logo_url',
            'facebook', 'instagram', 'youtube', 'tiktok',
        ])) + [
            'alamat_lengkap' => $address,
            'whatsapp_url' => preg_match('/^[1-9][0-9]{7,14}$/D', $phone) ? 'https://wa.me/'.$phone : null,
            'email_url' => filter_var($email, FILTER_VALIDATE_EMAIL)
                ? 'mailto:'.str_replace('%40', '@', rawurlencode($email))
                : null,
        ];
    }
}
