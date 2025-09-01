<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AcademicCalendar;
use Illuminate\Http\Request;

class AcademicCalendarController extends Controller
{
    /**
     * Display a listing of academic calendar events.
     */
    public function index()
    {
        $events = AcademicCalendar::active()
            ->orderBy('academic_year', 'desc')
            ->orderBy('semester', 'desc')
            ->orderBy('priority', 'asc')
            ->paginate(15);

        return view('admin.academic-calendars.index', compact('events'));
    }

    /**
     * Show the form for creating a new academic calendar event.
     */
    public function create()
    {
        return view('admin.academic-calendars.create');
    }

    /**
     * Store a newly created academic calendar event.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'event_type' => 'required|in:registration,lecture,mid_exam,final_exam,holiday,graduation,other',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'academic_year' => 'required|string|max:20',
            'semester' => 'required|in:ganjil,genap',
            'is_active' => 'boolean',
            'priority' => 'integer|min:0',
        ]);

        AcademicCalendar::create($request->all());

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Event kalender akademik berhasil dibuat');
    }

    /**
     * Display the specified academic calendar event.
     */
    public function show(AcademicCalendar $academicCalendar)
    {
        return view('admin.academic-calendars.show', compact('academicCalendar'));
    }

    /**
     * Show the form for editing the specified academic calendar event.
     */
    public function edit(AcademicCalendar $academicCalendar)
    {
        return view('admin.academic-calendars.edit', compact('academicCalendar'));
    }

    /**
     * Update the specified academic calendar event.
     */
    public function update(Request $request, AcademicCalendar $academicCalendar)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'event_type' => 'required|in:registration,lecture,mid_exam,final_exam,holiday,graduation,other',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'academic_year' => 'required|string|max:20',
            'semester' => 'required|in:ganjil,genap',
            'is_active' => 'boolean',
            'priority' => 'integer|min:0',
        ]);

        $academicCalendar->update($request->all());

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Event kalender akademik berhasil diperbarui');
    }

    /**
     * Remove the specified academic calendar event.
     */
    public function destroy(AcademicCalendar $academicCalendar)
    {
        $academicCalendar->delete();

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Event kalender akademik berhasil dihapus');
    }
}