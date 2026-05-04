<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

class ScholarshipController extends Controller
{
    /**
     * Display a listing of scholarships.
     */
    public function index()
    {
        $scholarships = Announcement::where(function($query) {
            $query->where('title', 'like', '%beasiswa%')
                  ->orWhere('content', 'like', '%beasiswa%');
        })
        ->with('user')
        ->orderBy('priority', 'desc')
        ->orderBy('published_at', 'desc')
        ->paginate(15);

        return view('admin.scholarships.index', compact('scholarships'));
    }

    /**
     * Show the form for creating a new scholarship.
     */
    public function create()
    {
        return view('admin.scholarships.create');
    }

    /**
     * Store a newly created scholarship.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'priority' => 'nullable|integer|min:1|max:10',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'expires_at' => 'nullable|date|after:published_at',
        ]);

        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $data['user_id'] = auth()->id();

        Announcement::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.scholarships.index')
            ->with('success', 'Program beasiswa berhasil dibuat');
    }

    /**
     * Display the specified scholarship.
     */
    public function show(Announcement $scholarship)
    {
        $scholarship->load('user');
        return view('admin.scholarships.show', compact('scholarship'));
    }

    /**
     * Show the form for editing the specified scholarship.
     */
    public function edit(Announcement $scholarship)
    {
        $scholarship->load('user');
        return view('admin.scholarships.edit', compact('scholarship'));
    }

    /**
     * Update the specified scholarship.
     */
    public function update(Request $request, Announcement $scholarship)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'priority' => 'nullable|integer|min:1|max:10',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'expires_at' => 'nullable|date|after:published_at',
        ]);

        $data = $request->all();
        $data['slug'] = Str::slug($request->title);

        $scholarship->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.scholarships.index')
            ->with('success', 'Program beasiswa berhasil diperbarui');
    }

    /**
     * Remove the specified scholarship.
     */
    public function destroy(Announcement $scholarship)
    {
        $scholarship->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.scholarships.index')
            ->with('success', 'Program beasiswa berhasil dihapus');
    }
}