<?php

namespace App\Http\Controllers;

use App\Models\News;
use App\Models\Program;
use App\Models\Partner;
use App\Models\Service;
use App\Models\Facility;
use App\Models\Lecturer;
use App\Models\Setting;
use App\Http\Controllers\Admin\ProfileContentController;
use App\Http\Controllers\Admin\HomeContentController;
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
        $data = Cache::remember('homepage_inertia_data_v2', 1800, function() {
            $programs = Program::where('is_active', true)
                ->withCount(['lecturers' => function($query) {
                    $query->where('is_active', true);
                }])
                ->orderBy('name')
                ->get();

            $announcements = Announcement::where('is_published', true)
                ->where(function ($query) {
                    $query->whereNull('expires_at')
                        ->orWhere('expires_at', '>=', now());
                })
                ->orderByRaw("CASE WHEN priority IN ('urgent', 'high') THEN 0 ELSE 1 END")
                ->orderBy('published_at', 'desc')
                ->take(4)
                ->get();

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

            $lecturers = Lecturer::with('program:id,name')
                ->where('is_active', true)
                ->orderBy('name')
                ->get();

            $statistics = $this->getStatistics();
            $settings = $this->getPublicSettings();
            $homeContent = HomeContentController::getHomeContent();
            $testimonials = AlumniTestimonial::orderBy('created_at', 'desc')->take(6)->get();
            $academicCalendars = AcademicCalendar::where('is_active', true)
                ->orderBy('start_date')
                ->take(3)
                ->get();

            return compact(
                'programs',
                'announcements',
                'news',
                'partners',
                'services',
                'facilities',
                'lecturers',
                'lecturerPrograms',
                'statistics',
                'settings',
                'homeContent',
                'testimonials',
                'academicCalendars'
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
        $program = Program::with([
                'lecturers' => function ($query) {
                    $query->where('is_active', true)->orderBy('name');
                },
                'galleries',
                'accreditations',
            ])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        $otherPrograms = Program::where('is_active', true)
            ->where('id', '!=', $program->id)
            ->orderBy('name')
            ->get(['id', 'name', 'slug', 'degree', 'duration_years', 'accreditation_grade', 'kaprodi_photo']);

        return Inertia::render('Programs/Show', [
            'program' => $program,
            'otherPrograms' => $otherPrograms,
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
     * Display institutional profile tabs as dedicated pages
     */
    public function profile($tab = 'ikhtisar')
    {
        $page = Page::where('slug', 'profil')
            ->where('status', 'published')
            ->first();

        if ($page) {
            $page->increment('views');
        }

        return match ($tab) {
            'sejarah' => Inertia::render('Profile/History', [
                'page' => $page,
                'milestones' => ProfileContentController::getHistoryMilestones(),
            ]),
            'visi-misi' => Inertia::render('Profile/VisionMission', [
                'page' => $page,
                'vision' => ProfileContentController::getVision(),
                'missionPillars' => ProfileContentController::getMissionPillars(),
                'coreValues' => ProfileContentController::getCoreValues(),
            ]),
            'pimpinan', 'struktur-organisasi' => Inertia::render('Profile/Leadership', [
                'page' => $page,
                'organizationMembers' => \App\Models\OrganizationMember::where('is_active', true)
                    ->orderBy('level')
                    ->orderBy('sort_order')
                    ->orderBy('name')
                    ->get(),
                'lecturers' => Lecturer::with('program:id,name')->where('is_active', true)->orderBy('name')->get(),
            ]),
            'akreditasi' => Inertia::render('Profile/Accreditation', [
                'page' => $page,
                'programs' => Program::with('accreditations')->where('is_active', true)->orderBy('name')->get(),
                'partners' => Partner::where('is_active', true)->orderBy('sort_order')->get(),
            ]),
            'kontak' => Inertia::render('Profile/LocationContact', [
                'page' => $page,
                'contactInfos' => ContactInfo::orderBy('type')->get(),
            ]),
            default => Inertia::render('Profile/Overview', [
                'page' => $page,
                'directorGreeting' => ProfileContentController::getDirectorGreeting(),
                'statistics' => $this->getStatistics(),
                'programs' => Program::where('is_active', true)->orderBy('name')->get(),
            ]),
        };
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
            return HomeContentController::getEditableStatistics();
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