<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    protected $fillable = ['title', 'category_id', 'body', 'sections', 'files'];

    protected $casts = ['sections' => 'array', 'files' => 'array'];

    protected $hidden = ['files'];

    protected $appends = ['attachments'];

    public function getAttachmentsAttribute(): array
    {
        return array_column($this->files ?? [], 'name', 'id');
    }
}
