<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use ZipArchive;
use Carbon\Carbon;

class BackupController extends Controller
{
    protected $backupPath = 'backups';

    public function index()
    {
        $files = Storage::disk('local')->files($this->backupPath);
        
        $backups = collect($files)->map(function ($file) {
            return [
                'name' => basename($file),
                'size' => round(Storage::disk('local')->size($file) / 1024 / 1024, 2), // MB
                'date' => Carbon::createFromTimestamp(Storage::disk('local')->lastModified($file))->format('d M Y, H:i'),
                'raw_date' => Storage::disk('local')->lastModified($file),
                'type' => str_contains($file, 'db_') ? 'Database' : 'Files'
            ];
        })->sortByDesc('raw_date');

        return view('admin.backup.index', compact('backups'));
    }

    public function createDatabaseBackup()
    {
        set_time_limit(600);
        try {
            $tables = DB::select("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
            $sql = "-- Database Backup\n";
            $sql .= "-- Date: " . date('Y-m-d H:i:s') . "\n\n";

            foreach ($tables as $table) {
                $tableName = $table->table_name;
                
                // Add Truncate to clean table before insert
                $sql .= "TRUNCATE TABLE \"$tableName\" RESTART IDENTITY CASCADE;\n";
                
                // Get Data
                $rows = DB::table($tableName)->get();
                foreach ($rows as $row) {
                    $rowArray = (array)$row;
                    $keys = array_keys($rowArray);
                    $values = array_map(function($value) {
                        if ($value === null) return 'NULL';
                        
                        // Handle Boolean (PostgreSQL strict types)
                        if (is_bool($value)) return $value ? 'true' : 'false';
                        
                        // Handle Numeric (optional, but cleaner without quotes)
                        if (is_numeric($value) && !is_string($value)) return $value;

                        // Handle String with PostgreSQL escaping
                        // If it's an empty string and potentially a boolean/numeric column, 
                        // we'll keep it as '' but the real fix is to ensure data integrity.
                        $escaped = str_replace("'", "''", $value);
                        return "'" . $escaped . "'";
                    }, array_values($rowArray));
                    
                    $sql .= "INSERT INTO \"$tableName\" (\"" . implode('", "', $keys) . "\") VALUES (" . implode(", ", $values) . ");\n";
                }
                $sql .= "\n";
            }

            $filename = 'db_backup_' . date('Ymd_His') . '.sql';
            Storage::disk('local')->put($this->backupPath . '/' . $filename, $sql);

            return redirect()->back()->with('success', 'Backup database berhasil dibuat.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal membuat backup database: ' . $e->getMessage());
        }
    }

    public function createStorageBackup()
    {
        set_time_limit(600);
        try {
            $filename = 'files_backup_' . date('Ymd_His') . '.zip';
            $relativeDir = $this->backupPath;
            
            if (!Storage::disk('local')->exists($relativeDir)) {
                Storage::disk('local')->makeDirectory($relativeDir);
            }

            $zipPath = Storage::disk('local')->path($relativeDir . '/' . $filename);

            $zip = new ZipArchive();
            if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) === TRUE) {
                $filesPath = storage_path('app/public');
                
                if (file_exists($filesPath)) {
                    $files = new \RecursiveIteratorIterator(
                        new \RecursiveDirectoryIterator($filesPath),
                        \RecursiveIteratorIterator::LEAVES_ONLY
                    );

                    foreach ($files as $name => $file) {
                        if (!$file->isDir()) {
                            $filePath = $file->getRealPath();
                            $relativePath = substr($filePath, strlen($filesPath) + 1);
                            $zip->addFile($filePath, $relativePath);
                        }
                    }
                }
                $zip->close();
            }

            return redirect()->back()->with('success', 'Backup file berhasil dibuat.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal membuat backup file: ' . $e->getMessage());
        }
    }

    public function restore($filename)
    {
        set_time_limit(600); // Set time limit to 10 minutes
        try {
            $path = $this->backupPath . '/' . $filename;
            if (!Storage::disk('local')->exists($path)) {
                return redirect()->back()->with('error', 'File backup tidak ditemukan.');
            }

            $fullPath = Storage::disk('local')->path($path);
            $extension = pathinfo($filename, PATHINFO_EXTENSION);

            if ($extension === 'sql') {
                $sql = Storage::disk('local')->get($path);
                
                // Execute SQL directly (more robust than exploding by semicolon)
                DB::unprepared($sql);

                // FIX: Robust PostgreSQL Sequence Sync
                if (DB::connection()->getDriverName() === 'pgsql') {
                    $queries = DB::select("
                        SELECT 'SELECT setval(' || 
                            quote_literal(quote_ident(s.relname)) || 
                            ', COALESCE(MAX(' ||quote_ident(c.attname)|| '), 1) ) FROM ' || 
                            quote_ident(t.relname) AS query
                        FROM pg_class s
                        JOIN pg_depend d ON s.oid = d.objid
                        JOIN pg_class t ON d.refobjid = t.oid
                        JOIN pg_attribute c ON (d.refobjid = c.attrelid AND d.refobjsubid = c.attnum)
                        JOIN pg_namespace n ON n.oid = s.relnamespace
                        WHERE s.relkind = 'S' 
                        AND n.nspname = 'public'
                    ");
                    foreach ($queries as $q) {
                        DB::statement($q->query);
                    }
                }
                
                return redirect()->back()->with('success', 'Database berhasil di-restore dan hitungan ID telah disinkronkan!');

            } elseif ($extension === 'zip') {
                $zip = new ZipArchive();
                if ($zip->open($fullPath) === TRUE) {
                    $extractPath = storage_path('app/public');
                    $zip->extractTo($extractPath);
                    $zip->close();
                    return redirect()->back()->with('success', 'Folder Storage berhasil di-restore dari ' . $filename);
                } else {
                    return redirect()->back()->with('error', 'Gagal membuka file ZIP.');
                }
            }

            return redirect()->back()->with('error', 'Format file tidak didukung untuk restore.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal melakukan restore: ' . $e->getMessage());
        }
    }

    public function download($filename)
    {
        $path = $this->backupPath . '/' . $filename;
        if (Storage::disk('local')->exists($path)) {
            return Storage::disk('local')->download($path);
        }
        return redirect()->back()->with('error', 'File tidak ditemukan.');
    }

    public function destroy($filename)
    {
        $path = $this->backupPath . '/' . $filename;
        if (Storage::disk('local')->exists($path)) {
            Storage::disk('local')->delete($path);
            return redirect()->back()->with('success', 'Backup berhasil dihapus.');
        }
        return redirect()->back()->with('error', 'File tidak ditemukan.');
    }

    public function upload(Request $request)
    {
        $request->validate([
            'backup_file' => 'required|file'
        ]);

        try {
            $file = $request->file('backup_file');
            $extension = $file->getClientOriginalExtension();
            
            if (!in_array($extension, ['sql', 'zip'])) {
                return redirect()->back()->with('error', 'Format file tidak didukung. Gunakan .sql atau .zip');
            }

            $filename = $file->getClientOriginalName();
            
            // Avoid overwriting existing files or ensure proper naming
            if (Storage::disk('local')->exists($this->backupPath . '/' . $filename)) {
                $filename = pathinfo($filename, PATHINFO_FILENAME) . '_' . time() . '.' . $extension;
            }

            $file->storeAs($this->backupPath, $filename, 'local');

            return redirect()->back()->with('success', 'File backup berhasil diunggah.');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal mengunggah file: ' . $e->getMessage());
        }
    }
}
