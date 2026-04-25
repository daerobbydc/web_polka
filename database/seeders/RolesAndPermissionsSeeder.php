<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create permissions
        $permissions = [
            // User Management
            'manage users',
            'view users',
            'create users',
            'edit users',
            'delete users',

            // Content Management
            'manage news',
            'manage announcements',
            'manage programs',
            'manage pages',
            'manage media',

            // System Management
            'manage settings',
            'manage menus',
            'view audit logs',

            // Academic Management
            'manage academic calendar',
            'manage lecturers',
            'manage facilities',

            // Support
            'manage tickets',
            'view reports',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }

        // Create roles and assign permissions
        
        // Admin: All permissions
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $adminRole->syncPermissions(Permission::all());

        // Editor: Content & Academic related permissions
        $editorRole = Role::firstOrCreate(['name' => 'editor']);
        $editorRole->syncPermissions([
            'manage news',
            'manage announcements',
            'manage programs',
            'manage pages',
            'manage media',
            'manage academic calendar',
            'manage lecturers',
            'manage facilities',
            'view reports',
        ]);

        // Remove old roles if they exist
        Role::whereIn('name', ['operator', 'lecturer', 'student'])->delete();

        // Assign roles to existing users based on their 'role' column
        $users = User::all();
        foreach ($users as $user) {
            // Reassign old roles to editor if they were operator/lecturer
            if (in_array($user->role, ['operator', 'lecturer', 'student'])) {
                $user->role = 'editor';
                $user->save();
            }

            if ($user->role) {
                if (Role::where('name', $user->role)->exists()) {
                    $user->syncRoles([$user->role]);
                }
            }
        }
        
        $this->command->info('Roles and permissions updated successfully. Only Admin and Editor remain.');
    }
}
