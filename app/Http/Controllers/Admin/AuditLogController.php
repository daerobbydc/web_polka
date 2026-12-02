<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AuditLogController extends Controller
{
    public function index(Request $request)
    {
        $query = AuditLog::with('user:id,name')->orderBy('created_at', 'desc');

        // Search/Filter
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('user_email', 'like', "%$search%")
                  ->orWhere('action', 'like', "%$search%")
                  ->orWhere('model_type', 'like', "%$search%")
                  ->orWhere('url', 'like', "%$search%");
            });
        }

        if ($request->has('user_id') && $request->user_id) {
            $query->where('user_id', $request->user_id);
        }

        $logs = $query->paginate(20)->withQueryString();

        return Inertia::render('Admin/AuditLogs/Index', [
            'logs' => $logs,
            'filters' => $request->only(['search', 'user_id']),
        ]);
    }

    public function show(AuditLog $auditLog)
    {
        return Inertia::render('Admin/AuditLogs/Show', [
            'auditLog' => $auditLog->load('user:id,name'),
        ]);
    }

    public function destroy(AuditLog $auditLog)
    {
        $auditLog->delete();
        return redirect()->route('admin.audit-logs.index')->with('success', 'Log audit berhasil dihapus.');
    }
}
