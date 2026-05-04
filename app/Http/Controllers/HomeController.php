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

class HomeController extends Controller
{
    /**
     * Display the homepage
     */
    public function index()
    {
        return Cache::remember('homepage_data', 3600, function() {
            $news = News::where('is_published', true)
                ->orderBy('published_at', 'desc')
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

            return view('home', compact(
                'news',
                'partners',
                'services',
                'facilities',
                'lecturers',
                'lecturerPrograms',
                'statistics',
                'settings',
                'testimonials'
            ))->render();
        });
    }

    /**
     * Display news listing
     */
    public function news(Request $request)
    {
        $settings = $this->getPublicSettings();

        return view('news.index', compact('settings'));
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

        $settings = $this->getPublicSettings();
        
        // Increment view count
        $newsItem->increment('views');

        return view('news.show', compact('newsItem', 'relatedNews', 'settings'));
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

        $settings = $this->getPublicSettings();

        return view('programs.index', compact('programs', 'settings'));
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

        $settings = $this->getPublicSettings();

        return view('programs.show', compact('program', 'settings'));
    }

    /**
     * Display lecturer detail
     */
    public function lecturerShow($id)
    {
        $lecturer = Lecturer::where('is_active', true)->findOrFail($id);
        $settings = $this->getPublicSettings();

        // Get other lecturers from same program (optional recommendation)
        $relatedLecturers = Lecturer::where('is_active', true)
            ->where('id', '!=', $id)
            ->take(4)
            ->get();

        return view('lecturers.show', compact('lecturer', 'settings', 'relatedLecturers'));
    }

    /**
     * Display contact page
     */
    public function contact()
    {
        $contactInfos = ContactInfo::orderBy('type')->get();
        $settings = $this->getPublicSettings();

        return view('contact', compact('contactInfos', 'settings'));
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
            ->take(5)
            ->get();

        $services = Service::where('is_active', true)->orderBy('sort_order')->get();
        $settings = $this->getPublicSettings();

        return view('academic', compact('academicCalendars', 'announcements', 'settings', 'services'));
    }

    /**
     * Display testimonials page
     */
    public function testimonials()
    {
        $testimonials = AlumniTestimonial::orderBy('created_at', 'desc')
            ->get();

        $settings = $this->getPublicSettings();

        return view('testimonials', compact('testimonials', 'settings'));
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

        $settings = $this->getPublicSettings();

        return view('downloads.index', compact('downloads', 'settings'));
    }

    /**
     * Display dynamic page by slug
     */
    public function page($slug)
    {
        $page = Page::where('slug', $slug)
            ->where('status', 'published')
            ->first();

        if (!$page) {
            abort(404);
        }

        $settings = $this->getPublicSettings();

        // Increment view count
        $page->increment('views');

        return view('pages.show', compact('page', 'settings'));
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