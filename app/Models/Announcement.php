<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Announcement extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'judul', 'isi', 'gambar', 'tipe', 'is_running_text', 'status',
        'published_at', 'expired_at', 'send_whatsapp', 'send_email', 'send_push', 'created_by'
    ];

    protected $casts = [
        'published_at' => 'datetime', 'expired_at' => 'datetime',
        'is_running_text' => 'boolean', 'send_whatsapp' => 'boolean',
        'send_email' => 'boolean', 'send_push' => 'boolean'
    ];

    public function scopeVisibleOnWebsite(Builder $query): Builder
    {
        $now = now();

        return $query->where('status', 'published')
            ->where(fn (Builder $query) => $query->whereNull('published_at')->orWhere('published_at', '<=', $now))
            ->where(fn (Builder $query) => $query->whereNull('expired_at')->orWhere('expired_at', '>=', $now));
    }

    public function publicDetails(): array
    {
        return [
            'id' => $this->id,
            'judul' => $this->judul,
            'isi' => $this->isi,
            'tipe' => $this->tipe,
            'gambar' => $this->gambar ? asset('storage/'.$this->gambar) : null,
            'published_at' => $this->published_at?->copy()->setTimezone(config('app.business_timezone'))->locale('id')->translatedFormat('d F Y, H:i'),
        ];
    }

    public function creator(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
}
