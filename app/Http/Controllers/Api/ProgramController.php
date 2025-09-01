<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\Request;

class ProgramController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $programs = Program::where('is_active', true)
            ->orderBy('name')
            ->get();

        return response()->json([
            'data' => $programs,
            'total' => $programs->count()
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $program = Program::where('is_active', true)
            ->findOrFail($id);

        return response()->json($program);
    }
}
