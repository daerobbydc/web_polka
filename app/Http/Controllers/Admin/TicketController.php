<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\TicketStatusUpdated;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class TicketController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $query = Ticket::with(['user', 'assignedAdmin']);

        // Filter by status
        if ($request->filled('status')) {
            $query->byStatus($request->status);
        }

        // Filter by priority
        if ($request->filled('priority')) {
            $query->byPriority($request->priority);
        }

        // Filter by category
        if ($request->filled('category')) {
            $query->byCategory($request->category);
        }

        // Search by title or description
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $tickets = $query->latest()->paginate(15)->withQueryString();

        $assignedAgents = User::where('role', 'admin')->get(['id', 'name']);

        return Inertia::render('Admin/Tickets/Index', [
            'tickets' => $tickets,
            'filters' => $request->only(['status', 'priority', 'category', 'search']),
            'assignedAgents' => $assignedAgents,
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Ticket $ticket): Response
    {
        $ticket->load(['user', 'assignedAdmin']);
        $admins = User::where('role', 'admin')->get(['id', 'name']);

        return Inertia::render('Admin/Tickets/Show', [
            'ticket' => $ticket,
            'admins' => $admins,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Ticket $ticket): RedirectResponse
    {
        $request->validate([
            'status' => 'required|in:open,in_progress,resolved,closed',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $oldStatus = $ticket->status;
        $newStatus = $request->status;

        $ticket->update($request->only(['status', 'assigned_to']));

        // Send email notification if status changed
        if ($oldStatus !== $newStatus) {
            try {
                Mail::to($ticket->user->email)->send(new TicketStatusUpdated($ticket, $oldStatus, $newStatus));
            } catch (\Exception $e) {
                // Log error but don't fail the request
                \Log::error('Failed to send ticket status update email: ' . $e->getMessage());
            }
        }

        return redirect()->back()->with('success', 'Tiket berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Ticket $ticket): RedirectResponse
    {
        $ticket->delete();

        return redirect()->route('admin.tickets.index')->with('success', 'Tiket berhasil dihapus.');
    }

    /**
     * Handle bulk actions for tickets.
     */
    public function bulkAction(Request $request): RedirectResponse
    {
        $request->validate([
            'ids' => 'required|array|min:1',
            'ids.*' => 'integer|exists:tickets,id',
            'action' => 'required|in:resolve,close,delete',
        ]);

        $ids = $request->input('ids');
        $action = $request->input('action');

        if ($action === 'resolve') {
            Ticket::whereIn('id', $ids)->update(['status' => Ticket::STATUS_RESOLVED]);
            $msg = count($ids) . ' tiket ditandai selesai.';
        } elseif ($action === 'close') {
            Ticket::whereIn('id', $ids)->update(['status' => Ticket::STATUS_CLOSED]);
            $msg = count($ids) . ' tiket ditutup.';
        } else {
            Ticket::whereIn('id', $ids)->delete();
            $msg = count($ids) . ' tiket berhasil dihapus.';
        }

        return back()->with('success', $msg);
    }
}
