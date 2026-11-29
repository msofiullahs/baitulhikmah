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
        'tanggal_mulai' => 'datetime', 'tanggal_selesai' => 'datetime',
        'anggaran' => 'decimal:2', 'is_public' => 'boolean',
        'recurrence_day' => 'integer', 'recurrence_week' => 'integer',
    ];

    public function scopeUpcomingPublic(Builder $query): Builder
    {
        $today = today('Asia/Jakarta')->toDateString();

        return $query->where('is_public', true)
            ->where(function (Builder $query) use ($today) {
                $query->where(fn (Builder $oneOff) => $oneOff->where('status', 'dijadwalkan')->whereNull('recurrence')->whereDate('tanggal_mulai', '>=', $today))
                    ->orWhere(fn (Builder $routine) => $routine->whereIn('status', ['dijadwalkan', 'berlangsung', 'selesai'])->whereNotNull('recurrence')
                        ->where(fn (Builder $range) => $range->whereNull('tanggal_selesai')
                            ->orWhereDate('tanggal_selesai', '>=', $today)));
            });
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

        $start = CarbonImmutable::parse($this->tanggal_mulai->toDateString(), 'Asia/Jakarta');
        $today = CarbonImmutable::today('Asia/Jakarta');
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

    public function publicSchedule(?CarbonImmutable $occurrence): array
    {
        $time = $occurrence?->format('H:i');

        return [
            'id' => $this->id,
            'nama' => $this->nama,
            'deskripsi' => $this->deskripsi,
            'kategori' => $this->kategori,
            'tanggal' => $occurrence?->locale('id')->translatedFormat('l, d F Y'),
            'waktu' => $this->recurrence_time ?? ($time && $time !== '00:00' ? $time.' WIB' : null),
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
