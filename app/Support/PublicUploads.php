<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use RuntimeException;
use Throwable;

class PublicUploads
{
    public static function store(UploadedFile $file, string $directory, string $field): string
    {
        $path = $file->store($directory, 'public');

        if ($path === false) {
            throw ValidationException::withMessages([$field => 'File gagal disimpan. Silakan coba lagi.']);
        }

        return $path;
    }

    public static function save(Model $model, array $data, array $directories): Model
    {
        $newPaths = [];
        $replacedPaths = [];
        $disk = Storage::disk('public');

        try {
            foreach ($directories as $field => $directory) {
                $file = $data[$field] ?? null;
                unset($data[$field]);

                if ($file instanceof UploadedFile) {
                    $data[$field] = $newPaths[] = self::store($file, $directory, $field);
                    $oldPath = $model->getAttribute($field);
                    if (is_string($oldPath) && str_starts_with($oldPath, $directory.'/')) {
                        $replacedPaths[] = $oldPath;
                    }
                }
            }

            if (! $model->fill($data)->saveOrFail()) {
                throw new RuntimeException('The upload record could not be saved.');
            }
        } catch (Throwable $exception) {
            if ($newPaths !== []) {
                $disk->delete($newPaths);
            }
            throw $exception;
        }

        if ($replacedPaths !== []) {
            $disk->delete($replacedPaths);
        }

        return $model;
    }
}
