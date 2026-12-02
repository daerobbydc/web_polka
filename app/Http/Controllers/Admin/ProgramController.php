<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Program;
use App\Helpers\ImageHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;

class ProgramController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Program::with('user:id,name');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%{$s}%")
                  ->orWhere('degree', 'like', "%{$s}%")
                  ->orWhere('description', 'like', "%{$s}%");
            });
        }

        $programs = $query->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        return \Inertia\Inertia::render('Admin/Programs/Index', [
            'programs' => $programs,
            'filters' => ['search' => $request->search ?? ''],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return \Inertia\Inertia::render('Admin/Programs/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'curriculum' => 'nullable|string',
            'career_prospects' => 'nullable|string',
            'degree' => 'required|string|max:255',
            'accreditation_grade' => 'nullable|string|max:100',
            'accreditation_sk' => 'nullable|string|max:255',
            'brochure_url' => 'nullable|string|max:500',
            'kaprodi_name' => 'nullable|string|max:255',
            'kaprodi_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'duration_years' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_active' => 'boolean',
        ]);

        $data = $request->all();
        $data['slug'] = Str::slug($request->name);
        $data['user_id'] = auth()->id();

        if ($request->hasFile('image')) {
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'programs', 1200);
        }

        if ($request->hasFile('kaprodi_photo')) {
            $data['kaprodi_photo'] = ImageHelper::uploadAndOptimize($request->file('kaprodi_photo'), 'programs/kaprodi', 600);
        }

        Program::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.programs.index')->with('success', 'Program studi berhasil dibuat');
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
        $program = Program::findOrFail($id);
        return \Inertia\Inertia::render('Admin/Programs/Edit', [
            'program' => $program
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'curriculum' => 'nullable|string',
            'career_prospects' => 'nullable|string',
            'degree' => 'required|string|max:255',
            'accreditation_grade' => 'nullable|string|max:100',
            'accreditation_sk' => 'nullable|string|max:255',
            'brochure_url' => 'nullable|string|max:500',
            'kaprodi_name' => 'nullable|string|max:255',
            'kaprodi_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'duration_years' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_active' => 'boolean',
        ]);

        $program = Program::findOrFail($id);
        $data = $request->all();
        $data['slug'] = Str::slug($request->name);

        if ($request->hasFile('image')) {
            ImageHelper::delete($program->image);
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'programs', 1200);
        }

        if ($request->hasFile('kaprodi_photo')) {
            ImageHelper::delete($program->kaprodi_photo);
            $data['kaprodi_photo'] = ImageHelper::uploadAndOptimize($request->file('kaprodi_photo'), 'programs/kaprodi', 600);
        }

        $program->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.programs.index')->with('success', 'Program studi berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $program = Program::findOrFail($id);
        ImageHelper::delete($program->image);
        ImageHelper::delete($program->kaprodi_photo);
        $program->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.programs.index')->with('success', 'Program studi berhasil dihapus');
    }

    /**
     * Toggle active status quickly from index table.
     */
    public function toggleStatus(string $id)
    {
        $program = Program::findOrFail($id);
        $program->update(['is_active' => !$program->is_active]);

        Cache::forget('homepage_data');

        return back()->with('success', $program->is_active ? 'Program studi diaktifkan.' : 'Program studi dinonaktifkan.');
    }
}