<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProgramAccreditation extends Model
{
    protected $fillable = [
        'program_id',
        'grade',
        'sk_number',
        'agency',
        'valid_from',
        'valid_until',
        'certificate_file',
        'is_active',
        'notes',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'valid_from' => 'date:Y-m-d',
        'valid_until' => 'date:Y-m-d',
    ];

    public function program()
    {
        return $this->belongsTo(Program::class);
    }
}
