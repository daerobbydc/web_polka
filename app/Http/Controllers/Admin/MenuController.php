<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;
use App\Models\Page;

class MenuController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $menus = Menu::with('parent:id,name')
            ->orderBy('order')
            ->get();

        return Inertia::render('Admin/Menus/Index', [
            'menus' => $menus
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $menus = Menu::orderBy('name')->get();
        $pages = Page::published()->orderBy('title')->get(['id', 'title', 'slug']);
        return Inertia::render('Admin/Menus/Create', [
            'menus' => $menus,
            'pages' => $pages
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'url' => 'required|string|max:255',
            'page_id' => 'nullable|exists:pages,id',
            'parent_id' => 'nullable|exists:menus,id',
            'order' => 'integer|min:0',
        ]);

        Menu::create($request->only(['name', 'url', 'page_id', 'parent_id', 'order']));

        Cache::forget('homepage_data');

        return redirect()->route('admin.menus.index')->with('success', 'Menu berhasil dibuat');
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
        $menu = Menu::findOrFail($id);
        $menus = Menu::where('id', '!=', $id)->orderBy('name')->get();
        $pages = Page::published()->orderBy('title')->get(['id', 'title', 'slug']);
        return Inertia::render('Admin/Menus/Edit', [
            'menu' => $menu,
            'menus' => $menus,
            'pages' => $pages
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'url' => 'required|string|max:255',
            'page_id' => 'nullable|exists:pages,id',
            'parent_id' => 'nullable|exists:menus,id',
            'order' => 'integer|min:0',
        ]);

        $menu = Menu::findOrFail($id);
        $menu->update($request->only(['name', 'url', 'page_id', 'parent_id', 'order']));

        Cache::forget('homepage_data');

        return redirect()->route('admin.menus.index')->with('success', 'Menu berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $menu = Menu::findOrFail($id);
        $menu->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.menus.index')->with('success', 'Menu berhasil dihapus');
    }

    public function reorder(Request $request)
    {
        $items = $request->input('items', []);

        foreach ($items as $item) {
            Menu::where('id', $item['id'])->update([
                'order' => $item['order'],
                'parent_id' => $item['parent_id'] ?? null,
            ]);
        }

        Cache::forget('homepage_data');

        if ($request->wantsJson()) {
            return response()->json(['success' => true]);
        }

        return redirect()->route('admin.menus.index')->with('success', 'Urutan menu berhasil disimpan');
    }
}