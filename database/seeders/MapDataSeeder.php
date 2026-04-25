<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Facility;
use Illuminate\Support\Str;

class MapDataSeeder extends Seeder
{
    public function run(): void
    {
        $facilities = [
            [
                'title' => 'Gedung Rektorat',
                'latitude' => -5.9934,
                'longitude' => 106.0245,
                'location_name' => 'Pusat Kampus',
                'icon' => 'fas fa-university',
                'color' => '#1e40af',
                'bg_color' => '#dbeafe',
            ],
            [
                'title' => 'Perpustakaan Pusat',
                'latitude' => -5.9938,
                'longitude' => 106.0240,
                'location_name' => 'Sayap Barat',
                'icon' => 'fas fa-book',
                'color' => '#7c3aed',
                'bg_color' => '#f5f3ff',
            ],
            [
                'title' => 'Laboratorium Komputer',
                'latitude' => -5.9930,
                'longitude' => 106.0250,
                'location_name' => 'Gedung Teknik Lt. 2',
                'icon' => 'fas fa-laptop-code',
                'color' => '#0891b2',
                'bg_color' => '#ecfeff',
            ],
            [
                'title' => 'Masjid Kampus',
                'latitude' => -5.9945,
                'longitude' => 106.0242,
                'location_name' => 'Area Selatan',
                'icon' => 'fas fa-mosque',
                'color' => '#059669',
                'bg_color' => '#ecfdf5',
            ],
            [
                'title' => 'Kantin Pusat',
                'latitude' => -5.9932,
                'longitude' => 106.0238,
                'location_name' => 'Area Pujasera',
                'icon' => 'fas fa-utensils',
                'color' => '#ea580c',
                'bg_color' => '#fff7ed',
            ],
        ];

        foreach ($facilities as $data) {
            $facility = Facility::where('title', $data['title'])->first();
            
            if ($facility) {
                $facility->update($data);
            } else {
                Facility::create(array_merge($data, [
                    'slug' => Str::slug($data['title']),
                    'description' => 'Fasilitas ' . $data['title'] . ' Politeknik Krakatau yang modern dan lengkap.',
                    'is_active' => true,
                    'sort_order' => 1
                ]));
            }
        }
    }
}
