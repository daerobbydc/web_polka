<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'title' => 'SIAKAD',
                'slug' => 'siakad',
                'description' => 'Sistem Informasi Akademik',
                'icon' => '🎓',
                'href' => '/siakad',
                'color' => 'from-blue-500 to-blue-600',
                'bg_color' => 'from-blue-50 to-blue-100',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'E-Library',
                'slug' => 'e-library',
                'description' => 'Perpustakaan Digital',
                'icon' => '📚',
                'href' => '/e-library',
                'color' => 'from-green-500 to-green-600',
                'bg_color' => 'from-green-50 to-green-100',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'SPMI',
                'slug' => 'spmi',
                'description' => 'Sistem Penjaminan Mutu',
                'icon' => '⭐',
                'href' => '/spmi',
                'color' => 'from-cyan-500 to-cyan-600',
                'bg_color' => 'from-cyan-50 to-cyan-100',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'Kerjasama',
                'slug' => 'kerjasama',
                'description' => 'Mitra & Magang',
                'icon' => '🤝',
                'href' => '#',
                'color' => 'from-orange-500 to-orange-600',
                'bg_color' => 'from-orange-50 to-orange-100',
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(
                ['slug' => $service['slug']],
                $service
            );
        }
    }
}