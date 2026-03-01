<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class SettingController extends Controller
{
    /**
     * Display a listing of settings
     */
    public function index(Request $request)
    {
        $group = $request->get('group', 'general');
        $groups = Setting::select('group')->distinct()->pluck('group');
        
        $settings = Setting::byGroup($group);

        return view('admin.settings.index', compact('settings', 'group', 'groups'));
    }

    /**
     * Show the form for creating a new setting
     */
    public function create()
    {
        $groups = Setting::select('group')->distinct()->pluck('group');
        $types = ['text', 'textarea', 'image', 'boolean', 'number'];
        
        return view('admin.settings.create', compact('groups', 'types'));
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

        Setting::create($data);

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');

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
        
        return view('admin.settings.edit', compact('setting', 'groups', 'types'));
    }

    /**
     * Update the specified setting
     */
    public function update(Request $request, Setting $setting)
    {
        $validator = Validator::make($request->all(), [
            'label' => 'required|string|max:255',
            'value' => 'nullable',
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
            $data['value'] = $request->has('value') ? '1' : '0';
        }

        $setting->update($data);

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');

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

        return redirect()->route('admin.settings.index', ['group' => $group])
            ->with('success', 'Pengaturan berhasil dihapus.');
    }

    /**
     * Update multiple settings at once
     */
    public function updateAll(Request $request)
    {
        $group = $request->get('group', 'general');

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
                    continue;
                }
                $value = $request->get($key);
            }

            $setting->update(['value' => $value]);
        }

        // Clear cache agar perubahan langsung terlihat di frontend
        Cache::forget('app_settings');
        Cache::forget('app_settings_public');

        return redirect()->route('admin.settings.index', ['group' => $group])
            ->with('success', 'Semua pengaturan berhasil diperbarui.');
    }
}