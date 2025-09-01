<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ContactInfo;

class ContactInfoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $contactInfos = [
            [
                'type' => 'address',
                'label' => 'Alamat Kampus',
                'value' => "Jl. Teknologi Informasi No. 123\nKelurahan Digital, Kecamatan Inovasi\nKota Jakarta Selatan, DKI Jakarta 12345",
                'icon' => '📍',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'type' => 'phone',
                'label' => 'Telepon',
                'value' => "(021) 1234-5678\n(021) 1234-5679 (Fax)",
                'icon' => '📞',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'type' => 'email',
                'label' => 'Email',
                'value' => "info@polka.ac.id\nadmission@polka.ac.id",
                'icon' => '✉️',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'type' => 'hours',
                'label' => 'Jam Operasional',
                'value' => "Senin - Jumat: 08:00 - 16:00 WIB\nSabtu: 08:00 - 12:00 WIB\nMinggu: Tutup",
                'icon' => '🕒',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'type' => 'social',
                'label' => 'Facebook',
                'value' => 'https://facebook.com/polka.ac.id',
                'icon' => '📘',
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'type' => 'social',
                'label' => 'Twitter',
                'value' => 'https://twitter.com/polka_ac_id',
                'icon' => '🐦',
                'sort_order' => 6,
                'is_active' => true,
            ],
            [
                'type' => 'social',
                'label' => 'Instagram',
                'value' => 'https://instagram.com/polka.ac.id',
                'icon' => '📷',
                'sort_order' => 7,
                'is_active' => true,
            ],
        ];

        foreach ($contactInfos as $info) {
            ContactInfo::create($info);
        }
    }
}