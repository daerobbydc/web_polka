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
}
