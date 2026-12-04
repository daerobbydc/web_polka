<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Program;
use App\Models\ProgramAccreditation;
use App\Helpers\ImageHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

class ProgramController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Program::with('user:id,name');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%{$s}%")
                  ->orWhere('degree', 'like', "%{$s}%")
                  ->orWhere('description', 'like', "%{$s}%");
            });
        }

        $programs = $query->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        return \Inertia\Inertia::render('Admin/Programs/Index', [
            'programs' => $programs,
            'filters' => ['search' => $request->search ?? ''],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return \Inertia\Inertia::render('Admin/Programs/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'curriculum' => 'nullable|string',
            'career_prospects' => 'nullable|string',
            'degree' => 'required|string|max:255',
            'accreditation_grade' => 'nullable|string|max:100',
            'accreditation_sk' => 'nullable|string|max:255',
            'brochure_url' => 'nullable|string|max:500',
            'kaprodi_name' => 'nullable|string|max:255',
            'kaprodi_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'duration_years' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_active' => 'boolean',
            'accreditations' => 'nullable|array',
            'accreditations.*.grade' => 'required|string|max:100',
            'accreditations.*.sk_number' => 'nullable|string|max:255',
            'accreditations.*.agency' => 'nullable|string|max:100',
            'accreditations.*.valid_from' => 'nullable|date',
            'accreditations.*.valid_until' => 'nullable|date',
            'accreditations.*.is_active' => 'nullable|boolean',
            'accreditations.*.notes' => 'nullable|string|max:500',
            'accreditations.*.certificate_file' => 'nullable|file|mimes:pdf,jpeg,png,jpg,webp|max:5120',
        ]);

        $data = $request->except(['accreditations']);
        $data['slug'] = Str::slug($request->name);
        $data['user_id'] = auth()->id();

        if ($request->hasFile('image')) {
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'programs', 1200);
        }

        if ($request->hasFile('kaprodi_photo')) {
            $data['kaprodi_photo'] = ImageHelper::uploadAndOptimize($request->file('kaprodi_photo'), 'programs/kaprodi', 600);
        }

        $program = Program::create($data);
        $this->syncAccreditations($program, $request);

        Cache::forget('homepage_data');

        return redirect()->route('admin.programs.index')->with('success', 'Program studi berhasil dibuat');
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
        $program = Program::with('accreditations')->findOrFail($id);
        return \Inertia\Inertia::render('Admin/Programs/Edit', [
            'program' => $program
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'curriculum' => 'nullable|string',
            'career_prospects' => 'nullable|string',
            'degree' => 'required|string|max:255',
            'accreditation_grade' => 'nullable|string|max:100',
            'accreditation_sk' => 'nullable|string|max:255',
            'brochure_url' => 'nullable|string|max:500',
            'kaprodi_name' => 'nullable|string|max:255',
            'kaprodi_photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'duration_years' => 'required|integer|min:1',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'is_active' => 'boolean',
            'accreditations' => 'nullable|array',
            'accreditations.*.id' => 'nullable|integer',
            'accreditations.*.grade' => 'required|string|max:100',
            'accreditations.*.sk_number' => 'nullable|string|max:255',
            'accreditations.*.agency' => 'nullable|string|max:100',
            'accreditations.*.valid_from' => 'nullable|date',
            'accreditations.*.valid_until' => 'nullable|date',
            'accreditations.*.is_active' => 'nullable|boolean',
            'accreditations.*.notes' => 'nullable|string|max:500',
            'accreditations.*.certificate_file' => 'nullable|file|mimes:pdf,jpeg,png,jpg,webp|max:5120',
        ]);

        $program = Program::with('accreditations')->findOrFail($id);
        $data = $request->except(['accreditations']);
        $data['slug'] = Str::slug($request->name);

        if ($request->hasFile('image')) {
            ImageHelper::delete($program->image);
            $data['image'] = ImageHelper::uploadAndOptimize($request->file('image'), 'programs', 1200);
        }

        if ($request->hasFile('kaprodi_photo')) {
            ImageHelper::delete($program->kaprodi_photo);
            $data['kaprodi_photo'] = ImageHelper::uploadAndOptimize($request->file('kaprodi_photo'), 'programs/kaprodi', 600);
        }

        $program->update($data);
        $this->syncAccreditations($program, $request);

        Cache::forget('homepage_data');

        return redirect()->route('admin.programs.index')->with('success', 'Program studi berhasil diperbarui');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $program = Program::with('accreditations')->findOrFail($id);
        ImageHelper::delete($program->image);
        ImageHelper::delete($program->kaprodi_photo);
        foreach ($program->accreditations as $acc) {
            if ($acc->certificate_file && Storage::disk('public')->exists($acc->certificate_file)) {
                Storage::disk('public')->delete($acc->certificate_file);
            }
        }
        $program->delete();

        Cache::forget('homepage_data');

        return redirect()->route('admin.programs.index')->with('success', 'Program studi berhasil dihapus');
    }

    /**
     * Sync program accreditation history & uploaded certificate files.
     */
    private function syncAccreditations(Program $program, Request $request): void
    {
        if (!$request->has('accreditations')) {
            return;
        }

        $items = $request->input('accreditations', []);
        if (!is_array($items)) {
            return;
        }

        $existingById = $program->accreditations()->get()->keyBy('id');
        $keptIds = [];

        foreach ($items as $idx => $item) {
            $grade = trim((string) ($item['grade'] ?? ''));
            if ($grade === '') {
                continue;
            }

            $existing = !empty($item['id']) ? $existingById->get((int) $item['id']) : null;
            $filePath = $existing?->certificate_file;

            $uploadedFile = $request->file("accreditations.{$idx}.certificate_file");
            if ($uploadedFile) {
                if ($filePath && Storage::disk('public')->exists($filePath)) {
                    Storage::disk('public')->delete($filePath);
                }
                $filePath = $uploadedFile->store('programs/accreditations', 'public');
            } elseif (!empty($item['remove_certificate']) && $filePath) {
                if (Storage::disk('public')->exists($filePath)) {
                    Storage::disk('public')->delete($filePath);
                }
                $filePath = null;
            }

            $payload = [
                'program_id' => $program->id,
                'grade' => $grade,
                'sk_number' => $item['sk_number'] ?? null,
                'agency' => $item['agency'] ?? null,
                'valid_from' => !empty($item['valid_from']) ? $item['valid_from'] : null,
                'valid_until' => !empty($item['valid_until']) ? $item['valid_until'] : null,
                'certificate_file' => $filePath,
                'is_active' => filter_var($item['is_active'] ?? false, FILTER_VALIDATE_BOOLEAN),
                'notes' => $item['notes'] ?? null,
            ];

            if ($existing) {
                $existing->update($payload);
                $keptIds[] = $existing->id;
            } else {
                $created = ProgramAccreditation::create($payload);
                $keptIds[] = $created->id;
            }
        }

        foreach ($existingById as $existing) {
            if (!in_array($existing->id, $keptIds, true)) {
                if ($existing->certificate_file && Storage::disk('public')->exists($existing->certificate_file)) {
                    Storage::disk('public')->delete($existing->certificate_file);
                }
                $existing->delete();
            }
        }

        // Keep program's primary accreditation summary synced with active history entry if present
        $activeAcc = $program->accreditations()->where('is_active', true)->first();
        if ($activeAcc) {
            $program->update([
                'accreditation_grade' => $activeAcc->grade,
                'accreditation_sk' => $activeAcc->sk_number ?: $program->accreditation_sk,
            ]);
        }
    }

    /**
     * Toggle active status quickly from index table.
     */
    public function toggleStatus(string $id)
    {
        $program = Program::findOrFail($id);
        $program->update(['is_active' => !$program->is_active]);

        Cache::forget('homepage_data');

        return back()->with('success', $program->is_active ? 'Program studi diaktifkan.' : 'Program studi dinonaktifkan.');
    }
}