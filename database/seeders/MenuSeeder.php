<?php

namespace Database\Seeders;

use App\Models\Menu;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $menus = [
            [
                'name' => 'Beranda',
                'url' => '/',
                'parent_id' => null,
                'order' => 1,
            ],
            [
                'name' => 'Tentang',
                'url' => '/profil',
                'parent_id' => null,
                'order' => 2,
            ],
            [
                'name' => 'Program Studi',
                'url' => '/program-studi',
                'parent_id' => null,
                'order' => 3,
            ],
            [
                'name' => 'Akademik',
                'url' => '/akademik',
                'parent_id' => null,
                'order' => 4,
            ],
            [
                'name' => 'Kontak',
                'url' => '/kontak',
                'parent_id' => null,
                'order' => 5,
            ],
        ];

        foreach ($menus as $menu) {
            Menu::updateOrCreate(
                ['name' => $menu['name']],
                $menu
            );
        }
    }
}