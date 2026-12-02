<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Helpers\ImageHelper;
use Illuminate\Support\Facades\Cache;

class NewsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = News::with('user:id,name');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('title', 'like', "%{$s}%")
                  ->orWhere('excerpt', 'like', "%{$s}%");
            });
        }

        if ($request->input('status') === 'published') {
            $query->where('is_published', true);
        } elseif ($request->input('status') === 'draft') {
            $query->where('is_published', false);
        }

        $news = $query->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        return \Inertia\Inertia::render('Admin/News/Index', [
            'news' => $news,
            'filters' => [
                'search' => $request->search ?? '',
                'status' => $request->status ?? '',
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return \Inertia\Inertia::render('Admin/News/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $data['user_id'] = auth()->id();
        $data['is_published'] = $request->has('is_published');

        if ($request->hasFile('image')) {
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'news', 1200);
        }

        News::create($data);

        Cache::forget('homepage_data');
        Cache::forget('admin_dashboard_stats');

        return redirect()->route('admin.news.index')->with('success', 'Berita berhasil dibuat');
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
        $news = News::findOrFail($id);
        return \Inertia\Inertia::render('Admin/News/Edit', [
            'news' => $news
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $news = News::findOrFail($id);
        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $data['is_published'] = $request->has('is_published');

        if ($request->hasFile('image')) {
            // Delete old image if exists
            ImageHelper::delete($news->image);
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'news', 1200);
        }

        $news->update($data);

        Cache::forget('homepage_data');
        Cache::forget('admin_dashboard_stats');

        return redirect()->route('admin.news.index')->with('success', 'Berita berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $news = News::findOrFail($id);
        $news->delete();

        Cache::forget('homepage_data');
        Cache::forget('admin_dashboard_stats');

        return redirect()->route('admin.news.index')->with('success', 'Berita berhasil dihapus');
    }

    /**
     * Handle bulk actions for news items.
     */
    public function bulkAction(Request $request)
    {
        $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'integer|exists:news,id',
            'action' => 'required|in:publish,draft,delete',
        ]);

        $ids = $request->input('ids');
        $action = $request->input('action');

        if ($action === 'publish') {
            News::whereIn('id', $ids)->update(['is_published' => true]);
            $msg = count($ids) . ' berita berhasil dipublikasikan.';
        } elseif ($action === 'draft') {
            News::whereIn('id', $ids)->update(['is_published' => false]);
            $msg = count($ids) . ' berita diubah ke draft.';
        } else {
            News::whereIn('id', $ids)->delete();
            $msg = count($ids) . ' berita berhasil dihapus.';
        }

        Cache::forget('homepage_data');
        Cache::forget('admin_dashboard_stats');

        return back()->with('success', $msg);
    }

    /**
     * Toggle publish status quickly from index table.
     */
    public function toggleStatus(string $id)
    {
        $news = News::findOrFail($id);
        $news->update(['is_published' => !$news->is_published]);

        Cache::forget('homepage_data');
        Cache::forget('admin_dashboard_stats');

        return back()->with('success', $news->is_published ? 'Berita dipublikasikan.' : 'Berita diubah ke draft.');
    }
}
