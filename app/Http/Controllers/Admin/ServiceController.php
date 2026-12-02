<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Helpers\ImageHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Service::query();

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('title', 'like', "%{$s}%")
                  ->orWhere('description', 'like', "%{$s}%")
                  ->orWhere('href', 'like', "%{$s}%");
            });
        }

        $services = $query->orderBy('sort_order')
            ->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Services/Index', [
            'services' => $services,
            'filters' => ['search' => $request->search ?? ''],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Services/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp|max:2048',
            'href' => 'nullable|string|max:255',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        $data = $request->except(['image', 'icon', 'color', 'bg_color']);
        $data['slug'] = Str::slug($request->title);

        if ($request->hasFile('image')) {
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'services', 800);
        }

        Service::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.services.index')->with('success', 'Layanan berhasil dibuat');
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
        $service = Service::findOrFail($id);
        return Inertia::render('Admin/Services/Edit', [
            'service' => $service
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg,webp|max:2048',
            'href' => 'nullable|string|max:255',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        $service = Service::findOrFail($id);
        $data = $request->except(['image', 'icon', 'color', 'bg_color']);
        $data['slug'] = Str::slug($request->title);

        if ($request->hasFile('image')) {
            ImageHelper::delete($service->image);
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'services', 800);
        }

        $service->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.services.index')->with('success', 'Layanan berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $service = Service::findOrFail($id);
        ImageHelper::delete($service->image);
        $service->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.services.index')->with('success', 'Layanan berhasil dihapus');
    }

    /**
     * Toggle active status quickly from index table.
     */
    public function toggleStatus(string $id)
    {
        $service = Service::findOrFail($id);
        $service->update(['is_active' => !$service->is_active]);

        Cache::forget('homepage_data');

        return back()->with('success', $service->is_active ? 'Layanan diaktifkan.' : 'Layanan dinonaktifkan.');
    }
}