<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class ProgramGallery extends Model
{
    protected $fillable = [
        'program_id',
        'file', 
        'type',
        'title',
        'sort_order'
    ];

    public function program()
    {
        return $this->belongsTo(Program::class);
    }

    protected function fileUrl(): Attribute
    {
        return Attribute::make(
            get: fn () => asset('storage/' . $this->file)
        );
    }
}
