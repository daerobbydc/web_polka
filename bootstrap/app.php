<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');

        $middleware->validateCsrfTokens(except: [
            'api/*',
        ]);

        $middleware->alias([
            'role' => \Spatie\Permission\Middleware\RoleMiddleware::class,
            'permission' => \Spatie\Permission\Middleware\PermissionMiddleware::class,
            'role_or_permission' => \Spatie\Permission\Middleware\RoleOrPermissionMiddleware::class,
            'security' => \App\Http\Middleware\SecurityHeadersMiddleware::class,
            'audit' => \App\Http\Middleware\AuditLogMiddleware::class,
            'sanitize' => \App\Http\Middleware\SanitizeInputMiddleware::class,
        ]);

        // CORS middleware for API routes
        $middleware->group('api', [
            \Illuminate\Http\Middleware\HandleCors::class,
        ]);

        // Global middleware - apply to all routes
        $middleware->web(append: [
            \App\Http\Middleware\TrackVisitors::class,
            \App\Http\Middleware\HandleInertiaRequests::class,
        ]);

        $middleware->append(\App\Http\Middleware\SecurityHeadersMiddleware::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(function (\Throwable $e, \Illuminate\Http\Request $request) {
            // Jika request adalah API atau APP_DEBUG aktif, biarkan penanganan default
            if ($request->is('api/*') || config('app.debug')) {
                return null;
            }

            // Pesan default dan status code
            $message = 'Terjadi kesalahan sistem.';
            $statusCode = 500;

            if ($e instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface) {
                $statusCode = $e->getStatusCode();
                $message = match ($statusCode) {
                    401 => 'Silakan login terlebih dahulu.',
                    403 => 'Anda tidak memiliki akses ke halaman ini.',
                    404 => 'Halaman yang Anda cari tidak ditemukan.',
                    419 => 'Sesi Anda telah berakhir, silakan coba lagi.',
                    429 => 'Terlalu banyak permintaan. Silakan tunggu sebentar.',
                    500 => 'Terjadi kesalahan pada server. Tim kami sedang menanganinya.',
                    503 => 'Layanan sedang dalam pemeliharaan.',
                    default => 'Terjadi kesalahan sistem.',
                };
            } elseif ($e instanceof \Illuminate\Session\TokenMismatchException) {
                $message = 'Sesi Anda telah berakhir (CSRF), silakan coba lagi.';
                $statusCode = 419;
            } elseif ($e instanceof \Illuminate\Database\Eloquent\ModelNotFoundException) {
                $message = 'Data yang Anda cari tidak ditemukan.';
                $statusCode = 404;
            } elseif ($e instanceof \Illuminate\Database\QueryException) {
                // Handle duplicate entry (MySQL error 1062, SQLState 23000)
                if ($e->getCode() == 23000 || str_contains($e->getMessage(), '1062')) {
                    $message = 'Data tersebut sudah ada di sistem (duplikat).';
                    $statusCode = 409;
                } else {
                    $message = 'Terjadi kesalahan pada database.';
                }
            }

            // Untuk error 404, arahkan ke home jika tidak ada referer
            if ($statusCode === 404) {
                if ($request->header('referer') && str_contains($request->header('referer'), $request->getHost())) {
                    return redirect()->back()->with('error', $message);
                }
                return redirect()->route('home')->with('error', $message);
            }

            // Untuk error lainnya, coba redirect back, jika gagal ke home
            try {
                return redirect()->back()->with('error', $message);
            } catch (\Exception $ex) {
                return redirect()->route('home')->with('error', $message);
            }
        });
    })->create();
