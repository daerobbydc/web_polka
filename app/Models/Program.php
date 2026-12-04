<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Program extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'curriculum',
        'career_prospects',
        'degree',
        'accreditation_grade',
        'accreditation_sk',
        'brochure_url',
        'kaprodi_name',
        'kaprodi_photo',
        'duration_years',
        'image',
        'is_active',
        'user_id',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'duration_years' => 'integer',
    ];

    /**
     * Get the user that owns the program.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the lecturers for the program.
     */
    public function lecturers()
    {
        return $this->hasMany(Lecturer::class);
    }

    /**
     * Get the galleries for the program.
     */
    public function galleries()
    {
        return $this->hasMany(ProgramGallery::class)->orderBy('sort_order');
    }

    /**
     * Get the accreditation history for the program.
     */
    public function accreditations()
    {
        return $this->hasMany(ProgramAccreditation::class)
            ->orderByDesc('is_active')
            ->orderByDesc('valid_until')
            ->orderByDesc('id');
    }
}
