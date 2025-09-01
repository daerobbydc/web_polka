<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Partner;

class PartnerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $partners = [
            [
                'name' => 'Universitas Indonesia',
                'logo' => null, // Akan diupload gambar nanti
                'color' => 'from-blue-500 to-blue-600',
                'website' => 'https://ui.ac.id',
                'description' => 'Universitas terkemuka di Indonesia',
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'PT. Telkom Indonesia',
                'logo' => null,
                'color' => 'from-red-500 to-red-600',
                'website' => 'https://telkom.co.id',
                'description' => 'Perusahaan telekomunikasi terbesar di Indonesia',
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Microsoft Indonesia',
                'logo' => null,
                'color' => 'from-green-500 to-green-600',
                'website' => 'https://microsoft.com/id-id',
                'description' => 'Perusahaan teknologi global',
                'is_active' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Google Developers',
                'logo' => null,
                'color' => 'from-yellow-500 to-orange-500',
                'website' => 'https://developers.google.com',
                'description' => 'Platform pengembang dari Google',
                'is_active' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Bank Mandiri',
                'logo' => null,
                'color' => 'from-blue-600 to-indigo-600',
                'website' => 'https://bankmandiri.co.id',
                'description' => 'Bank terbesar di Indonesia',
                'is_active' => true,
                'sort_order' => 5,
            ],
            [
                'name' => 'PT. PLN Indonesia',
                'logo' => null,
                'color' => 'from-yellow-400 to-yellow-500',
                'website' => 'https://pln.co.id',
                'description' => 'Perusahaan listrik negara',
                'is_active' => true,
                'sort_order' => 6,
            ],
        ];

        foreach ($partners as $partner) {
            Partner::create($partner);
        }
    }
}