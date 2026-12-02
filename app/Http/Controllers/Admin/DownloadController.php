<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Download;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;

class DownloadController extends Controller
{
    public function index()
    {
        $downloads = Download::orderBy('category')
            ->orderBy('title')
            ->paginate(15);
            
        return Inertia::render('Admin/Downloads/Index', [
            'downloads' => $downloads
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Downloads/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'description' => 'nullable|string',
            'file' => 'required|file|max:10240', // Max 10MB
            'is_active' => 'boolean',
        ]);

        $file = $request->file('file');
        $fileName = time() . '_' . $file->getClientOriginalName();
        $filePath = $file->storeAs('downloads', $fileName, 'public');

        Download::create([
            'title' => $request->title,
            'category' => $request->category,
            'description' => $request->description,
            'file_path' => $filePath,
            'file_type' => $file->getClientOriginalExtension(),
            'file_size' => $this->formatBytes($file->getSize()),
            'is_active' => $request->has('is_active'),
        ]);

        Cache::forget('homepage_data');

        return redirect()->route('admin.downloads.index')->with('success', 'File berhasil ditambahkan');
    }

    public function edit(Download $download)
    {
        return Inertia::render('Admin/Downloads/Edit', [
            'download' => $download
        ]);
    }

    public function update(Request $request, Download $download)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'description' => 'nullable|string',
            'file' => 'nullable|file|max:10240',
            'is_active' => 'boolean',
        ]);

        $data = [
            'title' => $request->title,
            'category' => $request->category,
            'description' => $request->description,
            'is_active' => $request->has('is_active'),
        ];

        if ($request->hasFile('file')) {
            // Delete old file
            if (Storage::disk('public')->exists($download->file_path)) {
                Storage::disk('public')->delete($download->file_path);
            }

            $file = $request->file('file');
            $fileName = time() . '_' . $file->getClientOriginalName();
            $data['file_path'] = $file->storeAs('downloads', $fileName, 'public');
            $data['file_type'] = $file->getClientOriginalExtension();
            $data['file_size'] = $this->formatBytes($file->getSize());
        }

        $download->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.downloads.index')->with('success', 'File berhasil diperbarui');
    }

    public function destroy(Download $download)
    {
        if (Storage::disk('public')->exists($download->file_path)) {
            Storage::disk('public')->delete($download->file_path);
        }
        
        $download->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.downloads.index')->with('success', 'File berhasil dihapus');
    }

    private function formatBytes($bytes, $precision = 2)
    {
        $units = ['B', 'KB', 'MB', 'GB', 'TB'];
        $bytes = max($bytes, 0);
        $pow = floor(($bytes ? log($bytes) : 0) / log(1024));
        $pow = min($pow, count($units) - 1);
        $bytes /= pow(1024, $pow);

        return round($bytes, $precision) . ' ' . $units[$pow];
    }
}
