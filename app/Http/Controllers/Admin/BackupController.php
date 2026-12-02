<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use ZipArchive;
use Carbon\Carbon;
use Inertia\Inertia;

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

        return Inertia::render('Admin/Backup/Index', [
            'backups' => array_values($backups->toArray()),
        ]);
    }

    public function createDatabaseBackup()
    {
        set_time_limit(600);
        ini_set('memory_limit', '512M');

        try {
            $driver = DB::connection()->getDriverName();
            $sql = "-- Database Backup (" . strtoupper($driver) . ")\n";
            $sql .= "-- Date: " . date('Y-m-d H:i:s') . "\n\n";

            // Get all tables using Schema facade (Driver agnostic)
            $tables = Schema::getTables();

            // SMART TABLE SORTING (Priority-based)
            // This ensures master tables are populated before relationship/pivot tables
            usort($tables, function($a, $b) {
                $nameA = is_array($a) ? ($a['name'] ?? $a['table_name']) : ($a->name ?? $a->table_name);
                $nameB = is_array($b) ? ($b['name'] ?? $b['table_name']) : ($b->name ?? $b->table_name);
                
                // Define priorities (Lower number = Earlier processing)
                $priorities = [
                    'permissions' => 10,
                    'roles' => 20,
                    'users' => 30,
                    'pages' => 40,
                    'programs' => 50,
                    'facilities' => 60,
                    'services' => 70,
                    'news' => 80,
                ];
                
                $weightA = $priorities[$nameA] ?? 500;
                $weightB = $priorities[$nameB] ?? 500;
                
                // Defer Pivot and Relationship tables to the end
                $pivotPatterns = ['_has_', 'model_', 'role_', 'menus'];
                foreach ($pivotPatterns as $pattern) {
                    // Skip the main 'roles' table itself from being deferred
                    if ($nameA !== 'roles' && str_contains($nameA, $pattern)) $weightA += 1000;
                    if ($nameB !== 'roles' && str_contains($nameB, $pattern)) $weightB += 1000;
                }
                
                if ($weightA !== $weightB) return $weightA - $weightB;
                return strcmp($nameA, $nameB); // Alphabetical if same weight
            });

            foreach ($tables as $table) {
                // Normalize table name from different schema manager formats
                $tableName = is_array($table) ? ($table['name'] ?? $table['table_name']) : ($table->name ?? $table->table_name);
                
                // Skip internal PostgreSQL tables
                if ($driver === 'pgsql' && (str_contains($tableName, 'pg_') || str_contains($tableName, 'sql_'))) continue;

                // Add Truncate to clean table before insert
                if ($driver === 'pgsql') {
                    $sql .= "TRUNCATE TABLE \"$tableName\" RESTART IDENTITY CASCADE;\n";
                } else {
                    $sql .= "SET FOREIGN_KEY_CHECKS = 0; TRUNCATE TABLE `$tableName`; SET FOREIGN_KEY_CHECKS = 1;\n";
                }
                
                // Use chunking to process large datasets without exhausting memory
                // Find a column to order by (id is preferred)
                $orderBy = Schema::hasColumn($tableName, 'id') ? 'id' : null;
                
                // Fallback to first column if no 'id' exists
                if (!$orderBy) {
                    $columns = Schema::getColumnListing($tableName);
                    $orderBy = !empty($columns) ? $columns[0] : null;
                }
                
                $query = DB::table($tableName);
                if ($orderBy) {
                    $query->orderBy($orderBy);
                }

                $query->chunk(100, function($rows) use (&$sql, $tableName, $driver) {
                    foreach ($rows as $row) {
                        $rowArray = (array)$row;
                        $keys = array_keys($rowArray);
                        $values = array_map(function($value) use ($driver) {
                            if ($value === null) return 'NULL';
                            if (is_bool($value)) return $value ? 'true' : 'false';
                            if (is_numeric($value) && !is_string($value)) return $value;

                            if ($driver === 'pgsql') {
                                return "'" . str_replace("'", "''", $value) . "'";
                            } else {
                                return "'" . addslashes($value) . "'";
                            }
                        }, array_values($rowArray));
                        
                        $quote = ($driver === 'pgsql') ? '"' : '`';
                        $sql .= "INSERT INTO $quote$tableName$quote ($quote" . implode("$quote, $quote", $keys) . "$quote) VALUES (" . implode(", ", $values) . ");\n";
                    }
                });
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
                            // Normalize slashes for Linux compatibility
                            $relativePath = str_replace('\\', '/', $relativePath);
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
                
                // Handle SQL execution without superuser privileges
                if (DB::connection()->getDriverName() === 'pgsql') {
                    // On shared hosting, we cannot disable FK checks easily.
                    // We rely on the order of tables (Parents first).
                    DB::unprepared($sql);
                } else {
                    // For MySQL
                    DB::unprepared("SET FOREIGN_KEY_CHECKS = 0;");
                    DB::unprepared($sql);
                    DB::unprepared("SET FOREIGN_KEY_CHECKS = 1;");
                }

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
                    
                    // Manually extract each file to handle cross-platform slashes
                    for ($i = 0; $i < $zip->numFiles; $i++) {
                        $filenameInZip = $zip->getNameIndex($i);
                        
                        // Normalize slashes: change \ to /
                        $normalizedPath = str_replace('\\', '/', $filenameInZip);
                        
                        // If it's a directory entry (ends with /), create it
                        if (str_ends_with($normalizedPath, '/')) {
                            if (!file_exists($extractPath . '/' . $normalizedPath)) {
                                mkdir($extractPath . '/' . $normalizedPath, 0755, true);
                            }
                            continue;
                        }

                        // For files, ensure the parent directory exists
                        $dirName = dirname($normalizedPath);
                        if ($dirName !== '.' && !file_exists($extractPath . '/' . $dirName)) {
                            mkdir($extractPath . '/' . $dirName, 0755, true);
                        }

                        // Extract the file content
                        copy("zip://{$fullPath}#{$filenameInZip}", $extractPath . '/' . $normalizedPath);
                    }
                    
                    $zip->close();
                    return redirect()->back()->with('success', 'Folder Storage berhasil di-restore dengan normalisasi path.');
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
        set_time_limit(300); // Give it 5 minutes to upload large files
        
        $request->validate([
            'backup_file' => 'required|file|max:102400' // Limit validation to 100MB as a safety measure
        ]);

        try {
            $file = $request->file('backup_file');
            $extension = $file->getClientOriginalExtension();
            
            if (!in_array($extension, ['sql', 'zip'])) {
                return redirect()->back()->with('error', 'Format file tidak didukung. Gunakan .sql atau .zip');
            }

            // Ensure directory exists
            if (!Storage::disk('local')->exists($this->backupPath)) {
                Storage::disk('local')->makeDirectory($this->backupPath);
            }

            $filename = $file->getClientOriginalName();
            
            // Avoid overwriting existing files
            if (Storage::disk('local')->exists($this->backupPath . '/' . $filename)) {
                $filename = pathinfo($filename, PATHINFO_FILENAME) . '_' . time() . '.' . $extension;
            }

            $file->storeAs($this->backupPath, $filename, 'local');

            return redirect()->back()->with('success', 'File backup berhasil diunggah: ' . $filename);
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Gagal mengunggah file: ' . $e->getMessage());
        }
    }
}
