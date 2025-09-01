<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'nama_kampus',
        'visi',
        'misi',
        'sejarah',
        'alamat',
        'telepon',
        'email',
        'website',
        'is_active'
    ];

    protected $casts = [
        'misi' => 'array',
        'is_active' => 'boolean'
    ];
}
