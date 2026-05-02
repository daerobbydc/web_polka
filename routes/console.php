<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Jalankan Queue Worker setiap menit (Penting untuk Shared Hosting)
Schedule::command('queue:work --stop-when-empty')->everyMinute()->withoutOverlapping();

// Bersihkan file log yang sudah lama setiap hari
Schedule::command('logs:clean')->daily();

// Jalankan backup otomatis setiap hari jam 1 pagi (Opsional)
Schedule::command('backup:run')->dailyAt('01:00');
