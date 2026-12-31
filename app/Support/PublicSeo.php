<?php

namespace App\Support;

use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PublicSeo
{
    public static function forPage(Request $request, string $siteName, ?array $announcement = null): ?array
    {
        $route = $request->route()->getName();

        [$label, $description] = match ($route) {
            'public.home' => [null, "Informasi resmi {$siteName} di Kebonsari, Sidoarjo. Lihat jadwal sholat, kegiatan, pengumuman, dan laporan keuangan masjid."],
            'public.inventory' => ['Inventaris', "Lihat daftar inventaris dan kondisi barang milik {$siteName}."],
            'public.finance' => ['Laporan Keuangan', "Lihat ringkasan pemasukan, pengeluaran, dan laporan keuangan publik {$siteName}."],
            'public.schedule.sholat' => ['Jadwal Sholat Sidoarjo', "Lihat waktu Subuh, Zuhur, Asar, Magrib, dan Isya untuk wilayah Sidoarjo di situs {$siteName}."],
            'public.schedule.pengajian' => ['Jadwal Pengajian', "Lihat jadwal pengajian dan kegiatan yang diselenggarakan di {$siteName}."],
            'public.schedule.jumat' => ['Jadwal Sholat Jumat', "Lihat jadwal dan petugas sholat Jumat di {$siteName}."],
            'public.articles' => ['Artikel', "Baca artikel dan unduh materi dari {$siteName}."],
            'public.articles.show' => [$request->route('article')->title, "Artikel dari {$siteName}."],
            'public.announcements' => ['Pengumuman', "Baca pengumuman terbaru dan informasi kegiatan dari {$siteName}."],
            'public.announcements.show' => [$announcement['judul'], "Baca pengumuman terbaru dari {$siteName}."],
            'public.gallery' => ['Galeri', "Lihat foto dan video kegiatan {$siteName}."],
            'public.contact' => ['Kontak', "Temukan alamat, petunjuk arah, dan informasi kontak {$siteName}."],
            default => [null, null],
        };

        if ($description === null) {
            return null;
        }

        $parameters = $request->route()->parameters();
        if ($route === 'public.articles' && $request->filled('category')) {
            $parameters['category'] = $request->integer('category');
        }
        if ($announcement !== null) {
            $parameters['announcement'] = $announcement['id'];
            $body = html_entity_decode(strip_tags($announcement['isi'] ?? ''), ENT_QUOTES | ENT_HTML5, 'UTF-8');
            $description = Str::limit(Str::squish($body), 155) ?: $description;
        }

        $page = $request->query('page');
        if (($route === 'public.gallery' || ($route === 'public.announcements' && ! $request->anyFilled(['search', 'tipe'])))
            && is_string($page) && ctype_digit($page) && (int) $page > 1) {
            $parameters['page'] = (int) $page;
            $label .= ' – Halaman '.$parameters['page'];
        }

        $origin = rtrim(config('app.url'), '/');
        $announcementImage = $announcement['gambar'] ?? null;
        $image = $announcementImage ?? $origin.'/assets/mbh-horizontal.png';
        $imageAlt = $announcementImage === null ? "Logo {$siteName}" : $announcement['judul'];
        $title = $label === null ? "{$siteName} | Kebonsari, Sidoarjo" : "{$label} | {$siteName}";

        return [
            'title' => $title,
            'tags' => [
                'description' => $description,
                'og:type' => $announcement === null ? 'website' : 'article',
                'og:locale' => 'id_ID',
                'og:site_name' => $siteName,
                'og:title' => $title,
                'og:description' => $description,
                'og:url' => $origin.route($route, $parameters, false),
                'og:image' => $image,
                'og:image:alt' => $imageAlt,
                'twitter:card' => 'summary_large_image',
                'twitter:title' => $title,
                'twitter:description' => $description,
                'twitter:image' => $image,
                'twitter:image:alt' => $imageAlt,
            ],
        ];
    }
}
