<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;

class PageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pages = Page::orderBy('sort_order')
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('Admin/Pages/Index', [
            'pages' => $pages
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Pages/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:pages,slug',
            'content' => 'required|string',
            'excerpt' => 'nullable|string|max:500',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'featured_image' => 'nullable|string|max:255',
            'status' => 'required|in:draft,published',
            'is_homepage' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $data = $request->all();
        $data['is_homepage'] = $request->has('is_homepage');

        // Generate slug if not provided
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        // Ensure only one homepage
        if ($data['is_homepage']) {
            Page::where('is_homepage', true)->update(['is_homepage' => false]);
        }

        Page::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.pages.index')->with('success', 'Halaman berhasil dibuat');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $slug)
    {
        return redirect()->route('admin.pages.edit', $slug);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $slug)
    {
        $page = Page::where('slug', $slug)->firstOrFail();
        return Inertia::render('Admin/Pages/Edit', [
            'page' => $page
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $slug)
    {
        $page = Page::where('slug', $slug)->firstOrFail();

        $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:pages,slug,' . $page->id,
            'content' => 'required|string',
            'excerpt' => 'nullable|string|max:500',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'featured_image' => 'nullable|string|max:255',
            'status' => 'required|in:draft,published',
            'is_homepage' => 'boolean',
            'sort_order' => 'integer|min:0',
        ]);

        $data = $request->all();
        $data['is_homepage'] = $request->has('is_homepage');

        // Generate slug if not provided
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        // Ensure only one homepage
        if ($data['is_homepage'] && !$page->is_homepage) {
            Page::where('is_homepage', true)->update(['is_homepage' => false]);
        }

        $page->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.pages.index')->with('success', 'Halaman berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $slug)
    {
        $page = Page::where('slug', $slug)->firstOrFail();
        $page->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.pages.index')->with('success', 'Halaman berhasil dihapus');
    }
}