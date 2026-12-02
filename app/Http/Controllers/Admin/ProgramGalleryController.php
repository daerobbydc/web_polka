<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Program;
use App\Models\ProgramGallery;
use App\Helpers\ImageHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProgramGalleryController extends Controller
{
    public function store(Request $request, Program $program)
    {
        $request->validate([
            'files.*' => 'required|file|mimes:jpeg,png,jpg,gif,webp,mp4,mov,avi|max:10240', // 10MB limit
            'title' => 'nullable|string|max:255',
        ]);

        if ($request->hasFile('files')) {
            foreach ($request->file('files') as $file) {
                $extension = strtolower($file->getClientOriginalExtension());
                $type = in_array($extension, ['mp4', 'mov', 'avi']) ? 'video' : 'image';
                
                if ($type === 'image') {
                    $path = ImageHelper::uploadAndOptimize($file, 'program_galleries', 1200);
                } else {
                    $path = $file->store('program_galleries', 'public');
                }

                ProgramGallery::create([
                    'program_id' => $program->id,
                    'file' => $path,
                    'type' => $type,
                    'title' => $request->title,
                    'sort_order' => $program->galleries()->count() + 1
                ]);
            }
        }

        return back()->with('success', 'Galeri berhasil diunggah');
    }

    public function destroy(ProgramGallery $gallery)
    {
        if (Storage::disk('public')->exists($gallery->file)) {
            Storage::disk('public')->delete($gallery->file);
        }

        $gallery->delete();

        return back()->with('success', 'Item galeri berhasil dihapus');
    }
}
