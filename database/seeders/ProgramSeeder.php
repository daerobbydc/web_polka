<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Program;

class ProgramSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $programs = [
            [
                'name' => 'Teknik Informatika',
                'slug' => 'teknik-informatika',
                'description' => 'Program studi yang mempelajari tentang pengembangan perangkat lunak, jaringan komputer, dan teknologi informasi terkini.',
                'curriculum' => 'Algoritma dan Pemrograman, Basis Data, Jaringan Komputer, Pengembangan Web, Machine Learning, Artificial Intelligence, Cybersecurity',
                'career_prospects' => 'Software Developer, System Analyst, IT Consultant, Network Engineer, Full Stack Developer, DevOps Engineer',
                'degree' => 'S1',
                'duration_years' => 4,
                'image' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Sistem Informasi',
                'slug' => 'sistem-informatika',
                'description' => 'Program studi yang fokus pada integrasi teknologi informasi dengan proses bisnis dan manajemen organisasi.',
                'curriculum' => 'Sistem Informasi Manajemen, Analisis Sistem, E-Business, Data Mining, Enterprise Architecture, Business Intelligence, ERP Systems',
                'career_prospects' => 'Business Analyst, IT Project Manager, System Analyst, Data Analyst, ERP Consultant, Information System Manager',
                'degree' => 'S1',
                'duration_years' => 4,
                'image' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Manajemen Informatika',
                'slug' => 'manajemen-informatika',
                'description' => 'Program studi yang menggabungkan pengetahuan manajemen dengan teknologi informasi untuk mengelola sumber daya digital.',
                'curriculum' => 'Manajemen Proyek IT, E-Commerce, Digital Marketing, IT Governance, Strategic Management, Change Management, IT Service Management',
                'career_prospects' => 'IT Manager, Digital Marketing Manager, IT Consultant, Business Development, Project Manager, IT Governance Officer',
                'degree' => 'S1',
                'duration_years' => 4,
                'image' => null,
                'is_active' => true,
            ],
        ];

        foreach ($programs as $program) {
            Program::updateOrCreate(
                ['slug' => $program['slug']],
                $program
            );
        }
    }
}