<?php

namespace App\Http\Controllers\Admin;

use App\Helpers\ImageHelper;
use App\Http\Controllers\Controller;
use App\Models\OrganizationMember;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrganizationController extends Controller
{
    public function index(Request $request)
    {
        $query = OrganizationMember::query();

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%{$s}%")
                  ->orWhere('position', 'like', "%{$s}%")
                  ->orWhere('unit', 'like', "%{$s}%");
            });
        }

        if ($request->filled('level')) {
            $query->where('level', (int) $request->level);
        }

        $members = $query->orderBy('level')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/Organization/Index', [
            'members' => $members,
            'filters' => [
                'search' => $request->search ?? '',
                'level' => $request->level ?? '',
            ],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'unit' => 'nullable|string|max:255',
            'level' => 'required|integer|min:1|max:4',
            'line_type' => 'nullable|in:command,coordination',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'bio' => 'nullable|string|max:1000',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        $validated['line_type'] = $validated['line_type'] ?? 'command';

        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('photo')) {
            $validated['photo'] = ImageHelper::uploadAndOptimize($request->file('photo'), 'organization', 600);
        }

        OrganizationMember::create($validated);

        return back()->with('success', 'Anggota struktur organisasi berhasil ditambahkan.');
    }

    public function update(Request $request, string $id)
    {
        $member = OrganizationMember::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'unit' => 'nullable|string|max:255',
            'level' => 'required|integer|min:1|max:4',
            'line_type' => 'nullable|in:command,coordination',
            'photo' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'bio' => 'nullable|string|max:1000',
            'sort_order' => 'nullable|integer|min:0',
            'is_active' => 'boolean',
        ]);

        $validated['line_type'] = $validated['line_type'] ?? 'command';

        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['is_active'] = $request->boolean('is_active', true);

        if ($request->hasFile('photo')) {
            ImageHelper::delete($member->photo);
            $validated['photo'] = ImageHelper::uploadAndOptimize($request->file('photo'), 'organization', 600);
        } else {
            unset($validated['photo']);
        }

        $member->update($validated);

        return back()->with('success', 'Data struktur organisasi berhasil diperbarui.');
    }

    public function destroy(string $id)
    {
        $member = OrganizationMember::findOrFail($id);
        ImageHelper::delete($member->photo);
        $member->delete();

        return back()->with('success', 'Anggota struktur organisasi berhasil dihapus.');
    }

    public function toggleStatus(string $id)
    {
        $member = OrganizationMember::findOrFail($id);
        $member->update(['is_active' => !$member->is_active]);

        return back()->with('success', $member->is_active ? 'Anggota diaktifkan.' : 'Anggota dinonaktifkan.');
    }
}
