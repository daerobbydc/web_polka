<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Models\Announcement;
use App\Models\Program;
use App\Models\User;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class DashboardController extends Controller
{
    public function index()
    {
        // Cache stats for 2 minutes to improve scalability
        $stats = Cache::remember('admin_dashboard_stats', 120, function() {
            return [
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
                // Visitor Stats
                'total_visits' => \App\Models\VisitorLog::count(),
                'unique_visitors' => \App\Models\VisitorLog::distinct('ip_address')->count(),
                'visits_today' => \App\Models\VisitorLog::whereDate('created_at', now()->today())->count(),
                'unique_today' => \App\Models\VisitorLog::whereDate('created_at', now()->today())
                    ->distinct('ip_address')->count(),
                // Device Stats
                'desktop_users' => \App\Models\VisitorLog::where('device_type', 'desktop')->count(),
                'mobile_users' => \App\Models\VisitorLog::where('device_type', 'mobile')->count(),
                'tablet_users' => \App\Models\VisitorLog::where('device_type', 'tablet')->count(),
            ];
        });

        // Top Cities
        $top_cities = Cache::remember('admin_top_cities', 600, function() {
            return \App\Models\VisitorLog::whereNotNull('city')
                ->select('city', \Illuminate\Support\Facades\DB::raw('count(*) as total'))
                ->groupBy('city')
                ->orderBy('total', 'desc')
                ->limit(5)
                ->get();
        });

        // Cache chart data for 10 minutes
        $visitor_chart_data = Cache::remember('admin_visitor_chart', 600, function() {
            $data = [];
            for ($i = 6; $i >= 0; $i--) {
                $date = now()->subDays($i)->format('Y-m-d');
                $count = \App\Models\VisitorLog::whereDate('created_at', $date)->count();
                $label = now()->subDays($i)->isoFormat('ddd');
                $data[] = ['label' => $label, 'count' => $count];
            }
            return $data;
        });

        $top_news = News::orderBy('views', 'desc')
            ->limit(5)
            ->get(['title', 'views']);

        $recent_news = News::with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        $recent_announcements = Announcement::with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        $settings = Setting::allAsArray();

        return \Inertia\Inertia::render('Admin/Dashboard', [
            'stats' => $stats, 
            'recent_news' => $recent_news, 
            'recent_announcements' => $recent_announcements, 
            'settings' => $settings, 
            'visitor_chart_data' => $visitor_chart_data, 
            'top_cities' => $top_cities,
            'top_news' => $top_news,
        ]);
    }
}
