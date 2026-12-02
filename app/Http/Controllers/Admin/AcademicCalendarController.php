<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AcademicCalendar;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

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

        return Inertia::render('Admin/AcademicCalendars/Index', [
            'events' => $events
        ]);
    }

    /**
     * Show the form for creating a new academic calendar event.
     */
    public function create()
    {
        return Inertia::render('Admin/AcademicCalendars/Create');
    }

    /**
     * Store a newly created academic calendar event.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'event_type' => 'required|in:registration,lecture,mid_exam,final_exam,holiday,graduation,other',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'academic_year' => 'required|string|max:20',
            'semester' => 'required|in:ganjil,genap',
            'is_active' => 'boolean',
            'priority' => 'integer|min:0',
        ]);

        $validated['end_date'] = $validated['end_date'] ?: $validated['start_date'];
        $validated['is_active'] = $request->boolean('is_active', true);
        $validated['priority'] = $validated['priority'] ?? 0;

        AcademicCalendar::create($validated);
        Cache::forget('homepage_inertia_data_v2');

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Event kalender akademik berhasil dibuat');
    }

    /**
     * Generate standard semester template events in one click.
     */
    public function generateTemplate(Request $request)
    {
        $validated = $request->validate([
            'academic_year' => 'required|string|max:20',
            'semester' => 'required|in:ganjil,genap',
            'lecture_start' => 'required|date',
        ]);

        $start = Carbon::parse($validated['lecture_start']);
        $semesterLabel = ucfirst($validated['semester']);

        $templates = [
            [
                'title' => "Registrasi & Pengisian KRS ({$semesterLabel})",
                'event_type' => 'registration',
                'start_date' => $start->copy()->subDays(14)->toDateString(),
                'end_date' => $start->copy()->subDays(3)->toDateString(),
                'description' => 'Masa registrasi ulang mahasiswa dan pengisian Kartu Rencana Studi (KRS).',
                'priority' => 1,
            ],
            [
                'title' => "Awal Perkuliahan Semester {$semesterLabel}",
                'event_type' => 'lecture',
                'start_date' => $start->toDateString(),
                'end_date' => $start->copy()->addDays(4)->toDateString(),
                'description' => 'Hari pertama perkuliahan efektif dan praktikum laboratorium.',
                'priority' => 2,
            ],
            [
                'title' => "Ujian Tengah Semester (UTS) {$semesterLabel}",
                'event_type' => 'mid_exam',
                'start_date' => $start->copy()->addWeeks(7)->toDateString(),
                'end_date' => $start->copy()->addWeeks(8)->subDays(2)->toDateString(),
                'description' => 'Evaluasi capaian pembelajaran tengah semester (teori & praktik).',
                'priority' => 3,
            ],
            [
                'title' => "Ujian Akhir Semester (UAS) {$semesterLabel}",
                'event_type' => 'final_exam',
                'start_date' => $start->copy()->addWeeks(15)->toDateString(),
                'end_date' => $start->copy()->addWeeks(16)->subDays(2)->toDateString(),
                'description' => 'Evaluasi akhir semester dan penilaian proyek terapan.',
                'priority' => 4,
            ],
            [
                'title' => "Yudisium & Pengumuman Nilai {$semesterLabel}",
                'event_type' => 'other',
                'start_date' => $start->copy()->addWeeks(17)->toDateString(),
                'end_date' => $start->copy()->addWeeks(17)->addDays(2)->toDateString(),
                'description' => 'Finalisasi nilai dan penerbitan Kartu Hasil Studi (KHS).',
                'priority' => 5,
            ],
            [
                'title' => "Libur Akhir Semester {$semesterLabel}",
                'event_type' => 'holiday',
                'start_date' => $start->copy()->addWeeks(18)->toDateString(),
                'end_date' => $start->copy()->addWeeks(20)->toDateString(),
                'description' => 'Masa libur antar semester sebelum periode registrasi berikutnya.',
                'priority' => 6,
            ],
        ];

        foreach ($templates as $item) {
            AcademicCalendar::create(array_merge($item, [
                'academic_year' => $validated['academic_year'],
                'semester' => $validated['semester'],
                'is_active' => true,
            ]));
        }

        Cache::forget('homepage_inertia_data_v2');

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Template 6 agenda utama semester berhasil dibuat!');
    }

    /**
     * Display the specified academic calendar event.
     */
    public function show(AcademicCalendar $academicCalendar)
    {
        return redirect()->route('admin.academic-calendars.edit', $academicCalendar);
    }

    /**
     * Show the form for editing the specified academic calendar event.
     */
    public function edit(AcademicCalendar $academicCalendar)
    {
        return Inertia::render('Admin/AcademicCalendars/Edit', [
            'academicCalendar' => $academicCalendar
        ]);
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
        Cache::forget('homepage_inertia_data_v2');

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Event kalender akademik berhasil diperbarui');
    }

    /**
     * Remove the specified academic calendar event.
     */
    public function destroy(AcademicCalendar $academicCalendar)
    {
        $academicCalendar->delete();
        Cache::forget('homepage_inertia_data_v2');

        return redirect()->route('admin.academic-calendars.index')
            ->with('success', 'Event kalender akademik berhasil dihapus');
    }
}