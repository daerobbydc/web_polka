<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AcademicCalendar extends Model
{
    protected $fillable = [
        'title',
        'description',
        'event_type',
        'start_date',
        'end_date',
        'academic_year',
        'semester',
        'is_active',
        'priority',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'is_active' => 'boolean',
    ];

    // Scope untuk filter berdasarkan tahun akademik
    public function scopeByAcademicYear($query, $year)
    {
        return $query->where('academic_year', $year);
    }

    // Scope untuk filter berdasarkan semester
    public function scopeBySemester($query, $semester)
    {
        return $query->where('semester', $semester);
    }

    // Scope untuk event aktif
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    // Scope untuk urutan berdasarkan prioritas dan tanggal
    public function scopeOrdered($query)
    {
        return $query->orderBy('priority', 'desc')
                    ->orderBy('start_date', 'asc');
    }
}