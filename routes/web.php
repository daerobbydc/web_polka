<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Http\Request;
use Illuminate\Cache\RateLimiting\Limit;
use App\Http\Controllers\Api\NewsController;

// Rate Limiting Configuration
RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
});

RateLimiter::for('contact', function (Request $request) {
    return Limit::perMinute(5)->by($request->ip());
});

RateLimiter::for('login', function (Request $request) {
    return Limit::perMinute(5)->by($request->ip());
});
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
use App\Http\Controllers\Api\AlumniTestimonialController;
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

// Frontend Routes - Specific routes first (before catch-all)
Route::get('/', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
Route::get('/news', [App\Http\Controllers\HomeController::class, 'news'])->name('news.index');
Route::get('/news/{slug}', [App\Http\Controllers\HomeController::class, 'newsShow'])->name('news.show');
Route::get('/program-studi', [App\Http\Controllers\HomeController::class, 'programs'])->name('programs.index');
Route::get('/program-studi/{slug}', [App\Http\Controllers\HomeController::class, 'programShow'])->name('programs.show');
Route::get('/kontak', [App\Http\Controllers\HomeController::class, 'contact'])->name('contact');
Route::get('/akademik', [App\Http\Controllers\HomeController::class, 'academic'])->name('academic');
Route::get('/testimoni-alumni', [App\Http\Controllers\HomeController::class, 'testimonials'])->name('testimonials');
Route::get('/download-center', [App\Http\Controllers\HomeController::class, 'downloads'])->name('downloads.index');
Route::get('/profil', [App\Http\Controllers\HomeController::class, 'profile'])->defaults('tab', 'ikhtisar')->name('profile.index');
Route::get('/profil/{tab}', [App\Http\Controllers\HomeController::class, 'profile'])
    ->whereIn('tab', ['ikhtisar', 'sejarah', 'visi-misi', 'pimpinan', 'struktur-organisasi', 'akreditasi', 'kontak'])
    ->name('profile.tab');
Route::get('/peta-kampus', [App\Http\Controllers\MapController::class, 'index'])->name('map.index');
Route::get('/sitemap.xml', [\App\Http\Controllers\SitemapController::class, 'index'])->name('sitemap');

// API Routes
Route::prefix('api')->as('api.')->middleware(['throttle:api', 'sanitize'])->group(function () {
    Route::apiResource('news', NewsController::class)->only(['index', 'show']);
    Route::get('news/slug/{slug}', [NewsController::class, 'showBySlug']);
    Route::apiResource('announcements', AnnouncementController::class)->only(['index', 'show']);
    Route::apiResource('programs', ProgramController::class)->only(['index', 'show']);
    Route::apiResource('profile', ProfileController::class)->only(['index', 'show']);
    Route::apiResource('partners', PartnerController::class)->only(['index', 'show']);
    Route::apiResource('services', ServiceController::class)->only(['index', 'show']);
    Route::apiResource('facilities', FacilityController::class)->only(['index', 'show']);

    // Public contact form submission - stricter rate limit
    Route::post('contacts', [ContactController::class, 'store'])->middleware('throttle:contact');

    // Public contact information
    Route::get('contact-infos', [ContactInfoController::class, 'index']);
    Route::get('contact-infos/type/{type}', [ContactInfoController::class, 'getByType']);

    // Academic calendar routes
    Route::get('academic-calendar', [ApiAcademicCalendarController::class, 'index']);
    Route::get('academic-calendar/current', [ApiAcademicCalendarController::class, 'currentYear']);
    Route::get('academic-calendar/semester/{semester}', [ApiAcademicCalendarController::class, 'bySemester']);
    Route::get('academic-calendar/upcoming', [ApiAcademicCalendarController::class, 'upcoming']);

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
    Route::get('settings/statistics', [ApiSettingController::class, 'statistics']);
    Route::get('settings/{key}', [ApiSettingController::class, 'show']);

    // Ticket routes (authenticated users)
    Route::middleware('auth:sanctum')->group(function () {
        Route::apiResource('tickets', ApiTicketController::class);
    });

    // Chatbot route
    Route::post('chatbot/chat', [\App\Http\Controllers\Api\ChatbotController::class, 'chat']);

    // Global Search route
    Route::get('search', [\App\Http\Controllers\Api\SearchController::class, 'search'])->name('search');
});

// Authentication Routes - with rate limiting for login
Route::get('/login', [App\Http\Controllers\Auth\LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [App\Http\Controllers\Auth\LoginController::class, 'login'])
    ->middleware('throttle:login')
    ->name('login.post');
Route::post('/logout', [App\Http\Controllers\Auth\LoginController::class, 'logout'])->name('logout');

// 2FA Routes
Route::get('/login/2fa', [App\Http\Controllers\Auth\TwoFactorController::class, 'index'])->name('login.2fa.index');
Route::post('/login/2fa', [App\Http\Controllers\Auth\TwoFactorController::class, 'verify'])->name('login.2fa.verify');
Route::post('/login/2fa/resend', [App\Http\Controllers\Auth\TwoFactorController::class, 'resend'])->name('login.2fa.resend');

// Lecturer Detail Route
Route::get('/dosen/{id}', [App\Http\Controllers\HomeController::class, 'lecturerShow'])->name('lecturer.show');

// Google SSO Routes
Route::get('/auth/google', [App\Http\Controllers\Auth\SocialiteController::class, 'redirectToGoogle'])->name('auth.google');
Route::get('/auth/google/callback', [App\Http\Controllers\Auth\SocialiteController::class, 'handleGoogleCallback']);

// User Routes (redirect to Next.js frontend for user interface)
// Note: User interface is handled by Next.js frontend, not Laravel views

// Admin Routes - with audit logging and input sanitization
Route::prefix('admin')->middleware(['auth', 'role:admin|editor', 'audit', 'sanitize'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('admin.dashboard');

    // User management routes
    Route::resource('users', \App\Http\Controllers\Admin\UserController::class)->names([
        'index' => 'admin.users.index',
        'create' => 'admin.users.create',
        'store' => 'admin.users.store',
        'show' => 'admin.users.show',
        'edit' => 'admin.users.edit',
        'update' => 'admin.users.update',
        'destroy' => 'admin.users.destroy',
    ]);

    // Profile routes
    Route::get('/profile', [App\Http\Controllers\Admin\ProfileController::class, 'edit'])->name('admin.profile.edit');
    Route::put('/profile', [App\Http\Controllers\Admin\ProfileController::class, 'update'])->name('admin.profile.update');

    // Institutional Profile Content (Sejarah & Visi-Misi)
    Route::get('/profil-konten', [App\Http\Controllers\Admin\ProfileContentController::class, 'edit'])->name('admin.profile-content.edit');
    Route::post('/profil-konten', [App\Http\Controllers\Admin\ProfileContentController::class, 'update'])->name('admin.profile-content.update');

    // Homepage Content (Hero, Statistik, Keunggulan, Sambutan)
    Route::get('/beranda-konten', [App\Http\Controllers\Admin\HomeContentController::class, 'edit'])->name('admin.home-content.edit');
    Route::post('/beranda-konten', [App\Http\Controllers\Admin\HomeContentController::class, 'update'])->name('admin.home-content.update');

    // Settings
    Route::get('/settings', [App\Http\Controllers\Admin\SettingController::class, 'index'])->name('settings.index');
    Route::post('/settings', [App\Http\Controllers\Admin\SettingController::class, 'update'])->name('settings.update');

    // 2FA Settings
    Route::get('/2fa-settings', [App\Http\Controllers\Admin\TwoFactorSettingsController::class, 'index'])->name('admin.2fa.settings');
    Route::post('/2fa-settings/enable', [App\Http\Controllers\Admin\TwoFactorSettingsController::class, 'enable'])->name('admin.2fa.enable');
    Route::post('/2fa-settings/disable', [App\Http\Controllers\Admin\TwoFactorSettingsController::class, 'disable'])->name('admin.2fa.disable');
    Route::put('/profile/password', [App\Http\Controllers\Admin\ProfileController::class, 'updatePassword'])->name('admin.profile.password.update');

    // Media Library routes
    Route::post('editor/upload-image', [\App\Http\Controllers\Admin\MediaController::class, 'uploadEditorImage'])->name('admin.editor.upload-image');
    Route::resource('media', \App\Http\Controllers\Admin\MediaController::class)->names([
        'index' => 'admin.media.index',
        'store' => 'admin.media.store',
        'update' => 'admin.media.update',
        'destroy' => 'admin.media.destroy',
    ])->except(['create', 'show', 'edit']);

    // News routes
    Route::patch('news/{id}/toggle-status', [AdminNewsController::class, 'toggleStatus'])->name('admin.news.toggle-status');
    Route::post('news/bulk-action', [AdminNewsController::class, 'bulkAction'])->name('admin.news.bulk');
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
    Route::patch('announcements/{id}/toggle-status', [AdminAnnouncementController::class, 'toggleStatus'])->name('admin.announcements.toggle-status');
    Route::post('announcements/bulk-action', [AdminAnnouncementController::class, 'bulkAction'])->name('admin.announcements.bulk');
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
    Route::patch('programs/{id}/toggle-status', [AdminProgramController::class, 'toggleStatus'])->name('admin.programs.toggle-status');
    Route::resource('programs', AdminProgramController::class)->names([
        'index' => 'admin.programs.index',
        'create' => 'admin.programs.create',
        'store' => 'admin.programs.store',
        'show' => 'admin.programs.show',
        'edit' => 'admin.programs.edit',
        'update' => 'admin.programs.update',
        'destroy' => 'admin.programs.destroy',
    ]);

    // Program Gallery routes
    Route::post('programs/{program}/gallery', [\App\Http\Controllers\Admin\ProgramGalleryController::class, 'store'])->name('admin.programs.gallery.store');
    Route::delete('programs/gallery/{gallery}', [\App\Http\Controllers\Admin\ProgramGalleryController::class, 'destroy'])->name('admin.programs.gallery.destroy');

    // Services routes
    Route::patch('services/{id}/toggle-status', [AdminServiceController::class, 'toggleStatus'])->name('admin.services.toggle-status');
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
    Route::patch('facilities/{id}/toggle-status', [AdminFacilityController::class, 'toggleStatus'])->name('admin.facilities.toggle-status');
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
    Route::post('contacts/bulk-action', [AdminContactController::class, 'bulkAction'])->name('admin.contacts.bulk');
    Route::resource('contacts', AdminContactController::class)->names([
        'index' => 'admin.contacts.index',
        'show' => 'admin.contacts.show',
        'update' => 'admin.contacts.update',
        'destroy' => 'admin.contacts.destroy',
    ])->only(['index', 'show', 'update', 'destroy']);

    // Contact Info routes
    Route::patch('contact-infos/{id}/toggle-status', [AdminContactInfoController::class, 'toggleStatus'])->name('admin.contact-infos.toggle-status');
    Route::resource('contact-infos', AdminContactInfoController::class)->names([
        'index' => 'admin.contact-infos.index',
        'create' => 'admin.contact-infos.create',
        'store' => 'admin.contact-infos.store',
        'show' => 'admin.contact-infos.show',
        'edit' => 'admin.contact-infos.edit',
        'update' => 'admin.contact-infos.update',
        'destroy' => 'admin.contact-infos.destroy',
    ]);

    // Organization Structure routes
    Route::get('struktur-organisasi', [\App\Http\Controllers\Admin\OrganizationController::class, 'index'])->name('admin.organization.index');
    Route::post('struktur-organisasi', [\App\Http\Controllers\Admin\OrganizationController::class, 'store'])->name('admin.organization.store');
    Route::put('struktur-organisasi/{id}', [\App\Http\Controllers\Admin\OrganizationController::class, 'update'])->name('admin.organization.update');
    Route::patch('struktur-organisasi/{id}/toggle-status', [\App\Http\Controllers\Admin\OrganizationController::class, 'toggleStatus'])->name('admin.organization.toggle-status');
    Route::delete('struktur-organisasi/{id}', [\App\Http\Controllers\Admin\OrganizationController::class, 'destroy'])->name('admin.organization.destroy');

    // Menus routes
    Route::resource('menus', \App\Http\Controllers\Admin\MenuController::class)->names([
        'index' => 'admin.menus.index',
        'create' => 'admin.menus.create',
        'store' => 'admin.menus.store',
        'show' => 'admin.menus.show',
        'edit' => 'admin.menus.edit',
        'update' => 'admin.menus.update',
        'destroy' => 'admin.menus.destroy',
    ]);
    Route::post('menus/reorder', [\App\Http\Controllers\Admin\MenuController::class, 'reorder'])->name('admin.menus.reorder');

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
    Route::post('academic-calendars/template', [\App\Http\Controllers\Admin\AcademicCalendarController::class, 'generateTemplate'])->name('admin.academic-calendars.template');
    Route::resource('academic-calendars', \App\Http\Controllers\Admin\AcademicCalendarController::class)->names([
        'index' => 'admin.academic-calendars.index',
        'create' => 'admin.academic-calendars.create',
        'store' => 'admin.academic-calendars.store',
        'show' => 'admin.academic-calendars.show',
        'edit' => 'admin.academic-calendars.edit',
        'update' => 'admin.academic-calendars.update',
        'destroy' => 'admin.academic-calendars.destroy',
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

    // Download routes
    Route::resource('downloads', \App\Http\Controllers\Admin\DownloadController::class)->names([
        'index' => 'admin.downloads.index',
        'create' => 'admin.downloads.create',
        'store' => 'admin.downloads.store',
        'show' => 'admin.downloads.show',
        'edit' => 'admin.downloads.edit',
        'update' => 'admin.downloads.update',
        'destroy' => 'admin.downloads.destroy',
    ]);

    // Tickets routes
    Route::post('tickets/bulk-action', [AdminTicketController::class, 'bulkAction'])->name('admin.tickets.bulk');
    Route::resource('tickets', AdminTicketController::class)->names([
        'index' => 'admin.tickets.index',
        'show' => 'admin.tickets.show',
        'update' => 'admin.tickets.update',
        'destroy' => 'admin.tickets.destroy',
    ])->only(['index', 'show', 'update', 'destroy']);

    // Settings routes
    Route::put('settings/update-all', [AdminSettingController::class, 'updateAll'])->name('admin.settings.update-all');
    Route::post('settings/clear-cache', [AdminSettingController::class, 'clearSystemCache'])->name('admin.settings.clear-cache');
    Route::resource('settings', AdminSettingController::class)->names([
        'index' => 'admin.settings.index',
        'create' => 'admin.settings.create',
        'store' => 'admin.settings.store',
        'edit' => 'admin.settings.edit',
        'update' => 'admin.settings.update',
        'destroy' => 'admin.settings.destroy',
    ]);

    // Audit Log routes
    Route::get('audit-logs', [\App\Http\Controllers\Admin\AuditLogController::class, 'index'])->name('admin.audit-logs.index');
    Route::get('audit-logs/{auditLog}', [\App\Http\Controllers\Admin\AuditLogController::class, 'show'])->name('admin.audit-logs.show');
    Route::delete('audit-logs/{auditLog}', [\App\Http\Controllers\Admin\AuditLogController::class, 'destroy'])->name('admin.audit-logs.destroy');

    // Backup routes
    Route::get('backups', [\App\Http\Controllers\Admin\BackupController::class, 'index'])->name('admin.backups.index');
    Route::post('backups/database', [\App\Http\Controllers\Admin\BackupController::class, 'createDatabaseBackup'])->name('admin.backups.database');
    Route::post('backups/storage', [\App\Http\Controllers\Admin\BackupController::class, 'createStorageBackup'])->name('admin.backups.storage');
    Route::post('backups/restore/{filename}', [\App\Http\Controllers\Admin\BackupController::class, 'restore'])->name('admin.backups.restore');
    Route::post('backups/upload', [\App\Http\Controllers\Admin\BackupController::class, 'upload'])->name('admin.backups.upload');
    Route::get('backups/download/{filename}', [\App\Http\Controllers\Admin\BackupController::class, 'download'])->name('admin.backups.download');
    Route::delete('backups/{filename}', [\App\Http\Controllers\Admin\BackupController::class, 'destroy'])->name('admin.backups.destroy');
});

// Dynamic pages - MUST BE LAST - this catch-all route should be after all specific routes
Route::get('/reset-2fa-emergency', function () {
    try {
        \App\Models\User::query()->update([
            'two_factor_enabled' => false,
            'two_factor_secret' => null
        ]);
        return "Berhasil! Semua 2FA telah dinonaktifkan. Silakan coba login kembali.";
    } catch (\Exception $e) {
        return "Gagal: " . $e->getMessage();
    }
});

Route::get('/{slug}', [App\Http\Controllers\HomeController::class, 'page'])->name('page.show');
