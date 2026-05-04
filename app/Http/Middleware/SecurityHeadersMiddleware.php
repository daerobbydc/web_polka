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
        // Bypass strict security headers in local development for better DX (Vite HMR, Livewire, etc.)
        if (app()->environment('local')) {
            return $next($request);
        }

        $response = $next($request);

        // Prevent clickjacking attacks
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // XSS Protection
        $response->headers->set('X-XSS-Protection', '1; mode=block');

        // Prevent MIME type sniffing
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // Referrer Policy
        $response->headers->set('Referrer-Policy', 'no-referrer-when-downgrade');

        // Permissions Policy (formerly Feature Policy)
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        // Strict Transport Security (HSTS) - only in production
        if (app()->environment('production')) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        // Content Security Policy
        $csp = "default-src 'self'; ";
        
        $allowedDomains = "https://polka.ac.id https://www.polka.ac.id";
        $scriptSrc = "'self' 'unsafe-inline' 'unsafe-eval' $allowedDomains https://www.googletagmanager.com https://www.google-analytics.com https://cdn.jsdelivr.net https://unpkg.com https://cdnjs.cloudflare.com";
        $styleSrc = "'self' 'unsafe-inline' $allowedDomains https://fonts.googleapis.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com";
        $connectSrc = "'self' $allowedDomains https://www.google-analytics.com https://cdn.jsdelivr.net https://unpkg.com https://placehold.co";
        
        $imgSrc = "'self' data: https: blob: $allowedDomains https://placehold.co";
        
        // Allow Vite dev server in local environment
        if (app()->environment('local')) {
            $scriptSrc .= " http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
            $styleSrc .= " http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
            $connectSrc .= " ws://localhost:5173 ws://127.0.0.1:5173 ws://[::1]:5173 http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
            $imgSrc .= " http://localhost:5173 http://127.0.0.1:5173 http://[::1]:5173";
        }
        
        $csp .= "script-src $scriptSrc; ";
        $csp .= "style-src $styleSrc; ";
        $csp .= "font-src 'self' data: https://fonts.gstatic.com; ";
        $csp .= "img-src $imgSrc; ";
        $csp .= "connect-src $connectSrc; ";
        $csp .= "manifest-src 'self' $allowedDomains; ";
        $csp .= "worker-src 'self' blob:; ";
        $csp .= "frame-src 'self' https://www.youtube.com https://www.google.com; ";
        $csp .= "frame-ancestors 'self'; ";
        $csp .= "form-action 'self';";
        
        $response->headers->set('Content-Security-Policy', $csp);

        // Remove server information
        $response->headers->remove('X-Powered-By');
        $response->headers->remove('Server');

        return $response;
    }
}
