<?php

namespace App\Helpers;

use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\Encoders\WebpEncoder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageHelper
{
    /**
     * Upload and optimize image to WebP
     * 
     * @param \Illuminate\Http\UploadedFile $file
     * @param string $path
     * @param int|null $width
     * @param int|null $height
     * @return string
     */
    public static function uploadAndOptimize($file, $path = 'uploads', $width = null, $height = null)
    {
        $manager = new ImageManager(new Driver());
        
        $filename = Str::random(40) . '.webp';
        $fullPath = $path . '/' . $filename;

        $image = $manager->decode($file);

        if ($width || $height) {
            $image->scale($width, $height);
        }

        $encoded = $image->encode(new WebpEncoder(80)); // 80% quality

        Storage::disk('public')->put($fullPath, (string) $encoded);

        return $fullPath;
    }

    /**
     * Upload and optimize image from Base64 string to WebP
     * 
     * @param string $base64Data
     * @param string $path
     * @param int|null $width
     * @param int|null $height
     * @return string
     */
    public static function uploadFromBase64($base64Data, $path = 'uploads', $width = null, $height = null)
    {
        $manager = new ImageManager(new Driver());
        
        $filename = Str::random(40) . '.webp';
        $fullPath = $path . '/' . $filename;

        // Extract base64 content
        $image_array_1 = explode(";", $base64Data);
        $image_array_2 = explode(",", $image_array_1[1]);
        $data_decoded = base64_decode($image_array_2[1]);

        $image = $manager->decode($data_decoded);

        if ($width || $height) {
            $image->scale($width, $height);
        }

        $encoded = $image->encode(new WebpEncoder(80));

        Storage::disk('public')->put($fullPath, (string) $encoded);

        return $fullPath;
    }

    /**
     * Delete image from storage
     * 
     * @param string|null $path
     * @return void
     */
    public static function delete($path)
    {
        if ($path && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }
}
