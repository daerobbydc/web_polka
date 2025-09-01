<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AlumniTestimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'program',
        'graduation_year',
        'message',
        'photo',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'graduation_year' => 'integer',
    ];
}