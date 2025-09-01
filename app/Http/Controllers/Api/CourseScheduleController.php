<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CourseSchedule;
use Illuminate\Http\Request;

class CourseScheduleController extends Controller
{
    /**
     * Display a listing of course schedules.
     */
    public function index(Request $request)
    {
        $query = CourseSchedule::active()->with('program');

        // Filter berdasarkan program
        if ($request->has('program_id')) {
            $query->byProgram($request->program_id);
        }

        // Filter berdasarkan hari
        if ($request->has('day')) {
            $query->byDay($request->day);
        }

        // Filter berdasarkan tahun akademik
        if ($request->has('academic_year')) {
            $query->byAcademicYear($request->academic_year);
        }

        // Filter berdasarkan semester
        if ($request->has('semester')) {
            $query->bySemester($request->semester);
        }

        $schedules = $query->ordered()->get();

        return response()->json([
            'success' => true,
            'data' => $schedules,
            'message' => 'Course schedules retrieved successfully'
        ]);
    }

    /**
     * Get current semester schedules
     */
    public function currentSemester()
    {
        $currentYear = date('Y');
        $currentMonth = date('n');

        // Tentukan semester dan tahun akademik berdasarkan bulan
        if ($currentMonth >= 8 && $currentMonth <= 12) {
            // Semester ganjil: Agustus-Desember
            $academicYear = $currentYear . '/' . ($currentYear + 1);
            $semester = 'ganjil';
        } else {
            // Semester genap: Januari-Juli
            $academicYear = ($currentYear - 1) . '/' . $currentYear;
            $semester = 'genap';
        }

        $schedules = CourseSchedule::active()
            ->byAcademicYear($academicYear)
            ->bySemester($semester)
            ->with('program')
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $schedules,
            'academic_year' => $academicYear,
            'semester' => $semester,
            'message' => 'Current semester course schedules retrieved successfully'
        ]);
    }

    /**
     * Get schedules by day
     */
    public function byDay($day)
    {
        $currentYear = date('Y');
        $currentMonth = date('n');

        // Tentukan semester dan tahun akademik berdasarkan bulan
        if ($currentMonth >= 8 && $currentMonth <= 12) {
            // Semester ganjil: Agustus-Desember
            $academicYear = $currentYear . '/' . ($currentYear + 1);
            $semester = 'ganjil';
        } else {
            // Semester genap: Januari-Juli
            $academicYear = ($currentYear - 1) . '/' . $currentYear;
            $semester = 'genap';
        }

        $schedules = CourseSchedule::active()
            ->byAcademicYear($academicYear)
            ->bySemester($semester)
            ->byDay($day)
            ->with('program')
            ->orderBy('start_time', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $schedules,
            'day' => $day,
            'academic_year' => $academicYear,
            'semester' => $semester,
            'message' => 'Daily course schedules retrieved successfully'
        ]);
    }

    /**
     * Get schedules by program
     */
    public function byProgram($programId)
    {
        $currentYear = date('Y');
        $currentMonth = date('n');

        // Tentukan semester dan tahun akademik berdasarkan bulan
        if ($currentMonth >= 8 && $currentMonth <= 12) {
            // Semester ganjil: Agustus-Desember
            $academicYear = $currentYear . '/' . ($currentYear + 1);
            $semester = 'ganjil';
        } else {
            // Semester genap: Januari-Juli
            $academicYear = ($currentYear - 1) . '/' . $currentYear;
            $semester = 'genap';
        }

        $schedules = CourseSchedule::active()
            ->byProgram($programId)
            ->byAcademicYear($academicYear)
            ->bySemester($semester)
            ->with('program')
            ->ordered()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $schedules,
            'program_id' => $programId,
            'academic_year' => $academicYear,
            'semester' => $semester,
            'message' => 'Program course schedules retrieved successfully'
        ]);
    }
}