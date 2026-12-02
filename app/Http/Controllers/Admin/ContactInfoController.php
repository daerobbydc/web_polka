<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactInfo;
use Illuminate\Http\Request;

use Inertia\Inertia;
use Carbon\Carbon;

class ContactInfoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = ContactInfo::query();

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('label', 'like', "%{$s}%")
                  ->orWhere('value', 'like', "%{$s}%")
                  ->orWhere('type', 'like', "%{$s}%");
            });
        }

        $contactInfos = $query->orderBy('sort_order')->orderBy('created_at', 'desc')->paginate(20)->withQueryString();

        $stats = [
            'total' => ContactInfo::count(),
            'active' => ContactInfo::where('is_active', true)->count(),
            'last_updated' => ContactInfo::max('updated_at') ? Carbon::parse(ContactInfo::max('updated_at'))->diffForHumans() : 'N/A',
        ];

        return Inertia::render('Admin/ContactInfos/Index', [
            'contactInfos' => $contactInfos,
            'stats' => $stats,
            'filters' => ['search' => $request->search ?? ''],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/ContactInfos/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'type' => 'required|string|max:50',
            'label' => 'required|string|max:255',
            'value' => 'required|string|max:1000',
            'icon' => 'nullable|string|max:50',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        ContactInfo::create($request->all());

        return redirect()->route('admin.contact-infos.index')->with('success', 'Informasi kontak berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);

        return redirect()->route('admin.contact-infos.edit', $contactInfo);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);

        return Inertia::render('Admin/ContactInfos/Edit', [
            'contactInfo' => $contactInfo,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);

        $request->validate([
            'type' => 'required|string|max:50',
            'label' => 'required|string|max:255',
            'value' => 'required|string|max:1000',
            'icon' => 'nullable|string|max:50',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);

        $contactInfo->update($request->all());

        return redirect()->route('admin.contact-infos.index')->with('success', 'Informasi kontak berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);
        $contactInfo->delete();

        return redirect()->route('admin.contact-infos.index')->with('success', 'Informasi kontak berhasil dihapus.');
    }

    /**
     * Toggle active status quickly from index table.
     */
    public function toggleStatus(string $id)
    {
        $contactInfo = ContactInfo::findOrFail($id);
        $contactInfo->update(['is_active' => !$contactInfo->is_active]);

        return back()->with('success', $contactInfo->is_active ? 'Info kontak diaktifkan.' : 'Info kontak dinonaktifkan.');
    }
}