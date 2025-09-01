<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AcademicCalendar;
use Illuminate\Http\Request;

class AcademicCalendarController extends Controller
{
    /**
     * Display a listing of academic calendar events.
     */
    public function index(Request $request)
    {
        $query = AcademicCalendar::active()->ordered();

        // Filter berdasarkan tahun akademik
        if ($request->has('academic_year')) {
            $query->byAcademicYear($request->academic_year);
        }

        // Filter berdasarkan semester
        if ($request->has('semester')) {
            $query->bySemester($request->semester);
        }

        // Filter berdasarkan tipe event
        if ($request->has('event_type')) {
            $query->where('event_type', $request->event_type);
        }

        $events = $query->get();

        return response()->json([
            'success' => true,
            'data' => $events,
            'message' => 'Academic calendar events retrieved successfully'
        ]);
    }

    /**
     * Get current academic year events
     */
    public function currentYear()
    {
        $currentYear = date('Y') . '/' . (date('Y') + 1);

        $events = AcademicCalendar::active()
            ->byAcademicYear($currentYear)
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $events,
            'academic_year' => $currentYear,
            'message' => 'Current academic year events retrieved successfully'
        ]);
    }

    /**
     * Get events by semester
     */
    public function bySemester($semester)
    {
        $currentYear = date('Y') . '/' . (date('Y') + 1);

        $events = AcademicCalendar::active()
            ->byAcademicYear($currentYear)
            ->bySemester($semester)
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $events,
            'academic_year' => $currentYear,
            'semester' => $semester,
            'message' => 'Semester events retrieved successfully'
        ]);
    }

    /**
     * Get upcoming events
     */
    public function upcoming()
    {
        $events = AcademicCalendar::active()
            ->where('start_date', '>=', now()->toDateString())
            ->ordered()
            ->limit(10)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $events,
            'message' => 'Upcoming academic events retrieved successfully'
        ]);
    }
}