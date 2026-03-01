<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\CourseSchedule;

class CourseScheduleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get program IDs for reference
        $informaticsProgram = \App\Models\Program::where('slug', 'teknik-informatika')->first();
        $systemProgram = \App\Models\Program::where('slug', 'sistem-informatika')->first();
        $managementProgram = \App\Models\Program::where('slug', 'manajemen-informatika')->first();

        $schedules = [
            [
                'course_name' => 'Algoritma dan Pemrograman',
                'course_code' => 'IF101',
                'lecturer_name' => 'Dr. Ahmad Surya',
                'day_of_week' => 'Senin',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'room' => 'Lab Komputer 1',
                'class_type' => 'practice',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Basis Data',
                'course_code' => 'IF102',
                'lecturer_name' => 'Dr. Siti Nurhaliza',
                'day_of_week' => 'Selasa',
                'start_time' => '10:00',
                'end_time' => '12:00',
                'room' => 'Ruang 201',
                'class_type' => 'theory',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Jaringan Komputer',
                'course_code' => 'IF103',
                'lecturer_name' => 'Ir. Budi Santoso',
                'day_of_week' => 'Rabu',
                'start_time' => '13:00',
                'end_time' => '15:00',
                'room' => 'Lab Jaringan',
                'class_type' => 'lab',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Sistem Operasi',
                'course_code' => 'IF104',
                'lecturer_name' => 'Dr. Maya Sari',
                'day_of_week' => 'Kamis',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'room' => 'Ruang 203',
                'class_type' => 'theory',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Pemrograman Web',
                'course_code' => 'IF105',
                'lecturer_name' => 'Dr. Rudi Hartono',
                'day_of_week' => 'Jumat',
                'start_time' => '10:00',
                'end_time' => '12:00',
                'room' => 'Lab Komputer 2',
                'class_type' => 'practice',
                'academic_year' => '2025/2026',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Matematika Diskrit',
                'course_code' => 'IF106',
                'lecturer_name' => 'Dr. Nina Wijaya',
                'day_of_week' => 'Senin',
                'start_time' => '13:00',
                'end_time' => '15:00',
                'room' => 'Ruang 205',
                'class_type' => 'theory',
                'academic_year' => '2025/2026',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Struktur Data',
                'course_code' => 'IF107',
                'lecturer_name' => 'Dr. Ahmad Surya',
                'day_of_week' => 'Selasa',
                'start_time' => '13:00',
                'end_time' => '15:00',
                'room' => 'Lab Komputer 1',
                'class_type' => 'practice',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Kecerdasan Buatan',
                'course_code' => 'IF108',
                'lecturer_name' => 'Dr. Lestari Dewi',
                'day_of_week' => 'Rabu',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'room' => 'Ruang 207',
                'class_type' => 'theory',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $informaticsProgram ? $informaticsProgram->id : null,
                'is_active' => true,
            ],
            // Sistem Informasi courses
            [
                'course_name' => 'Sistem Informasi Manajemen',
                'course_code' => 'SI201',
                'lecturer_name' => 'Dr. Ratna Sari',
                'day_of_week' => 'Senin',
                'start_time' => '10:00',
                'end_time' => '12:00',
                'room' => 'Ruang 301',
                'class_type' => 'theory',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $systemProgram ? $systemProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'Analisis Sistem',
                'course_code' => 'SI202',
                'lecturer_name' => 'Dr. Hendra Gunawan',
                'day_of_week' => 'Rabu',
                'start_time' => '10:00',
                'end_time' => '12:00',
                'room' => 'Ruang 302',
                'class_type' => 'practice',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $systemProgram ? $systemProgram->id : null,
                'is_active' => true,
            ],
            // Manajemen Informatika courses
            [
                'course_name' => 'Manajemen Proyek IT',
                'course_code' => 'MI301',
                'lecturer_name' => 'Dr. Sari Indah',
                'day_of_week' => 'Selasa',
                'start_time' => '08:00',
                'end_time' => '10:00',
                'room' => 'Ruang 401',
                'class_type' => 'theory',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $managementProgram ? $managementProgram->id : null,
                'is_active' => true,
            ],
            [
                'course_name' => 'E-Commerce',
                'course_code' => 'MI302',
                'lecturer_name' => 'Dr. Bambang Setiawan',
                'day_of_week' => 'Kamis',
                'start_time' => '13:00',
                'end_time' => '15:00',
                'room' => 'Ruang 402',
                'class_type' => 'practice',
                'academic_year' => '2024/2025',
                'semester' => 'ganjil',
                'program_id' => $managementProgram ? $managementProgram->id : null,
                'is_active' => true,
            ],
        ];

        foreach ($schedules as $schedule) {
            CourseSchedule::updateOrCreate(
                [
                    'course_code' => $schedule['course_code'],
                    'academic_year' => $schedule['academic_year'],
                    'semester' => $schedule['semester'],
                ],
                $schedule
            );
        }
    }
}