<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Lecturer extends Model
{
    protected $fillable = [
        'program_id',
        'nip',
        'name',
        'email',
        'phone',
        'address',
        'birth_date',
        'gender',
        'position',
        'department',
        'education',
        'bio',
        'photo',
        'is_active',
    ];

    public function program()
    {
        return $this->belongsTo(Program::class);
    }

    protected $casts = [
        'birth_date' => 'date',
        'is_active' => 'boolean',
    ];

    // Accessor untuk format gender
    protected function gender(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => match($value) {
                'L' => 'Laki-laki',
                'P' => 'Perempuan',
                default => $value
            }
        );
    }

    // Accessor untuk photo URL
    protected function photoUrl(): Attribute
    {
        return Attribute::make(
            get: fn () => $this->photo ? asset('storage/' . $this->photo) : asset('images/default-avatar.png')
        );
    }

    // Scope untuk dosen aktif
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    // Scope untuk search
    public function scopeSearch($query, $search)
    {
        return $query->where('name', 'like', '%' . $search . '%')
                    ->orWhere('nip', 'like', '%' . $search . '%')
                    ->orWhere('email', 'like', '%' . $search . '%');
    }
}