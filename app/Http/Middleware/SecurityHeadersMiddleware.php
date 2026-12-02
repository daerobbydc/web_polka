<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeadersMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Prevent clickjacking attacks
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // Modern OWASP recommendation: disable legacy X-XSS-Protection filter in favor of CSP
        $response->headers->set('X-XSS-Protection', '0');

        // Prevent MIME type sniffing
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // Modern Referrer Policy
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');

        // Permissions Policy (allow self geolocation for campus map)
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self)');

        // Cross-Origin Opener Policy for auth popups
        $response->headers->set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

        // Strict Transport Security (HSTS) - only in production
        if (app()->environment('production')) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
        }

        // Content Security Policy
        $csp = "default-src 'self'; ";
        
        $allowedDomains = "https://polka.ac.id https://www.polka.ac.id";
        $scriptSrc = "'self' 'unsafe-inline' 'unsafe-eval' $allowedDomains https://www.googletagmanager.com https://www.google-analytics.com https://cdn.jsdelivr.net https://unpkg.com https://cdnjs.cloudflare.com";
        $styleSrc = "'self' 'unsafe-inline' $allowedDomains https://fonts.googleapis.com https://cdn.jsdelivr.net https://unpkg.com https://cdnjs.cloudflare.com";
        $connectSrc = "'self' $allowedDomains https://www.google-analytics.com https://cdn.jsdelivr.net https://unpkg.com https://server.arcgisonline.com https://tile.openstreetmap.org https://placehold.co";
        $fontSrc = "'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com";
        $imgSrc = "'self' data: https: blob: $allowedDomains https://placehold.co https://server.arcgisonline.com https://tile.openstreetmap.org";
        
        // Allow Vite dev server in local environment
        if (app()->environment('local')) {
            $scriptSrc .= " http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
            $styleSrc .= " http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
            $connectSrc .= " ws://localhost:5173 ws://127.0.0.1:5173 ws://[::1]:5173 http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
            $imgSrc .= " http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
        }
        
        $csp .= "script-src $scriptSrc; ";
        $csp .= "style-src $styleSrc; ";
        $csp .= "font-src $fontSrc; ";
        $csp .= "img-src $imgSrc; ";
        $csp .= "connect-src $connectSrc; ";
        $csp .= "manifest-src 'self' $allowedDomains; ";
        $csp .= "worker-src 'self' blob:; ";
        $csp .= "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com https://maps.google.com; ";
        $csp .= "frame-ancestors 'self'; ";
        $csp .= "form-action 'self';";
        
        $response->headers->set('Content-Security-Policy', $csp);

        // Remove server signature information
        $response->headers->remove('X-Powered-By');
        $response->headers->remove('Server');

        return $response;
    }
}
