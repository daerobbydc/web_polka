<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AuditLogMiddleware
{
    /**
     * Actions that should be logged
     */
    protected array $loggableMethods = ['POST', 'PUT', 'PATCH', 'DELETE'];

    /**
     * Routes to exclude from logging
     */
    protected array $excludedRoutes = ['login', 'logout'];

    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Only log if user is authenticated
        if (Auth::check()) {
            $this->logRequest($request, $response);
        }

        return $response;
    }

    /**
     * Log the request details
     */
    protected function logRequest(Request $request, Response $response): void
    {
        $method = $request->getMethod();
        
        // Only log specific HTTP methods
        if (!in_array($method, $this->loggableMethods)) {
            return;
        }

        // Skip excluded routes
        if ($request->route() && in_array($request->route()->getName(), $this->excludedRoutes)) {
            return;
        }

        $user = Auth::user();
        $routeName = $request->route() ? $request->route()->getName() : 'unknown';
        
        // Determine action and model from route name
        $action = 'performed action';
        $modelType = null;
        
        if (str_contains($routeName, 'store')) $action = 'created';
        elseif (str_contains($routeName, 'update')) $action = 'updated';
        elseif (str_contains($routeName, 'destroy')) $action = 'deleted';

        // Extract model type from route name (e.g. admin.news.update -> News)
        $parts = explode('.', $routeName);
        if (count($parts) >= 2) {
            $modelType = ucfirst($parts[1]);
        }

        $modelId = null;
        if ($request->route()) {
            $params = $request->route()->parameters();
            $firstParam = current($params);
            if (is_numeric($firstParam)) {
                $modelId = $firstParam;
            }
        }

        \App\Models\AuditLog::create([
            'user_id' => $user->id,
            'user_email' => $user->email,
            'user_role' => $user->role ?? 'unknown',
            'method' => $method,
            'url' => $request->fullUrl(),
            'action' => $action,
            'model_type' => $modelType,
            'model_id' => $modelId,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'status_code' => $response->getStatusCode(),
            'new_values' => $method !== 'DELETE' ? $request->except(['password', 'password_confirmation', '_token', '_method']) : null,
        ]);

        // Also keep file logging for redundancy
        $logData = [
            'user_id' => $user->id,
            'method' => $method,
            'url' => $request->fullUrl(),
            'status_code' => $response->getStatusCode(),
        ];

        if ($this->isSensitiveAction($request)) {
            Log::channel('audit')->warning('Sensitive admin action performed', $logData);
        } else {
            Log::channel('audit')->info('Admin action performed', $logData);
        }
    }

    /**
     * Check if the action is sensitive
     */
    protected function isSensitiveAction(Request $request): bool
    {
        $sensitiveKeywords = ['delete', 'destroy', 'remove', 'password', 'setting'];
        $routeName = strtolower($request->route()->getName() ?? '');
        
        foreach ($sensitiveKeywords as $keyword) {
            if (str_contains($routeName, $keyword)) {
                return true;
            }
        }

        return false;
    }
}
