<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Helpers\ImageHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Encoders\WebpEncoder;

class MediaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->query('search');
        $type = $request->query('type', 'all');
        $sort = $request->query('sort', 'latest');

        $query = Media::with('user:id,name');

        if ($search) {
            $query->search($search);
        }

        if ($type && $type !== 'all') {
            $query->type($type);
        }

        if ($sort === 'oldest') {
            $query->orderBy('created_at', 'asc');
        } elseif ($sort === 'size_desc') {
            $query->orderBy('size', 'desc');
        } elseif ($sort === 'size_asc') {
            $query->orderBy('size', 'asc');
        } else {
            $query->orderBy('created_at', 'desc');
        }

        $media = $query->paginate(24)->withQueryString();

        $stats = [
            'total_files' => Media::count(),
            'total_images' => Media::where('mime_type', 'like', 'image/%')->count(),
            'total_documents' => Media::where('mime_type', 'not like', 'image/%')->count(),
            'total_size' => $this->formatBytes(Media::sum('size')),
        ];

        if ($request->wantsJson()) {
            return response()->json([
                'media' => $media,
                'stats' => $stats,
            ]);
        }

        return Inertia::render('Admin/Media/Index', [
            'media' => $media,
            'filters' => [
                'search' => $search,
                'type' => $type,
                'sort' => $sort,
            ],
            'stats' => $stats,
        ]);
    }

    /**
     * Store newly created resources in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'files' => 'required|array|min:1',
            'files.*' => 'required|file|max:20480', // max 20MB
        ]);

        $uploaded = [];
        $manager = new ImageManager(new Driver());

        foreach ($request->file('files') as $file) {
            $originalName = $file->getClientOriginalName();
            $mimeType = $file->getMimeType();
            $extension = strtolower($file->getClientOriginalExtension());
            $size = $file->getSize();
            $dimensions = null;

            $folder = 'media/' . date('Y/m');

            if (str_starts_with($mimeType, 'image/') && !in_array($extension, ['svg', 'ico'])) {
                try {
                    $randomName = Str::random(40) . '.webp';
                    $filePath = $folder . '/' . $randomName;

                    $image = $manager->decode($file);
                    $dimensions = $image->width() . 'x' . $image->height();

                    // Optimize into webp
                    $encoded = $image->encode(new WebpEncoder(82));
                    Storage::disk('public')->put($filePath, (string) $encoded);

                    // Update size to optimized size
                    $size = Storage::disk('public')->size($filePath);
                    $extension = 'webp';
                    $mimeType = 'image/webp';
                } catch (\Exception $e) {
                    // Fallback to normal upload
                    $filePath = $file->store($folder, 'public');
                }
            } else {
                $filePath = $file->store($folder, 'public');
            }

            $media = Media::create([
                'filename' => $filePath,
                'original_name' => $originalName,
                'mime_type' => $mimeType,
                'extension' => $extension,
                'size' => $size,
                'dimensions' => $dimensions,
                'title' => pathinfo($originalName, PATHINFO_FILENAME),
                'alt_text' => pathinfo($originalName, PATHINFO_FILENAME),
                'folder' => 'general',
                'user_id' => auth()->id(),
            ]);

            $uploaded[] = $media;
        }

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => count($uploaded) . ' berkas berhasil diunggah.',
                'data' => $uploaded,
            ]);
        }

        return redirect()->back()->with('success', count($uploaded) . ' berkas berhasil diunggah.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Media $medium)
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'alt_text' => 'nullable|string|max:255',
        ]);

        $medium->update($validated);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => 'Detail berkas berhasil diperbarui.',
                'data' => $medium,
            ]);
        }

        return redirect()->back()->with('success', 'Detail berkas berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Media $medium)
    {
        $name = $medium->original_name;
        $medium->delete();

        return redirect()->back()->with('success', "Berkas '{$name}' berhasil dihapus.");
    }

    /**
     * Upload and optimize an image directly from RichEditor.
     */
    public function uploadEditorImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:4096',
        ]);

        $path = ImageHelper::uploadAndOptimize($request->file('image'), 'editor', 1400);

        return response()->json([
            'url' => '/storage/' . $path,
        ]);
    }

    /**
     * Helper to format bytes into readable unit
     */
    private function formatBytes($bytes)
    {
        if ($bytes >= 1073741824) {
            return number_format($bytes / 1073741824, 2) . ' GB';
        } elseif ($bytes >= 1048576) {
            return number_format($bytes / 1048576, 2) . ' MB';
        } elseif ($bytes >= 1024) {
            return number_format($bytes / 1024, 2) . ' KB';
        }
        return $bytes . ' B';
    }
}
