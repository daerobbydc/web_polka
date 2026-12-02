<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AlumniTestimonial;
use App\Helpers\ImageHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

use Inertia\Inertia;

class AlumniTestimonialsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $testimonials = AlumniTestimonial::orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('Admin/AlumniTestimonials/Index', [
            'testimonials' => $testimonials
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/AlumniTestimonials/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'program' => 'required|string|max:255',
            'graduation_year' => 'required|integer|min:1900|max:' . (date('Y') + 10),
            'message' => 'required|string',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'is_active' => 'boolean',
        ]);

        $data = $request->all();

        if ($request->hasFile('photo')) {
            $data['photo'] = ImageHelper::uploadAndOptimize($request->file('photo'), 'testimonials', 400, 400);
        }

        AlumniTestimonial::create($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.alumni-testimonials.index')->with('success', 'Testimoni alumni berhasil dibuat');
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
        $testimonial = AlumniTestimonial::findOrFail($id);
        return Inertia::render('Admin/AlumniTestimonials/Edit', [
            'testimonial' => $testimonial
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'program' => 'required|string|max:255',
            'graduation_year' => 'required|integer|min:1900|max:' . (date('Y') + 10),
            'message' => 'required|string',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_active' => 'boolean',
        ]);

        $testimonial = AlumniTestimonial::findOrFail($id);
        $data = $request->all();

        if ($request->hasFile('photo')) {
            ImageHelper::delete($testimonial->photo);
            $data['photo'] = ImageHelper::uploadAndOptimize($request->file('photo'), 'testimonials', 400, 400);
        }

        $testimonial->update($data);

        Cache::forget('homepage_data');

        return redirect()->route('admin.alumni-testimonials.index')->with('success', 'Testimoni alumni berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $testimonial = AlumniTestimonial::findOrFail($id);
        ImageHelper::delete($testimonial->photo);
        $testimonial->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.alumni-testimonials.index')->with('success', 'Testimoni alumni berhasil dihapus');
    }
}