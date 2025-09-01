<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProfileController extends Controller
{
    /**
     * Display the active profile.
     */
    public function index(): JsonResponse
    {
        $profile = Profile::where('is_active', true)->first();

        if (!$profile) {
            return response()->json([
                'message' => 'Profile not found'
            ], 404);
        }

        $data = $profile->toArray();
        // Remove pimpinan field if it exists
        unset($data['pimpinan']);

        return response()->json([
            'data' => $data
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): JsonResponse
    {
        $profile = Profile::findOrFail($id);

        $data = $profile->toArray();
        // Remove pimpinan field if it exists
        unset($data['pimpinan']);

        return response()->json([
            'data' => $data
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama_kampus' => 'required|string|max:255',
            'visi' => 'required|string',
            'misi' => 'required|array',
            'sejarah' => 'required|string',
            'pimpinan' => 'required|array',
            'alamat' => 'nullable|string',
            'telepon' => 'nullable|string',
            'email' => 'nullable|email',
            'website' => 'nullable|url',
            'is_active' => 'boolean'
        ]);

        $profile = Profile::create($validated);

        return response()->json([
            'message' => 'Profile created successfully',
            'data' => $profile
        ], 201);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $profile = Profile::findOrFail($id);

        $validated = $request->validate([
            'nama_kampus' => 'sometimes|required|string|max:255',
            'visi' => 'sometimes|required|string',
            'misi' => 'sometimes|required|array',
            'sejarah' => 'sometimes|required|string',
            'pimpinan' => 'sometimes|required|array',
            'alamat' => 'nullable|string',
            'telepon' => 'nullable|string',
            'email' => 'nullable|email',
            'website' => 'nullable|url',
            'is_active' => 'boolean'
        ]);

        $profile->update($validated);

        return response()->json([
            'message' => 'Profile updated successfully',
            'data' => $profile
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        $profile = Profile::findOrFail($id);
        $profile->delete();

        return response()->json([
            'message' => 'Profile deleted successfully'
        ]);
    }
}
