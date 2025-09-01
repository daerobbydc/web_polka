<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Models\Announcement;
use App\Models\Program;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'total_news' => News::count(),
            'published_news' => News::where('is_published', true)->count(),
            'total_announcements' => Announcement::count(),
            'active_announcements' => Announcement::where('is_published', true)
                ->where(function ($query) {
                    $query->whereNull('expires_at')
                          ->orWhere('expires_at', '>', now());
                })->count(),
            'total_programs' => Program::count(),
            'active_programs' => Program::where('is_active', true)->count(),
            'total_users' => User::count(),
        ];

        $recent_news = News::with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        $recent_announcements = Announcement::with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return view('admin.dashboard', compact('stats', 'recent_news', 'recent_announcements'));
    }
}
