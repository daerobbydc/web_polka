<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;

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

        return Inertia::render('Admin/Scholarships/Index', [
            'scholarships' => $scholarships
        ]);
    }

    /**
     * Show the form for creating a new scholarship.
     */
    public function create()
    {
        return Inertia::render('Admin/Scholarships/Create');
    }

    /**
     * Store a newly created scholarship.
     */
    public function store(Request $request)
    {
        $this->validateScholarship($request);

        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $data['priority'] = $request->input('priority') ?: 'medium';
        $data['is_published'] = $request->boolean('is_published');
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
        return Inertia::render('Admin/Scholarships/Show', [
            'scholarship' => $scholarship
        ]);
    }

    /**
     * Show the form for editing the specified scholarship.
     */
    public function edit(Announcement $scholarship)
    {
        $scholarship->load('user');
        return Inertia::render('Admin/Scholarships/Edit', [
            'scholarship' => $scholarship
        ]);
    }

    /**
     * Update the specified scholarship.
     */
    public function update(Request $request, Announcement $scholarship)
    {
        $this->validateScholarship($request);

        $data = $request->all();
        $data['slug'] = Str::slug($request->title);
        $data['priority'] = $request->input('priority') ?: 'medium';
        $data['is_published'] = $request->boolean('is_published');

        $scholarship->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.scholarships.index')
            ->with('success', 'Program beasiswa berhasil diperbarui');
    }

    /**
     * Validate scholarship request payload consistently for create and update.
     */
    private function validateScholarship(Request $request): void
    {
        $expiresRule = $request->filled('published_at')
            ? 'nullable|date|after:published_at'
            : 'nullable|date';

        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'priority' => 'nullable|in:low,medium,high,urgent',
            'is_published' => 'boolean',
            'published_at' => 'nullable|date',
            'expires_at' => $expiresRule,
        ]);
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