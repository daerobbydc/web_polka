<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Facility;

class FacilitySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $facilities = [
            [
                'title' => 'Lab Komputer',
                'slug' => 'lab-komputer',
                'description' => 'Laboratorium komputer dengan spesifikasi tinggi untuk praktikum',
                'icon' => '💻',
                'features' => [
                    'PC Gaming Spec',
                    'Software Developer',
                    'Internet Dedicated',
                    '24/7 Akses'
                ],
                'color' => 'from-blue-500 to-blue-600',
                'bg_color' => 'from-blue-50 to-blue-100',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Perpustakaan Digital',
                'slug' => 'perpustakaan-digital',
                'description' => 'Akses ke ribuan jurnal dan buku elektronik terkini',
                'icon' => '📚',
                'features' => [
                    'E-Book',
                    'Jurnal Online',
                    'Ruang Baca',
                    '24/7 Akses'
                ],
                'color' => 'from-green-500 to-green-600',
                'bg_color' => 'from-green-50 to-green-100',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Ruang Inovasi',
                'slug' => 'ruang-inovasi',
                'description' => 'Ruang khusus untuk pengembangan proyek dan startup',
                'icon' => '🎯',
                'features' => [
                    'Ruang Diskusi',
                    'Whiteboard',
                    'Proyektor',
                    'WiFi Cepat'
                ],
                'color' => 'from-purple-500 to-purple-600',
                'bg_color' => 'from-purple-50 to-purple-100',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'Kemitraan Industri',
                'slug' => 'kemitraan-industri',
                'description' => 'Kolaborasi dengan perusahaan teknologi terkemuka',
                'icon' => '🤝',
                'features' => [
                    'Magang',
                    'Kerjasama',
                    'Sertifikasi',
                    'Networking'
                ],
                'color' => 'from-yellow-500 to-orange-500',
                'bg_color' => 'from-yellow-50 to-orange-100',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'title' => 'Gedung Kuliah Modern',
                'slug' => 'gedung-kuliah-modern',
                'description' => 'Ruang kuliah ber-AC dengan fasilitas multimedia dan internet cepat',
                'icon' => '🏫',
                'features' => [
                    'Ruang AC',
                    'WiFi Cepat',
                    'Multimedia',
                    'Kapasitas 50-100 orang'
                ],
                'color' => 'from-blue-500 to-blue-600',
                'bg_color' => 'from-blue-50 to-blue-100',
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'title' => 'Fasilitas Olahraga',
                'slug' => 'fasilitas-olahraga',
                'description' => 'Lapangan olahraga lengkap untuk menjaga kebugaran mahasiswa',
                'icon' => '⚽',
                'features' => [
                    'Lapangan Basket',
                    'Lapangan Futsal',
                    'Gym Center',
                    'Kolam Renang'
                ],
                'color' => 'from-orange-500 to-orange-600',
                'bg_color' => 'from-orange-50 to-orange-100',
                'sort_order' => 6,
                'is_active' => true,
            ],
        ];

        foreach ($facilities as $facility) {
            Facility::updateOrCreate(
                ['slug' => $facility['slug']],
                $facility
            );
        }
    }
}