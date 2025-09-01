<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AlumniTestimonial;
use Illuminate\Http\Request;

class AlumniTestimonialController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $testimonials = AlumniTestimonial::where('is_active', true)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($testimonial) {
                return [
                    'id' => $testimonial->id,
                    'name' => $testimonial->name,
                    'program' => $testimonial->program,
                    'graduation_year' => $testimonial->graduation_year,
                    'message' => $testimonial->message,
                    'photo' => $testimonial->photo ? url('storage/' . $testimonial->photo) : null,
                    'created_at' => $testimonial->created_at,
                ];
            });

        return response()->json([
            'data' => $testimonials,
            'total' => count($testimonials)
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $testimonial = AlumniTestimonial::where('is_active', true)
            ->findOrFail($id);

        $data = [
            'id' => $testimonial->id,
            'name' => $testimonial->name,
            'program' => $testimonial->program,
            'graduation_year' => $testimonial->graduation_year,
            'message' => $testimonial->message,
            'photo' => $testimonial->photo ? url('storage/' . $testimonial->photo) : null,
            'created_at' => $testimonial->created_at,
        ];

        return response()->json($data);
    }
}