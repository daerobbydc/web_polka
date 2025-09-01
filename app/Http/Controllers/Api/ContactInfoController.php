<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactInfo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactInfoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $contactInfos = ContactInfo::active()->ordered()->get()->groupBy('type');

        return response()->json($contactInfos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'type' => 'required|string|max:50',
            'label' => 'required|string|max:255',
            'value' => 'required|string|max:1000',
            'icon' => 'nullable|string|max:50',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $contactInfo = ContactInfo::create($request->all());

        return response()->json([
            'message' => 'Contact information created successfully',
            'contact_info' => $contactInfo
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);

        return response()->json($contactInfo);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'type' => 'sometimes|required|string|max:50',
            'label' => 'sometimes|required|string|max:255',
            'value' => 'sometimes|required|string|max:1000',
            'icon' => 'nullable|string|max:50',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $contactInfo->update($request->only([
            'type', 'label', 'value', 'icon', 'sort_order', 'is_active'
        ]));

        return response()->json([
            'message' => 'Contact information updated successfully',
            'contact_info' => $contactInfo
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);
        $contactInfo->delete();

        return response()->json([
            'message' => 'Contact information deleted successfully'
        ]);
    }

    /**
     * Get contact info by type
     */
    public function getByType(string $type)
    {
        $contactInfos = ContactInfo::ofType($type)->active()->ordered()->get();

        return response()->json($contactInfos);
    }
}