<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\AnnouncementController;
use App\Http\Controllers\Api\ProgramController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\PartnerController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\FacilityController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ContactInfoController;
use App\Http\Controllers\Api\AcademicCalendarController as ApiAcademicCalendarController;
use App\Http\Controllers\Admin\AcademicCalendarController;
use App\Http\Controllers\Api\CourseScheduleController as ApiCourseScheduleController;
use App\Http\Controllers\Api\AlumniTestimonialController;
use App\Http\Controllers\Admin\CourseScheduleController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\PageController;
use App\Http\Controllers\Admin\NewsController as AdminNewsController;
use App\Http\Controllers\Admin\AnnouncementController as AdminAnnouncementController;
use App\Http\Controllers\Admin\ProgramController as AdminProgramController;
use App\Http\Controllers\Admin\ServiceController as AdminServiceController;
use App\Http\Controllers\Admin\FacilityController as AdminFacilityController;
use App\Http\Controllers\Admin\PartnerController as AdminPartnerController;
use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\ContactInfoController as AdminContactInfoController;
use App\Http\Controllers\Admin\MenuController as AdminMenuController;
use App\Http\Controllers\Admin\PageController as AdminPageController;
use App\Http\Controllers\Admin\LecturerController as AdminLecturerController;
use App\Http\Controllers\Admin\AlumniTestimonialsController;
use App\Http\Controllers\Admin\TicketController as AdminTicketController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Api\SettingController as ApiSettingController;
use App\Http\Controllers\Api\TicketController as ApiTicketController;

Route::get('/', function () {
    // Serve Next.js frontend
    $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');

    // In production, you might want to serve the built files directly
    // For development, redirect to Next.js dev server
    if (app()->environment('local')) {
        return redirect($frontendUrl);
    }

    // For production, you can serve the built Next.js files
    // or use a reverse proxy configuration
    return redirect($frontendUrl);
});

// Keep API and admin routes working
// API routes are already defined above

// API Routes
Route::prefix('api')->group(function () {
    Route::apiResource('news', NewsController::class)->only(['index', 'show']);
    Route::get('news/slug/{slug}', [NewsController::class, 'showBySlug']);
    Route::apiResource('announcements', AnnouncementController::class)->only(['index', 'show']);
    Route::apiResource('programs', ProgramController::class)->only(['index', 'show']);
    Route::apiResource('profile', ProfileController::class)->only(['index', 'show']);
    Route::apiResource('partners', PartnerController::class)->only(['index', 'show']);
    Route::apiResource('services', ServiceController::class)->only(['index', 'show']);
    Route::apiResource('facilities', FacilityController::class)->only(['index', 'show']);

    // Public contact form submission
    Route::post('contacts', [ContactController::class, 'store']);

    // Public contact information
    Route::get('contact-infos', [ContactInfoController::class, 'index']);
    Route::get('contact-infos/type/{type}', [ContactInfoController::class, 'getByType']);

    // Academic calendar routes
    Route::get('academic-calendar', [ApiAcademicCalendarController::class, 'index']);
    Route::get('academic-calendar/current', [ApiAcademicCalendarController::class, 'currentYear']);
    Route::get('academic-calendar/semester/{semester}', [ApiAcademicCalendarController::class, 'bySemester']);
    Route::get('academic-calendar/upcoming', [ApiAcademicCalendarController::class, 'upcoming']);

    // Course schedule routes
    Route::get('course-schedules', [ApiCourseScheduleController::class, 'index']);
    Route::get('course-schedules/current', [ApiCourseScheduleController::class, 'currentSemester']);
    Route::get('course-schedules/day/{day}', [ApiCourseScheduleController::class, 'byDay']);
    Route::get('course-schedules/program/{programId}', [ApiCourseScheduleController::class, 'byProgram']);

    // Menu routes
    Route::apiResource('menus', MenuController::class)->only(['index', 'show']);

    // Page routes
    Route::get('pages/homepage', [PageController::class, 'homepage']);
    Route::get('pages/{slug}', [PageController::class, 'show']);
    Route::apiResource('pages', PageController::class)->only(['index']);

    // Alumni testimonials routes
    Route::apiResource('alumni-testimonials', AlumniTestimonialController::class)->only(['index', 'show']);

    // Settings routes - specific routes must come before parameterized routes
    Route::get('settings', [ApiSettingController::class, 'index']);
    Route::get('settings/public', [ApiSettingController::class, 'public']);
    Route::get('settings/grouped', [ApiSettingController::class, 'grouped']);
    Route::get('settings/group/{group}', [ApiSettingController::class, 'byGroup']);
    Route::get('settings/logos', [ApiSettingController::class, 'logos']);
    Route::get('settings/contact', [ApiSettingController::class, 'contact']);
    Route::get('settings/social', [ApiSettingController::class, 'social']);
    Route::get('settings/{key}', [ApiSettingController::class, 'show']);

    // Ticket routes (authenticated users)
    Route::middleware('auth:sanctum')->group(function () {
        Route::apiResource('tickets', ApiTicketController::class);
    });
});

// Authentication Routes
Route::get('/login', [App\Http\Controllers\Auth\LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [App\Http\Controllers\Auth\LoginController::class, 'login'])->name('login.post');
Route::post('/logout', [App\Http\Controllers\Auth\LoginController::class, 'logout'])->name('logout');

// User Routes (redirect to Next.js frontend for user interface)
// Note: User interface is handled by Next.js frontend, not Laravel views

// Admin Routes
Route::prefix('admin')->middleware(['auth', 'role:admin,editor'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('admin.dashboard');

    // News routes
    Route::resource('news', AdminNewsController::class)->names([
        'index' => 'admin.news.index',
        'create' => 'admin.news.create',
        'store' => 'admin.news.store',
        'show' => 'admin.news.show',
        'edit' => 'admin.news.edit',
        'update' => 'admin.news.update',
        'destroy' => 'admin.news.destroy',
    ]);

    // Announcements routes
    Route::resource('announcements', AdminAnnouncementController::class)->names([
        'index' => 'admin.announcements.index',
        'create' => 'admin.announcements.create',
        'store' => 'admin.announcements.store',
        'show' => 'admin.announcements.show',
        'edit' => 'admin.announcements.edit',
        'update' => 'admin.announcements.update',
        'destroy' => 'admin.announcements.destroy',
    ]);

    // Programs routes
    Route::resource('programs', AdminProgramController::class)->names([
        'index' => 'admin.programs.index',
        'create' => 'admin.programs.create',
        'store' => 'admin.programs.store',
        'show' => 'admin.programs.show',
        'edit' => 'admin.programs.edit',
        'update' => 'admin.programs.update',
        'destroy' => 'admin.programs.destroy',
    ]);

    // Services routes
    Route::resource('services', AdminServiceController::class)->names([
        'index' => 'admin.services.index',
        'create' => 'admin.services.create',
        'store' => 'admin.services.store',
        'show' => 'admin.services.show',
        'edit' => 'admin.services.edit',
        'update' => 'admin.services.update',
        'destroy' => 'admin.services.destroy',
    ]);

    // Facilities routes
    Route::resource('facilities', AdminFacilityController::class)->names([
        'index' => 'admin.facilities.index',
        'create' => 'admin.facilities.create',
        'store' => 'admin.facilities.store',
        'show' => 'admin.facilities.show',
        'edit' => 'admin.facilities.edit',
        'update' => 'admin.facilities.update',
        'destroy' => 'admin.facilities.destroy',
    ]);

    // Partners routes
    Route::resource('partners', AdminPartnerController::class)->names([
        'index' => 'admin.partners.index',
        'create' => 'admin.partners.create',
        'store' => 'admin.partners.store',
        'show' => 'admin.partners.show',
        'edit' => 'admin.partners.edit',
        'update' => 'admin.partners.update',
        'destroy' => 'admin.partners.destroy',
    ]);

    // Contacts routes
    Route::resource('contacts', AdminContactController::class)->names([
        'index' => 'admin.contacts.index',
        'show' => 'admin.contacts.show',
        'update' => 'admin.contacts.update',
        'destroy' => 'admin.contacts.destroy',
    ])->only(['index', 'show', 'update', 'destroy']);

    // Contact Info routes
    Route::resource('contact-infos', AdminContactInfoController::class)->names([
        'index' => 'admin.contact-infos.index',
        'create' => 'admin.contact-infos.create',
        'store' => 'admin.contact-infos.store',
        'show' => 'admin.contact-infos.show',
        'edit' => 'admin.contact-infos.edit',
        'update' => 'admin.contact-infos.update',
        'destroy' => 'admin.contact-infos.destroy',
    ]);

    // Menus routes
    Route::resource('menus', AdminMenuController::class)->names([
        'index' => 'admin.menus.index',
        'create' => 'admin.menus.create',
        'store' => 'admin.menus.store',
        'show' => 'admin.menus.show',
        'edit' => 'admin.menus.edit',
        'update' => 'admin.menus.update',
        'destroy' => 'admin.menus.destroy',
    ]);

    // Pages routes
    Route::resource('pages', AdminPageController::class)->names([
        'index' => 'admin.pages.index',
        'create' => 'admin.pages.create',
        'store' => 'admin.pages.store',
        'show' => 'admin.pages.show',
        'edit' => 'admin.pages.edit',
        'update' => 'admin.pages.update',
        'destroy' => 'admin.pages.destroy',
    ]);

    // Academic Calendar routes
    Route::resource('academic-calendars', \App\Http\Controllers\Admin\AcademicCalendarController::class)->names([
        'index' => 'admin.academic-calendars.index',
        'create' => 'admin.academic-calendars.create',
        'store' => 'admin.academic-calendars.store',
        'show' => 'admin.academic-calendars.show',
        'edit' => 'admin.academic-calendars.edit',
        'update' => 'admin.academic-calendars.update',
        'destroy' => 'admin.academic-calendars.destroy',
    ]);

    // Course Schedules routes
    Route::resource('course-schedules', \App\Http\Controllers\Admin\CourseScheduleController::class)->names([
        'index' => 'admin.course-schedules.index',
        'create' => 'admin.course-schedules.create',
        'store' => 'admin.course-schedules.store',
        'show' => 'admin.course-schedules.show',
        'edit' => 'admin.course-schedules.edit',
        'update' => 'admin.course-schedules.update',
        'destroy' => 'admin.course-schedules.destroy',
    ]);

    // Lecturers routes
    Route::resource('lecturers', AdminLecturerController::class)->names([
        'index' => 'admin.lecturers.index',
        'create' => 'admin.lecturers.create',
        'store' => 'admin.lecturers.store',
        'show' => 'admin.lecturers.show',
        'edit' => 'admin.lecturers.edit',
        'update' => 'admin.lecturers.update',
        'destroy' => 'admin.lecturers.destroy',
    ]);

    // Scholarships routes
    Route::resource('scholarships', \App\Http\Controllers\Admin\ScholarshipController::class)->names([
        'index' => 'admin.scholarships.index',
        'create' => 'admin.scholarships.create',
        'store' => 'admin.scholarships.store',
        'show' => 'admin.scholarships.show',
        'edit' => 'admin.scholarships.edit',
        'update' => 'admin.scholarships.update',
        'destroy' => 'admin.scholarships.destroy',
    ]);

    // Alumni Testimonials routes
    Route::resource('alumni-testimonials', AlumniTestimonialsController::class)->names([
        'index' => 'admin.alumni-testimonials.index',
        'create' => 'admin.alumni-testimonials.create',
        'store' => 'admin.alumni-testimonials.store',
        'show' => 'admin.alumni-testimonials.show',
        'edit' => 'admin.alumni-testimonials.edit',
        'update' => 'admin.alumni-testimonials.update',
        'destroy' => 'admin.alumni-testimonials.destroy',
    ]);

    // Tickets routes
    Route::resource('tickets', AdminTicketController::class)->names([
        'index' => 'admin.tickets.index',
        'show' => 'admin.tickets.show',
        'update' => 'admin.tickets.update',
        'destroy' => 'admin.tickets.destroy',
    ])->only(['index', 'show', 'update', 'destroy']);

    // Settings routes
    Route::put('settings/update-all', [AdminSettingController::class, 'updateAll'])->name('admin.settings.update-all');
    Route::resource('settings', AdminSettingController::class)->names([
        'index' => 'admin.settings.index',
        'create' => 'admin.settings.create',
        'store' => 'admin.settings.store',
        'edit' => 'admin.settings.edit',
        'update' => 'admin.settings.update',
        'destroy' => 'admin.settings.destroy',
    ]);
});
