<?php

require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use Illuminate\Support\Facades\DB;

$tables = DB::select("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE'");

echo "Memulai perbaikan timezone (menambah 7 jam ke data yang tersisa)...\n";

foreach ($tables as $table) {
    $tableName = $table->table_name;
    if ($tableName == 'migrations') continue;

    // Ambil detail kolom (nama dan tipe data)
    $columns = DB::select("
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = ? 
        AND table_schema = 'public' 
        AND (data_type LIKE 'timestamp%' OR (column_name LIKE '%_at' AND data_type IN ('integer', 'bigint')))
        AND column_name NOT IN ('alamat', 'seat') -- Kecualikan kolom teks yang berakhiran 'at'
    ", [$tableName]);

    if (empty($columns)) continue;

    $updateParts = [];
    foreach ($columns as $column) {
        $col = $column->column_name;
        $type = $column->data_type;

        if (str_contains($type, 'timestamp')) {
            $updateParts[] = "\"$col\" = \"$col\" + INTERVAL '7 hours'";
        } elseif (in_array($type, ['integer', 'bigint'])) {
            // Untuk UNIX timestamp (integer), tambah 7 jam dalam detik (7 * 3600 = 25200)
            $updateParts[] = "\"$col\" = \"$col\" + 25200";
        }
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

echo "\nSelesai! Perbaikan tambahan telah diterapkan.\n";

