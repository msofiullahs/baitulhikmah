<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Validation\ValidationException;

class GalleryImage
{
    public static function store(UploadedFile $file): string
    {
        if (! function_exists('imagewebp') || ! (imagetypes() & IMG_WEBP)) {
            throw ValidationException::withMessages(['image' => 'Kompresi foto belum tersedia. Hubungi pengelola situs.']);
        }

        $path = $file->getPathname();
        $size = @getimagesize($path);
        if (! $size || $size[0] * $size[1] > 26_000_000) {
            throw ValidationException::withMessages(['image' => 'Foto harus berisi maksimal 26 megapiksel.']);
        }

        $image = match ($size[2]) {
            IMAGETYPE_JPEG => @imagecreatefromjpeg($path),
            IMAGETYPE_PNG => @imagecreatefrompng($path),
            IMAGETYPE_WEBP => @imagecreatefromwebp($path),
            default => false,
        };
        if (! $image) {
            throw ValidationException::withMessages(['image' => 'Foto tidak dapat dibaca. Pilih foto JPG, PNG, atau WebP statis.']);
        }

        $scale = min(1, 1920 / max($size[0], $size[1]));
        $width = max(1, (int) round($size[0] * $scale));
        $height = max(1, (int) round($size[1] * $scale));
        $thumbnail = imagecreatetruecolor($width, $height);
        imagealphablending($thumbnail, false);
        imagesavealpha($thumbnail, true);
        imagecopyresampled($thumbnail, $image, 0, 0, 0, 0, $width, $height, $size[0], $size[1]);
        unset($image);

        if ($size[2] === IMAGETYPE_JPEG && function_exists('exif_read_data')) {
            $orientation = (int) (@exif_read_data($path)['Orientation'] ?? 1);
            if (in_array($orientation, [2, 5, 7], true)) {
                imageflip($thumbnail, IMG_FLIP_HORIZONTAL);
            }
            if ($orientation === 4) {
                imageflip($thumbnail, IMG_FLIP_VERTICAL);
            }
            $angle = match ($orientation) {
                3 => 180,
                5, 8 => 90,
                6, 7 => -90,
                default => 0,
            };
            if ($angle !== 0) {
                $thumbnail = imagerotate($thumbnail, $angle, 0);
            }
        }

        $temporary = tmpfile();
        if ($temporary === false) {
            throw ValidationException::withMessages(['image' => 'Foto sementara gagal dibuat. Silakan coba lagi.']);
        }

        try {
            $compressedPath = stream_get_meta_data($temporary)['uri'];
            if (! imagewebp($thumbnail, $compressedPath, 80) || fstat($temporary)['size'] === 0) {
                throw ValidationException::withMessages(['image' => 'Foto gagal dikompresi. Silakan coba lagi.']);
            }

            return PublicUploads::store(new UploadedFile($compressedPath, 'photo.webp', 'image/webp', null, true), 'gallery', 'image');
        } finally {
            fclose($temporary);
        }
    }
}
