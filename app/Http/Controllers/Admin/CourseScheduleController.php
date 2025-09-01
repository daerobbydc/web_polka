<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CourseSchedule;
use App\Models\Program;
use Illuminate\Http\Request;

class CourseScheduleController extends Controller
{
    /**
     * Display a listing of course schedules.
     */
    public function index()
    {
        $schedules = CourseSchedule::with('program')
            ->orderBy('academic_year', 'desc')
            ->orderBy('semester', 'desc')
            ->orderByRaw("CASE day_of_week WHEN 'Senin' THEN 1 WHEN 'Selasa' THEN 2 WHEN 'Rabu' THEN 3 WHEN 'Kamis' THEN 4 WHEN 'Jumat' THEN 5 WHEN 'Sabtu' THEN 6 WHEN 'Minggu' THEN 7 END")
            ->orderBy('start_time', 'asc')
            ->paginate(15);

        return view('admin.course-schedules.index', compact('schedules'));
    }

    /**
     * Show the form for creating a new course schedule.
     */
    public function create()
    {
        $programs = Program::active()->orderBy('name')->get();
        return view('admin.course-schedules.create', compact('programs'));
    }

    /**
     * Store a newly created course schedule.
     */
    public function store(Request $request)
    {
        $request->validate([
            'course_name' => 'required|string|max:255',
            'course_code' => 'nullable|string|max:20',
            'lecturer_name' => 'required|string|max:255',
            'day_of_week' => 'required|in:Senin,Selasa,Rabu,Kamis,Jumat,Sabtu,Minggu',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'room' => 'required|string|max:100',
            'class_type' => 'required|in:theory,practice,lab',
            'academic_year' => 'required|string|max:20',
            'semester' => 'required|in:ganjil,genap',
            'program_id' => 'nullable|exists:programs,id',
            'is_active' => 'boolean',
        ]);

        CourseSchedule::create($request->all());

        return redirect()->route('admin.course-schedules.index')
            ->with('success', 'Jadwal kuliah berhasil dibuat');
    }

    /**
     * Display the specified course schedule.
     */
    public function show(CourseSchedule $courseSchedule)
    {
        return view('admin.course-schedules.show', compact('courseSchedule'));
    }

    /**
     * Show the form for editing the specified course schedule.
     */
    public function edit(CourseSchedule $courseSchedule)
    {
        $programs = Program::active()->orderBy('name')->get();
        return view('admin.course-schedules.edit', compact('courseSchedule', 'programs'));
    }

    /**
     * Update the specified course schedule.
     */
    public function update(Request $request, CourseSchedule $courseSchedule)
    {
        $request->validate([
            'course_name' => 'required|string|max:255',
            'course_code' => 'nullable|string|max:20',
            'lecturer_name' => 'required|string|max:255',
            'day_of_week' => 'required|in:Senin,Selasa,Rabu,Kamis,Jumat,Sabtu,Minggu',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'room' => 'required|string|max:100',
            'class_type' => 'required|in:theory,practice,lab',
            'academic_year' => 'required|string|max:20',
            'semester' => 'required|in:ganjil,genap',
            'program_id' => 'nullable|exists:programs,id',
            'is_active' => 'boolean',
        ]);

        $courseSchedule->update($request->all());

        return redirect()->route('admin.course-schedules.index')
            ->with('success', 'Jadwal kuliah berhasil diperbarui');
    }

    /**
     * Remove the specified course schedule.
     */
    public function destroy(CourseSchedule $courseSchedule)
    {
        $courseSchedule->delete();

        return redirect()->route('admin.course-schedules.index')
            ->with('success', 'Jadwal kuliah berhasil dihapus');
    }
}