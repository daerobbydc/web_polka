<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AcademicCalendar;

class AcademicCalendarSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $events = [
            [
                'title' => 'Pendaftaran Mahasiswa Baru',
                'description' => 'Pendaftaran mahasiswa baru untuk tahun akademik 2025/2026',
                'event_type' => 'registration',
                'start_date' => '2025-06-01',
                'end_date' => '2025-07-31',
                'academic_year' => '2025/2026',
                'semester' => 'ganjil',
                'is_active' => true,
                'priority' => 1,
            ],
            [
                'title' => 'Perkuliahan Semester Ganjil',
                'description' => 'Perkuliahan semester ganjil tahun akademik 2025/2026',
                'event_type' => 'lecture',
                'start_date' => '2025-08-15',
                'end_date' => '2025-12-20',
                'academic_year' => '2025/2026',
                'semester' => 'ganjil',
                'is_active' => true,
                'priority' => 2,
            ],
            [
                'title' => 'Ujian Tengah Semester Ganjil',
                'description' => 'Ujian tengah semester ganjil tahun akademik 2025/2026',
                'event_type' => 'mid_exam',
                'start_date' => '2025-10-20',
                'end_date' => '2025-10-31',
                'academic_year' => '2025/2026',
                'semester' => 'ganjil',
                'is_active' => true,
                'priority' => 3,
            ],
            [
                'title' => 'Ujian Akhir Semester Ganjil',
                'description' => 'Ujian akhir semester ganjil tahun akademik 2025/2026',
                'event_type' => 'final_exam',
                'start_date' => '2025-12-15',
                'end_date' => '2025-12-31',
                'academic_year' => '2025/2026',
                'semester' => 'ganjil',
                'is_active' => true,
                'priority' => 4,
            ],
            [
                'title' => 'Libur Semester Ganjil-Genap',
                'description' => 'Libur antara semester ganjil dan genap',
                'event_type' => 'holiday',
                'start_date' => '2026-01-01',
                'end_date' => '2026-01-31',
                'academic_year' => '2025/2026',
                'semester' => 'genap',
                'is_active' => true,
                'priority' => 5,
            ],
            [
                'title' => 'Perkuliahan Semester Genap',
                'description' => 'Perkuliahan semester genap tahun akademik 2025/2026',
                'event_type' => 'lecture',
                'start_date' => '2026-02-01',
                'end_date' => '2026-05-30',
                'academic_year' => '2025/2026',
                'semester' => 'genap',
                'is_active' => true,
                'priority' => 6,
            ],
            [
                'title' => 'Ujian Tengah Semester Genap',
                'description' => 'Ujian tengah semester genap tahun akademik 2025/2026',
                'event_type' => 'mid_exam',
                'start_date' => '2026-04-15',
                'end_date' => '2026-04-30',
                'academic_year' => '2025/2026',
                'semester' => 'genap',
                'is_active' => true,
                'priority' => 7,
            ],
            [
                'title' => 'Ujian Akhir Semester Genap',
                'description' => 'Ujian akhir semester genap tahun akademik 2025/2026',
                'event_type' => 'final_exam',
                'start_date' => '2026-05-26',
                'end_date' => '2026-06-15',
                'academic_year' => '2025/2026',
                'semester' => 'genap',
                'is_active' => true,
                'priority' => 8,
            ],
            [
                'title' => 'Wisuda',
                'description' => 'Wisuda mahasiswa tahun akademik 2025/2026',
                'event_type' => 'graduation',
                'start_date' => '2026-07-01',
                'end_date' => '2026-07-05',
                'academic_year' => '2025/2026',
                'semester' => 'genap',
                'is_active' => true,
                'priority' => 9,
            ],
        ];

        foreach ($events as $event) {
            AcademicCalendar::create($event);
        }
    }
}