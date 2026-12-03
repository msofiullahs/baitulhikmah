<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class JumatBerkahEntry extends Model
{
    use SoftDeletes;

    public const TYPES = ['donation', 'expense', 'meal'];

    protected $fillable = ['friday', 'donation_date', 'type', 'quantity', 'item', 'unit', 'donor', 'note', 'created_by'];

    protected function casts(): array
    {
        return ['quantity' => 'integer'];
    }
}
