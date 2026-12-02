<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class SholatSchedule extends Model
{
    protected $fillable = ['tanggal', 'subuh', 'dzuhur', 'ashar', 'maghrib', 'isya', 'sihat_synced_at', 'aladhan_synced_at'];

    public function scopeSynced(Builder $query): Builder
    {
        return $query->where(fn (Builder $query) => $query->whereNotNull('sihat_synced_at')->orWhereNotNull('aladhan_synced_at'));
    }

    protected $casts = [
        'tanggal' => 'date',
        'subuh' => 'datetime:H:i',
        'dzuhur' => 'datetime:H:i',
        'ashar' => 'datetime:H:i',
        'maghrib' => 'datetime:H:i',
        'isya' => 'datetime:H:i',
    ];
}
