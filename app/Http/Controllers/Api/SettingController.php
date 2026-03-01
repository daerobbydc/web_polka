<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class SettingController extends Controller
{
    /**
     * Display a listing of all settings
     */
    public function index(): JsonResponse
    {
        $settings = Cache::remember('app_settings', 3600, function () {
            return Setting::allAsArray();
        });

        return response()->json([
            'success' => true,
            'data' => $settings,
        ]);
    }

    /**
     * Get settings grouped by group
     */
    public function grouped(): JsonResponse
    {
        $settings = Setting::allGrouped();

        return response()->json([
            'success' => true,
            'data' => $settings,
        ]);
    }

    /**
     * Get settings by group
     */
    public function byGroup(string $group): JsonResponse
    {
        $settings = Setting::byGroup($group);

        return response()->json([
            'success' => true,
            'data' => $settings,
        ]);
    }

    /**
     * Get a specific setting by key
     */
    public function show(string $key): JsonResponse
    {
        $setting = Setting::where('key', $key)->first();

        if (!$setting) {
            return response()->json([
                'success' => false,
                'message' => 'Pengaturan tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'key' => $setting->key,
                'value' => $setting->getCastedValue(),
                'type' => $setting->type,
                'group' => $setting->group,
                'label' => $setting->label,
            ],
        ]);
    }

    /**
     * Get public settings (safe for frontend)
     */
    public function public(): JsonResponse
    {
        $settings = Cache::remember('app_settings_public', 3600, function () {
            $publicKeys = [
                'app_name',
                'app_tagline',
                'app_logo',
                'contact_email',
                'contact_phone',
                'contact_address',
                'social_facebook',
                'social_twitter',
                'social_instagram',
                'social_youtube',
                'social_linkedin',
                'meta_description',
                'meta_keywords',
            ];

            return Setting::whereIn('key', $publicKeys)
                ->get()
                ->mapWithKeys(function ($setting) {
                    return [$setting->key => $setting->getCastedValue()];
                })
                ->toArray();
        });

        return response()->json([
            'success' => true,
            'data' => $settings,
        ]);
    }

    /**
     * Get logo URLs
     */
    public function logos(): JsonResponse
    {
        $logo = Setting::where('key', 'app_logo')->first();
        $favicon = Setting::where('key', 'app_favicon')->first();
        $logoWhite = Setting::where('key', 'app_logo_white')->first();

        return response()->json([
            'success' => true,
            'data' => [
                'logo' => $logo ? $logo->getImageUrl() : null,
                'favicon' => $favicon ? $favicon->getImageUrl() : null,
                'logo_white' => $logoWhite ? $logoWhite->getImageUrl() : null,
            ],
        ]);
    }

    /**
     * Get contact information
     */
    public function contact(): JsonResponse
    {
        $settings = Setting::where('group', 'contact')->get();

        $data = [];
        foreach ($settings as $setting) {
            $data[$setting->key] = $setting->getCastedValue();
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    /**
     * Get social media links
     */
    public function social(): JsonResponse
    {
        $settings = Setting::where('group', 'social')->orWhere('key', 'like', 'social_%')->get();

        $data = [];
        foreach ($settings as $setting) {
            $data[$setting->key] = $setting->getCastedValue();
        }

        return response()->json([
            'success' => true,
            'data' => $data,
        ]);
    }

    /**
     * Get statistics for homepage
     */
    public function statistics(): JsonResponse
    {
        $settings = Setting::where('group', 'statistics')->get();

        $data = [];
        foreach ($settings as $setting) {
            $data[$setting->key] = $setting->getCastedValue();
        }

        // Format data for frontend
        $statistics = [
            'mahasiswa' => [
                'value' => (int) ($data['stat_mahasiswa'] ?? 2500),
                'suffix' => $data['stat_mahasiswa_suffix'] ?? '+',
                'label' => 'Mahasiswa Aktif',
            ],
            'dosen' => [
                'value' => (int) ($data['stat_dosen'] ?? 150),
                'suffix' => $data['stat_dosen_suffix'] ?? '+',
                'label' => 'Dosen Berkualitas',
            ],
            'kepuasan' => [
                'value' => (int) ($data['stat_kepuasan'] ?? 95),
                'suffix' => $data['stat_kepuasan_suffix'] ?? '%',
                'label' => 'Tingkat Kepuasan',
            ],
            'mitra' => [
                'value' => (int) ($data['stat_mitra'] ?? 50),
                'suffix' => $data['stat_mitra_suffix'] ?? '+',
                'label' => 'Mitra Industri',
            ],
        ];

        return response()->json([
            'success' => true,
            'data' => $statistics,
        ]);
    }
}