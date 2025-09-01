<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\User::firstOrCreate(
            ['email' => 'admin@polka.ac.id'],
            [
                'name' => 'Administrator',
                'password' => bcrypt('password'),
                'role' => 'admin',
            ]
        );

        \App\Models\User::firstOrCreate(
            ['email' => 'editor@polka.ac.id'],
            [
                'name' => 'Editor',
                'password' => bcrypt('password'),
                'role' => 'editor',
            ]
        );

        \App\Models\User::firstOrCreate(
            ['email' => 'operator@polka.ac.id'],
            [
                'name' => 'Operator Prodi',
                'password' => bcrypt('password'),
                'role' => 'operator',
            ]
        );
    }
}
