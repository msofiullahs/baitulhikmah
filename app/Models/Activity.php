<?php

namespace App\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\{BelongsTo, BelongsToMany};

class Activity extends Model
{
    use SoftDeletes;

    public const RECURRENCES = ['monthly' => 'Bulanan', 'biweekly' => '2 Mingguan', 'weekly' => 'Mingguan'];

    public const WEEKDAYS = [1 => 'Senin', 2 => 'Selasa', 3 => 'Rabu', 4 => 'Kamis', 5 => 'Jumat', 6 => 'Sabtu', 7 => 'Minggu'];

    protected $fillable = [
        'nama', 'deskripsi', 'kategori', 'tanggal_mulai', 'tanggal_selesai',
        'lokasi', 'penanggung_jawab', 'anggaran', 'poster', 'status', 'is_public', 'created_by',
        'recurrence', 'recurrence_day', 'recurrence_week', 'recurrence_time',
    ];

    protected $casts = [
        'tanggal_mulai' => 'datetime:Y-m-d', 'tanggal_selesai' => 'datetime:Y-m-d',
        'anggaran' => 'decimal:2', 'is_public' => 'boolean',
        'recurrence_day' => 'integer', 'recurrence_week' => 'integer',
    ];

    public function scopeVisibleOnWebsite(Builder $query): Builder
    {
        return $query->where('status', '!=', 'draft');
    }

    public function recurrenceLabel(): ?string
    {
        if (! $this->recurrence) {
            return null;
        }

        $label = self::RECURRENCES[$this->recurrence].' · '.self::WEEKDAYS[$this->recurrence_day];

        return $this->recurrence === 'monthly' ? $label.' ke-'.$this->recurrence_week : $label;
    }

    public function nextOccurrence(): ?CarbonImmutable
    {
        if (! $this->recurrence) {
            return $this->tanggal_mulai->toImmutable();
        }

        $start = CarbonImmutable::parse($this->tanggal_mulai->toDateString(), config('app.business_timezone'));
        $today = CarbonImmutable::today(config('app.business_timezone'));
        $from = $start->max($today);
        $weekday = $this->recurrence_day;

        if ($this->recurrence === 'monthly') {
            $month = $from->startOfMonth();

            do {
                $offset = (($weekday - $month->dayOfWeekIso + 7) % 7) + 7 * ($this->recurrence_week - 1);
                $next = $month->addDays($offset);
                $valid = $next->isSameMonth($month) && $next->greaterThanOrEqualTo($from);
                $month = $month->addMonth();
            } while (! $valid);
        } else {
            $first = $start->addDays(($weekday - $start->dayOfWeekIso + 7) % 7);
            $interval = $this->recurrence === 'biweekly' ? 14 : 7;
            $next = $first->addDays((int) ceil(max(0, $first->diffInDays($from)) / $interval) * $interval);
        }

        return $this->tanggal_selesai && $next->toDateString() > $this->tanggal_selesai->toDateString() ? null : $next;
    }

    public function scheduleTime(): ?string
    {
        $startTime = $this->recurrence ? null : $this->tanggal_mulai?->format('H:i');

        return $this->recurrence_time ?? ($startTime && $startTime !== '00:00' ? $startTime : null);
    }

    public function publicSchedule(?CarbonImmutable $occurrence): array
    {
        return [
            'id' => $this->id,
            'nama' => $this->nama,
            'deskripsi' => $this->deskripsi,
            'kategori' => $this->kategori,
            'status' => $this->status,
            'tanggal' => $occurrence?->locale('id')->translatedFormat('l, d F Y'),
            'waktu' => $this->scheduleTime(),
            'lokasi' => $this->lokasi,
            'recurrence_label' => $this->recurrenceLabel(),
            'poster' => $this->poster ? asset('storage/'.$this->poster) : null,
        ];
    }

    public function creator(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
    
    public function members(): BelongsToMany
    {
        return $this->belongsToMany(Jamaah::class, 'activity_members')->using(ActivityMember::class)->withPivot('status_kehadiran')->withTimestamps();
    }
}
