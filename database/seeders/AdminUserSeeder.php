<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Spatie\Permission\Models\Role;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Pastikan Role Spatie sudah dibuat
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $editorRole = Role::firstOrCreate(['name' => 'editor']);
        $operatorRole = Role::firstOrCreate(['name' => 'operator']);

        // 2. Buat Admin User
        $admin = User::firstOrCreate(
            ['email' => 'admin@polka.ac.id'],
            [
                'name' => 'Administrator',
                'password' => bcrypt('password'),
                'role' => 'admin',
                'two_factor_enabled' => true, // Set true agar langsung masuk ke 2FA
            ]
        );
        $admin->assignRole($adminRole);

        // 3. Buat Editor User
        $editor = User::firstOrCreate(
            ['email' => 'editor@polka.ac.id'],
            [
                'name' => 'Editor',
                'password' => bcrypt('password'),
                'role' => 'editor',
                'two_factor_enabled' => true,
            ]
        );
        $editor->assignRole($editorRole);

        // 4. Buat Operator User
        $operator = User::firstOrCreate(
            ['email' => 'operator@polka.ac.id'],
            [
                'name' => 'Operator Prodi',
                'password' => bcrypt('password'),
                'role' => 'operator',
                'two_factor_enabled' => false,
            ]
        );
        $operator->assignRole($operatorRole);
    }
}
