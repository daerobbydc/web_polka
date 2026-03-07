<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SanitizeInputMiddleware
{
    /**
     * Fields that should not be sanitized (passwords, tokens, etc.)
     */
    protected array $except = [
        'password',
        'password_confirmation',
        'current_password',
        'token',
        'api_token',
        'content',
        'description',
        'curriculum',
        'career_prospects',
        'history',
        'vision',
        'mission',
        'excerpt',
    ];

    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $this->sanitizeInput($request);

        return $next($request);
    }

    /**
     * Sanitize input data
     */
    protected function sanitizeInput(Request $request): void
    {
        $input = $request->all();

        foreach ($input as $key => $value) {
            if ($this->shouldSkipSanitization($key)) {
                continue;
            }

            if (is_string($value)) {
                $request->merge([$key => $this->sanitizeString($value)]);
            } elseif (is_array($value)) {
                $request->merge([$key => $this->sanitizeArray($value)]);
            }
        }
    }

    /**
     * Check if a field should skip sanitization
     */
    protected function shouldSkipSanitization(string $key): bool
    {
        return in_array($key, $this->except);
    }

    /**
     * Sanitize a string value
     */
    protected function sanitizeString(string $value): string
    {
        // Trim whitespace
        $value = trim($value);

        // Remove null bytes
        $value = str_replace("\0", '', $value);

        // Remove control characters except newlines and tabs
        $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $value);

        // Encode special HTML characters (but preserve for rich text fields)
        $value = htmlspecialchars($value, ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return $value;
    }

    /**
     * Sanitize an array recursively
     */
    protected function sanitizeArray(array $array): array
    {
        $sanitized = [];

        foreach ($array as $key => $value) {
            if (is_string($value)) {
                $sanitized[$key] = $this->sanitizeString($value);
            } elseif (is_array($value)) {
                $sanitized[$key] = $this->sanitizeArray($value);
            } else {
                $sanitized[$key] = $value;
            }
        }

        return $sanitized;
    }
}
