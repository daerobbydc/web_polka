<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class SettingController extends Controller
{
    /**
     * Display a listing of settings
     */
    public function index(Request $request)
    {
        $currentGroup = $request->get('group', 'general');
        
        // Pemetaan label untuk grup agar tampilan lebih bersahabat
        $groupLabels = [
            'general' => 'Umum',
            'contact' => 'Kontak',
            'social' => 'Media Sosial',
            'footer' => 'Footer',
            'seo' => 'SEO & Meta',
            'appearance' => 'Tampilan'
        ];

        // Ambil semua grup yang ada di database
        $dbGroups = Setting::select('group')->distinct()->pluck('group')->toArray();
        
        // Gabungkan dengan label (jika tidak ada label, gunakan nama grup dikapitalisasi)
        $groups = [];
        foreach ($dbGroups as $g) {
            $groups[$g] = $groupLabels[$g] ?? ucfirst($g);
        }

        $settings = Setting::byGroup($currentGroup);

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings,
            'currentGroup' => $currentGroup,
            'groups' => $groups,
        ]);
    }

    /**
     * Show the form for creating a new setting
     */
    public function create()
    {
        $groups = Setting::select('group')->distinct()->pluck('group');
        $types = ['text', 'textarea', 'image', 'boolean', 'number'];
        
        return Inertia::render('Admin/Settings/Create', [
            'groups' => $groups,
            'types' => $types,
        ]);
    }

    /**
     * Store a newly created setting
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'key' => 'required|string|max:255|unique:settings,key',
            'label' => 'required|string|max:255',
            'value' => 'nullable|string',
            'type' => 'required|in:text,textarea,image,boolean,number',
            'group' => 'required|string|max:255',
            'description' => 'nullable|string',
            'sort_order' => 'nullable|integer',
        ]);

        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput();
        }

        $data = $validator->validated();

        // Handle image upload
        if ($request->hasFile('value') && $data['type'] === 'image') {
            $path = $request->file('value')->store('settings', 'public');
            $data['value'] = $path;
        }

        // Handle boolean type
        if ($data['type'] === 'boolean') {
            $data['value'] = $request->get('boolean_value', '0');
        }

        Setting::create($data);

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');
        Cache::forget('homepage_data');
        Cache::forget('site_statistics');

        return redirect()->route('admin.settings.index', ['group' => $data['group']])
            ->with('success', 'Pengaturan berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified setting
     */
    public function edit(Setting $setting)
    {
        $groups = Setting::select('group')->distinct()->pluck('group');
        $types = ['text', 'textarea', 'image', 'boolean', 'number'];
        
        return Inertia::render('Admin/Settings/Edit', [
            'setting' => $setting,
            'groups' => $groups,
            'types' => $types,
        ]);
    }

    /**
     * Update the specified setting
     */
    public function update(Request $request, Setting $setting)
    {
        // Debug: Log semua input yang diterima
        \Log::info('Update Setting - Request All:', $request->all());
        \Log::info('Update Setting - Setting Key: ' . $setting->key . ', Type: ' . $setting->type);
        
        $validator = Validator::make($request->all(), [
            'label' => 'required|string|max:255',
            'value' => 'nullable',
            'type' => 'required|in:text,textarea,image,boolean,number',
            'group' => 'required|string|max:255',
            'description' => 'nullable|string',
            'sort_order' => 'nullable|integer',
        ]);

        if ($validator->fails()) {
            \Log::error('Update Setting - Validation Failed:', $validator->errors()->toArray());
            return redirect()->back()
                ->withErrors($validator)
                ->withInput();
        }

        $data = $validator->validated();
        \Log::info('Update Setting - Validated Data:', $data);

        // Handle image upload
        if ($request->hasFile('value') && $data['type'] === 'image') {
            // Delete old image if exists
            if ($setting->value && Storage::disk('public')->exists($setting->value)) {
                Storage::disk('public')->delete($setting->value);
            }
            
            $path = $request->file('value')->store('settings', 'public');
            $data['value'] = $path;
        } elseif ($data['type'] === 'image' && $request->has('remove_image')) {
            // Delete image if requested
            if ($setting->value && Storage::disk('public')->exists($setting->value)) {
                Storage::disk('public')->delete($setting->value);
            }
            $data['value'] = null;
        }

        // Handle boolean type
        if ($data['type'] === 'boolean') {
            $data['value'] = $request->get('boolean_value', '0');
        }
        
        \Log::info('Update Setting - Final Data to Save:', $data);

        $setting->update($data);
        
        \Log::info('Update Setting - Saved Value: ' . var_export($setting->fresh()->value, true));

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');
        Cache::forget('homepage_data');
        Cache::forget('site_statistics');

        return redirect()->route('admin.settings.index', ['group' => $data['group']])
            ->with('success', 'Pengaturan berhasil diperbarui.');
    }

    /**
     * Remove the specified setting
     */
    public function destroy(Setting $setting)
    {
        $group = $setting->group;

        // Delete image if exists
        if ($setting->type === 'image' && $setting->value) {
            if (Storage::disk('public')->exists($setting->value)) {
                Storage::disk('public')->delete($setting->value);
            }
        }

        $setting->delete();

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');
        Cache::forget('homepage_data');
        Cache::forget('site_statistics');

        return redirect()->route('admin.settings.index', ['group' => $group])
            ->with('success', 'Pengaturan berhasil dihapus.');
    }

    /**
     * Update multiple settings at once
     */
    public function updateAll(Request $request)
    {
        $group = $request->get('group', 'general');
        
        // Debug: Log semua input yang diterima
        \Log::info('UpdateAll Settings - Request Data:', $request->all());

        // Get all settings in this group
        $groupSettings = Setting::byGroup($group);

        foreach ($groupSettings as $setting) {
            $key = $setting->key;

            // Handle different types
            if ($setting->type === 'boolean') {
                // Checkbox: if not sent, it means unchecked (0)
                $value = $request->has($key) ? '1' : '0';
            } elseif ($setting->type === 'image') {
                // Handle image uploads
                if ($request->hasFile($key)) {
                    if ($setting->value && Storage::disk('public')->exists($setting->value)) {
                        Storage::disk('public')->delete($setting->value);
                    }
                    $path = $request->file($key)->store('settings', 'public');
                    $value = $path;
                } elseif ($request->has("remove_image.{$key}") && $request->get("remove_image.{$key}") == '1') {
                    // Image removal is handled per setting in the view
                    if ($setting->value && Storage::disk('public')->exists($setting->value)) {
                        Storage::disk('public')->delete($setting->value);
                    }
                    $value = null;
                } else {
                    // No change to image
                    continue;
                }
            } else {
                // Text, textarea, number: get value from request or skip if not present
                if (!$request->has($key)) {
                    \Log::info("Setting {$key} skipped - not in request");
                    continue;
                }
                $value = $request->get($key);
                \Log::info("Setting {$key} (type: {$setting->type}) value: " . var_export($value, true));
            }

            $setting->update(['value' => $value]);
        }

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');
        Cache::forget('homepage_data');
        Cache::forget('site_statistics');

        return redirect()->route('admin.settings.index', ['group' => $group])
            ->with('success', 'Semua pengaturan berhasil diperbarui.');
    }
}