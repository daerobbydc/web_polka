<?php

namespace App\Http\Controllers;

use App\Models\News;
use App\Models\Program;
use App\Models\Partner;
use App\Models\Service;
use App\Models\Facility;
use App\Models\Lecturer;
use App\Models\Setting;
use App\Models\AlumniTestimonial;
use App\Models\Page;
use App\Models\AcademicCalendar;
use App\Models\ContactInfo;
use App\Models\Announcement;
use App\Models\Download;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the homepage
     */
    public function index()
    {
        $data = Cache::remember('homepage_inertia_data', 1800, function() {
            $news = News::where('is_published', true)
                ->orderBy('published_at', 'desc')
                ->take(6)
                ->get();

            $partners = Partner::where('is_active', true)
                ->orderBy('sort_order')
                ->get();

            $services = Service::where('is_active', true)
                ->orderBy('sort_order')
                ->get();

            $facilities = Facility::where('is_active', true)
                ->orderBy('sort_order')
                ->get();

            $lecturerPrograms = Program::with(['lecturers' => function($query) {
                    $query->where('is_active', true)->orderBy('name');
                }])
                ->whereHas('lecturers', function($query) {
                    $query->where('is_active', true);
                })
                ->where('is_active', true)
                ->get();

            $lecturers = Lecturer::where('is_active', true)
                ->orderBy('name')
                ->take(12)
                ->get();

            $statistics = $this->getStatistics();
            $settings = $this->getPublicSettings();
            $testimonials = AlumniTestimonial::orderBy('created_at', 'desc')->take(6)->get();

            return compact(
                'news',
                'partners',
                'services',
                'facilities',
                'lecturers',
                'lecturerPrograms',
                'statistics',
                'settings',
                'testimonials'
            );
        });

        return Inertia::render('Home', $data);
    }

    /**
     * Display news listing
     */
    public function news(Request $request)
    {
        $search = $request->query('search');
        $news = News::where('is_published', true)
            ->when($search, fn($q) => $q->where('title', 'like', "%{$search}%"))
            ->orderBy('published_at', 'desc')
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('News/Index', [
            'news' => $news,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    /**
     * Display single news
     */
    public function newsShow($slug)
    {
        $newsItem = News::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $relatedNews = News::where('is_published', true)
            ->where('id', '!=', $newsItem->id)
            ->orderBy('published_at', 'desc')
            ->take(3)
            ->get();

        // Increment view count
        $newsItem->increment('views');

        return Inertia::render('News/Show', [
            'newsItem' => $newsItem,
            'relatedNews' => $relatedNews,
        ]);
    }

    /**
     * Display programs listing
     */
    public function programs()
    {
        $programs = Program::with([
                'lecturers' => function($query) {
                    $query->where('is_active', true)->orderBy('name');
                },
                'galleries'
            ])
            ->where('is_active', true)
            ->orderBy('name')
            ->get();

        return Inertia::render('Programs/Index', [
            'programs' => $programs,
        ]);
    }

    /**
     * Display single program
     */
    public function programShow($slug)
    {
        $program = Program::with(['lecturers' => function($query) {
                $query->where('is_active', true)->orderBy('name');
            }])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return Inertia::render('Programs/Show', [
            'program' => $program,
        ]);
    }

    /**
     * Display lecturer detail
     */
    public function lecturerShow($id)
    {
        $lecturer = Lecturer::where('is_active', true)->findOrFail($id);

        $relatedLecturers = Lecturer::where('is_active', true)
            ->where('id', '!=', $id)
            ->take(6)
            ->get();

        return Inertia::render('Lecturers/Show', [
            'lecturer' => $lecturer,
            'relatedLecturers' => $relatedLecturers,
        ]);
    }

    /**
     * Display contact page
     */
    public function contact()
    {
        $contactInfos = ContactInfo::orderBy('type')->get();

        return Inertia::render('Contact', [
            'contactInfos' => $contactInfos,
        ]);
    }

    /**
     * Display academic page
     */
    public function academic()
    {
        $academicCalendars = AcademicCalendar::where('is_active', true)
            ->orderBy('start_date')
            ->get();

        $announcements = Announcement::where('is_published', true)
            ->orderBy('published_at', 'desc')
            ->take(6)
            ->get();

        $services = Service::where('is_active', true)->orderBy('sort_order')->get();

        return Inertia::render('Academic', [
            'academicCalendars' => $academicCalendars,
            'announcements' => $announcements,
            'services' => $services,
        ]);
    }

    /**
     * Display testimonials page
     */
    public function testimonials()
    {
        $testimonials = AlumniTestimonial::orderBy('created_at', 'desc')->get();

        return Inertia::render('Testimonials', [
            'testimonials' => $testimonials,
        ]);
    }

    /**
     * Display download center
     */
    public function downloads()
    {
        $downloads = Download::where('is_active', true)
            ->orderBy('category')
            ->orderBy('title')
            ->get()
            ->groupBy('category');

        return Inertia::render('Downloads', [
            'downloads' => $downloads,
        ]);
    }

    /**
     * Display dynamic page by slug
     */
    public function page($slug)
    {
        $page = Page::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        // Increment view count
        $page->increment('views');

        return Inertia::render('Page', [
            'page' => $page,
        ]);
    }

    /**
     * Get statistics for homepage
     */
    private function getStatistics()
    {
        return Cache::remember('site_statistics', 86400, function() {
            return [
                'mahasiswa' => [
                    'value' => (int) Setting::getValue('stat_mahasiswa', '2500'),
                    'suffix' => Setting::getValue('stat_mahasiswa_suffix', '+'),
                    'label' => 'Mahasiswa Aktif'
                ],
                'dosen' => [
                    'value' => (int) Setting::getValue('stat_dosen', '150'),
                    'suffix' => Setting::getValue('stat_dosen_suffix', '+'),
                    'label' => 'Dosen Berkualitas'
                ],
                'kepuasan' => [
                    'value' => (int) Setting::getValue('stat_kepuasan', '95'),
                    'suffix' => Setting::getValue('stat_kepuasan_suffix', '%'),
                    'label' => 'Tingkat Kepuasan'
                ],
                'mitra' => [
                    'value' => (int) Setting::getValue('stat_mitra', '50'),
                    'suffix' => Setting::getValue('stat_mitra_suffix', '+'),
                    'label' => 'Mitra Industri'
                ],
            ];
        });
    }

    /**
     * Get public settings
     */
    private function getPublicSettings()
    {
        return Setting::allAsArray();
    }
}