<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lecturer;
use App\Models\Program;
use Illuminate\Http\Request;
use App\Helpers\ImageHelper;
use Illuminate\Support\Facades\Cache;

class LecturerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Lecturer::query();

        // Search functionality
        if ($request->has('search') && !empty($request->search)) {
            $query->search($request->search);
        }

        // Filter by program
        if ($request->has('program_id') && !empty($request->program_id)) {
            $query->where('program_id', $request->program_id);
        }

        // Filter by status
        if ($request->has('status') && $request->status !== '') {
            $query->where('is_active', $request->status === 'active');
        }

        $lecturers = $query->with('program')->orderBy('name')->paginate(15);
        $programs = Program::where('is_active', true)->orderBy('name')->get();

        return \Inertia\Inertia::render('Admin/Lecturers/Index', [
            'lecturers' => $lecturers,
            'programs' => $programs,
            'filters' => $request->only(['search', 'program_id', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $programs = Program::where('is_active', true)->orderBy('name')->get();
        return \Inertia\Inertia::render('Admin/Lecturers/Create', [
            'programs' => $programs
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'program_id' => 'nullable|exists:programs,id',
            'nip' => 'required|string|max:20|unique:lecturers,nip',
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:lecturers,email',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'birth_date' => 'nullable|date|before:today',
            'gender' => 'nullable|in:L,P',
            'position' => 'nullable|string|max:100',
            'department' => 'nullable|string|max:100',
            'education' => 'nullable|string|max:100',
            'bio' => 'nullable|string|max:1000',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'sinta_url' => 'nullable|url|max:255',
            'scholar_url' => 'nullable|url|max:255',
            'scopus_url' => 'nullable|url|max:255',
            'linkedin_url' => 'nullable|url|max:255',
            'industry_exp' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $data = $request->except(['photo', 'cropped_image']);
        $data['is_active'] = $request->has('is_active');

        // Handle Cropped Image (Base64)
        if ($request->filled('cropped_image')) {
            $data['photo'] = ImageHelper::uploadFromBase64($request->input('cropped_image'), 'lecturers', 400, 400);
        } elseif ($request->hasFile('photo')) {
            $data['photo'] = ImageHelper::uploadAndOptimize($request->file('photo'), 'lecturers', 400, 400);
        }

        Lecturer::create($data);
        Cache::forget('homepage_data');

        return redirect()->route('admin.lecturers.index')->with('success', 'Data dosen berhasil ditambahkan');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $lecturer = Lecturer::with('program')->findOrFail($id);
        return \Inertia\Inertia::render('Admin/Lecturers/Show', [
            'lecturer' => $lecturer
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $lecturer = Lecturer::findOrFail($id);
        $programs = Program::where('is_active', true)->orderBy('name')->get();
        return \Inertia\Inertia::render('Admin/Lecturers/Edit', [
            'lecturer' => $lecturer,
            'programs' => $programs
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $lecturer = Lecturer::findOrFail($id);

        $request->validate([
            'program_id' => 'nullable|exists:programs,id',
            'nip' => 'required|string|max:20|unique:lecturers,nip,' . $id,
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:lecturers,email,' . $id,
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'birth_date' => 'nullable|date|before:today',
            'gender' => 'nullable|in:L,P',
            'position' => 'nullable|string|max:100',
            'department' => 'nullable|string|max:100',
            'education' => 'nullable|string|max:100',
            'bio' => 'nullable|string|max:1000',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'sinta_url' => 'nullable|url|max:255',
            'scholar_url' => 'nullable|url|max:255',
            'scopus_url' => 'nullable|url|max:255',
            'linkedin_url' => 'nullable|url|max:255',
            'industry_exp' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $data = $request->except(['photo', 'cropped_image']);
        $data['is_active'] = $request->has('is_active');

        // Handle Cropped Image (Base64)
        if ($request->filled('cropped_image')) {
            // Delete old photo if exists
            ImageHelper::delete($lecturer->photo);
            $data['photo'] = ImageHelper::uploadFromBase64($request->input('cropped_image'), 'lecturers', 400, 400);
        } elseif ($request->hasFile('photo')) {
            // Delete old photo if exists
            ImageHelper::delete($lecturer->photo);
            $data['photo'] = ImageHelper::uploadAndOptimize($request->file('photo'), 'lecturers', 400, 400);
        }

        $lecturer->update($data);
        Cache::forget('homepage_data');

        return redirect()->route('admin.lecturers.index')->with('success', 'Data dosen berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $lecturer = Lecturer::findOrFail($id);

        // Delete photo if exists
        ImageHelper::delete($lecturer->photo);

        $lecturer->delete();
        Cache::forget('homepage_data');

        return redirect()->route('admin.lecturers.index')->with('success', 'Data dosen berhasil dihapus');
    }
}