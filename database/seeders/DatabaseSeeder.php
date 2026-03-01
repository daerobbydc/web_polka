<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            SettingSeeder::class,
            PageSeeder::class,
            MenuSeeder::class,
            ProgramSeeder::class,
            ProfileSeeder::class,
            PartnerSeeder::class,
            ServiceSeeder::class,
            FacilitySeeder::class,
            ContactInfoSeeder::class,
            AcademicCalendarSeeder::class,
            CourseScheduleSeeder::class,
            ScholarshipSeeder::class,
            AlumniTestimonialSeeder::class,
            NewsSeeder::class,
        ]);
    }
}
