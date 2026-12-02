<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

class AnnouncementController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Announcement::with('user:id,name');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('title', 'like', "%{$s}%")
                  ->orWhere('content', 'like', "%{$s}%");
            });
        }

        if ($request->input('status') === 'published') {
            $query->where('is_published', true);
        } elseif ($request->input('status') === 'draft') {
            $query->where('is_published', false);
        }

        $announcements = $query->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        return \Inertia\Inertia::render('Admin/Announcements/Index', [
            'announcements' => $announcements,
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
        return \Inertia\Inertia::render('Admin/Announcements/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $data['user_id'] = auth()->id();

        Announcement::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.announcements.index')->with('success', 'Pengumuman berhasil dibuat');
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
        $announcement = Announcement::findOrFail($id);
        return \Inertia\Inertia::render('Admin/Announcements/Edit', [
            'announcement' => $announcement
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
        ]);

        $announcement = Announcement::findOrFail($id);
        $data = $request->all();
        $data['slug'] = Str::slug($request->title);

        $announcement->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.announcements.index')->with('success', 'Pengumuman berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $announcement = Announcement::findOrFail($id);
        $announcement->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.announcements.index')->with('success', 'Pengumuman berhasil dihapus');
    }

    /**
     * Handle bulk actions for announcements.
     */
    public function bulkAction(Request $request)
    {
        $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'integer|exists:announcements,id',
            'action' => 'required|in:publish,draft,delete',
        ]);

        $ids = $request->input('ids');
        $action = $request->input('action');

        if ($action === 'publish') {
            Announcement::whereIn('id', $ids)->update(['is_published' => true]);
            $msg = count($ids) . ' pengumuman berhasil dipublikasikan.';
        } elseif ($action === 'draft') {
            Announcement::whereIn('id', $ids)->update(['is_published' => false]);
            $msg = count($ids) . ' pengumuman diubah ke draft.';
        } else {
            Announcement::whereIn('id', $ids)->delete();
            $msg = count($ids) . ' pengumuman berhasil dihapus.';
        }

        Cache::forget('homepage_data');

        return back()->with('success', $msg);
    }

    /**
     * Toggle publish status quickly from index table.
     */
    public function toggleStatus(string $id)
    {
        $announcement = Announcement::findOrFail($id);
        $announcement->update(['is_published' => !$announcement->is_published]);

        Cache::forget('homepage_data');

        return back()->with('success', $announcement->is_published ? 'Pengumuman dipublikasikan.' : 'Pengumuman diubah ke draft.');
    }
}