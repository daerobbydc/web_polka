<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;

use Inertia\Inertia;

class ContactController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $contacts = Contact::orderBy('created_at', 'desc')->paginate(20);

        return Inertia::render('Admin/Contacts/Index', [
            'contacts' => $contacts
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $contact = Contact::findOrFail($id);

        // Mark as read if not already read
        if (!$contact->is_read) {
            $contact->update(['is_read' => true]);
        }

        return Inertia::render('Admin/Contacts/Show', [
            'contact' => $contact
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $contact = Contact::findOrFail($id);

        $request->validate([
            'is_read' => 'boolean',
        ]);

        $contact->update($request->only(['is_read']));

        return redirect()->back()->with('success', 'Status pesan kontak berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $contact = Contact::findOrFail($id);
        $contact->delete();

        return redirect()->route('admin.contacts.index')->with('success', 'Pesan kontak berhasil dihapus.');
    }

    /**
     * Handle bulk actions for contacts.
     */
    public function bulkAction(Request $request)
    {
        $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'integer|exists:contacts,id',
            'action' => 'required|in:mark_read,mark_unread,delete',
        ]);

        $ids = $request->input('ids');
        $action = $request->input('action');

        if ($action === 'mark_read') {
            Contact::whereIn('id', $ids)->update(['is_read' => true]);
            $msg = count($ids) . ' pesan ditandai sudah dibaca.';
        } elseif ($action === 'mark_unread') {
            Contact::whereIn('id', $ids)->update(['is_read' => false]);
            $msg = count($ids) . ' pesan ditandai belum dibaca.';
        } else {
            Contact::whereIn('id', $ids)->delete();
            $msg = count($ids) . ' pesan kontak berhasil dihapus.';
        }

        return back()->with('success', $msg);
    }
}