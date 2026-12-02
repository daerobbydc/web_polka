<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;

class PartnerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $partners = Partner::orderBy('sort_order')
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('Admin/Partners/Index', [
            'partners' => $partners
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Partners/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'logo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'cropped_image' => 'nullable|string',
            'website' => 'nullable|url',
            'description' => 'nullable|string|max:500',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $data = $request->all();

        if ($request->filled('cropped_image')) {
            $data['logo'] = $this->handleCroppedImage($request->input('cropped_image'), 'partners');
        } elseif ($request->hasFile('logo')) {
            $data['logo'] = $this->resizeAndOptimizeImage($request->file('logo'), 'partners');
        }

        Partner::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.partners.index')->with('success', 'Partner berhasil dibuat');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $partner = Partner::findOrFail($id);
        return Inertia::render('Admin/Partners/Edit', [
            'partner' => $partner
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'logo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'cropped_image' => 'nullable|string',
            'website' => 'nullable|url',
            'description' => 'nullable|string|max:500',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $partner = Partner::findOrFail($id);
        $data = $request->all();

        if ($request->filled('cropped_image') || $request->hasFile('logo')) {
            // Hapus logo lama jika ada
            if ($partner->logo && file_exists(public_path('storage/' . $partner->logo))) {
                unlink(public_path('storage/' . $partner->logo));
            }

            if ($request->filled('cropped_image')) {
                $data['logo'] = $this->handleCroppedImage($request->input('cropped_image'), 'partners');
            } else {
                $data['logo'] = $this->resizeAndOptimizeImage($request->file('logo'), 'partners');
            }
        }

        $partner->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.partners.index')->with('success', 'Partner berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $partner = Partner::findOrFail($id);
        
        // Hapus logo file
        if ($partner->logo && file_exists(public_path('storage/' . $partner->logo))) {
            unlink(public_path('storage/' . $partner->logo));
        }
        
        $partner->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.partners.index')->with('success', 'Partner berhasil dihapus');
    }

    /**
     * Resize and optimize image to consistent size
     * Target size: 320x160 pixels (2:1 ratio)
     */
    private function resizeAndOptimizeImage($file, string $directory): string
    {
        $targetWidth = 320;
        $targetHeight = 160;
        
        // Get image info
        $image = imagecreatefromstring(file_get_contents($file->getRealPath()));
        
        if (!$image) {
            throw new \Exception('Gagal memproses gambar');
        }
        
        $originalWidth = imagesx($image);
        $originalHeight = imagesy($image);
        
        // Create new image with target size
        $resizedImage = imagecreatetruecolor($targetWidth, $targetHeight);
        
        // Fill with white background (for transparent images)
        $white = imagecolorallocate($resizedImage, 255, 255, 255);
        imagefill($resizedImage, 0, 0, $white);
        
        // Calculate scaling to fit within target while maintaining aspect ratio
        $scale = min($targetWidth / $originalWidth, $targetHeight / $originalHeight);
        $newWidth = (int)($originalWidth * $scale);
        $newHeight = (int)($originalHeight * $scale);
        
        // Center the image
        $x = (int)(($targetWidth - $newWidth) / 2);
        $y = (int)(($targetHeight - $newHeight) / 2);
        
        // Resize with high quality
        imagecopyresampled(
            $resizedImage, 
            $image, 
            $x, $y, 
            0, 0, 
            $newWidth, $newHeight, 
            $originalWidth, $originalHeight
        );
        
        // Generate unique filename
        $filename = Str::random(40) . '.png';
        $path = public_path('storage/' . $directory);
        
        // Create directory if not exists
        if (!file_exists($path)) {
            mkdir($path, 0755, true);
        }
        
        // Save as PNG for best quality
        imagepng($resizedImage, $path . '/' . $filename, 6);
        
        // Free memory
        imagedestroy($image);
        imagedestroy($resizedImage);
        
        return $directory . '/' . $filename;
    }
        /**
     * Handle base64 cropped image
     */
    private function handleCroppedImage(string $base64, string $directory): string
    {
        $image_parts = explode(";base64,", $base64);
        $image_type_aux = explode("image/", $image_parts[0]);
        $image_type = $image_type_aux[1];
        $image_base64 = base64_decode($image_parts[1]);

        $filename = \Illuminate\Support\Str::random(40) . '.' . $image_type;
        $path = public_path('storage/' . $directory);

        if (!file_exists($path)) {
            mkdir($path, 0755, true);
        }

        file_put_contents($path . '/' . $filename, $image_base64);

        return $directory . '/' . $filename;
    }
}
