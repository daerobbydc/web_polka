<?php

namespace Database\Seeders;

use App\Models\AlumniTestimonial;
use Illuminate\Database\Seeder;

class AlumniTestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $testimonials = [
            [
                'name' => 'Ahmad Rahman',
                'program' => 'Teknik Informatika',
                'graduation_year' => 2020,
                'message' => 'Kuliah di POLKA AC.ID memberikan saya fondasi yang kuat dalam dunia IT. Pengalaman praktis dan dosen yang kompeten membuat saya siap menghadapi dunia kerja.',
                'photo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Siti Nurhaliza',
                'program' => 'Manajemen Bisnis',
                'graduation_year' => 2019,
                'message' => 'Program studi di POLKA AC.ID sangat komprehensif. Saya belajar tidak hanya teori, tapi juga keterampilan soft skills yang sangat berguna dalam karir saya.',
                'photo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Budi Santoso',
                'program' => 'Akuntansi',
                'graduation_year' => 2021,
                'message' => 'Fasilitas dan kurikulum di POLKA AC.ID mendukung perkembangan mahasiswa dengan baik. Saya sangat merekomendasikan universitas ini.',
                'photo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Dewi Kusuma',
                'program' => 'Teknik Informatika',
                'graduation_year' => 2020,
                'message' => 'Berkat dukungan dosen dan program magang di POLKA AC.ID, saya bisa bekerja di perusahaan teknologi terkemuka. Terima kasih POLKA AC.ID!',
                'photo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Rudi Hartono',
                'program' => 'Manajemen Bisnis',
                'graduation_year' => 2018,
                'message' => 'Jaringan alumni POLKA AC.ID sangat kuat. Banyak kesempatan bisnis dan kerjasama yang saya dapatkan melalui komunitas alumni.',
                'photo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Maya Sari',
                'program' => 'Akuntansi',
                'graduation_year' => 2019,
                'message' => 'Lulusan POLKA AC.ID sangat dibutuhkan di dunia kerja. Saya mendapatkan pekerjaan sebelum wisuda berkat job fair kampus.',
                'photo' => null,
                'is_active' => true,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            AlumniTestimonial::firstOrCreate(
                [
                    'name' => $testimonial['name'],
                    'program' => $testimonial['program'],
                    'graduation_year' => $testimonial['graduation_year'],
                ],
                $testimonial
            );
        }
    }
}