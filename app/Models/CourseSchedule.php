<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CourseSchedule extends Model
{
    protected $fillable = [
        'course_name',
        'course_code',
        'lecturer_name',
        'day_of_week',
        'start_time',
        'end_time',
        'room',
        'class_type',
        'academic_year',
        'semester',
        'program_id',
        'is_active',
    ];

    protected $casts = [
        'start_time' => 'datetime:H:i',
        'end_time' => 'datetime:H:i',
        'is_active' => 'boolean',
    ];

    // Relasi dengan Program
    public function program()
    {
        return $this->belongsTo(Program::class);
    }

    // Scope untuk filter berdasarkan hari
    public function scopeByDay($query, $day)
    {
        return $query->where('day_of_week', $day);
    }

    // Scope untuk filter berdasarkan program
    public function scopeByProgram($query, $programId)
    {
        return $query->where('program_id', $programId);
    }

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

    // Scope untuk jadwal aktif
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    // Scope untuk urutan berdasarkan hari dan waktu
    public function scopeOrdered($query)
    {
        return $query->orderByRaw("CASE day_of_week WHEN 'Senin' THEN 1 WHEN 'Selasa' THEN 2 WHEN 'Rabu' THEN 3 WHEN 'Kamis' THEN 4 WHEN 'Jumat' THEN 5 WHEN 'Sabtu' THEN 6 WHEN 'Minggu' THEN 7 END")
                    ->orderBy('start_time', 'asc');
    }
}