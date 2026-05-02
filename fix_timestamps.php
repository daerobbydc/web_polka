<?php

require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use Illuminate\Support\Facades\DB;

$tables = DB::select("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE'");

echo "Memulai perbaikan timezone (menambah 7 jam ke semua data lama)...\n";

foreach ($tables as $table) {
    $tableName = $table->table_name;
    
    // Lewati tabel migrasi
    if ($tableName == 'migrations') continue;

    // Cari kolom bertipe timestamp
    $columns = DB::select("
        SELECT column_name 
        FROM information_schema.columns 
        WHERE table_name = ? 
        AND table_schema = 'public' 
        AND (data_type LIKE 'timestamp%' OR column_name LIKE '%_at')
    ", [$tableName]);

    if (empty($columns)) continue;

    $updateParts = [];
    foreach ($columns as $column) {
        $col = $column->column_name;
        $updateParts[] = "\"$col\" = \"$col\" + INTERVAL '7 hours'";
    }

    if (!empty($updateParts)) {
        $sql = "UPDATE \"$tableName\" SET " . implode(', ', $updateParts);
        try {
            $affected = DB::update($sql);
            echo "[SUCCESS] Tabel $tableName: $affected baris diperbarui.\n";
        } catch (\Exception $e) {
            echo "[ERROR] Tabel $tableName: " . $e->getMessage() . "\n";
        }
    }
}

echo "\nSelesai! Semua waktu telah ditambah 7 jam.\n";
