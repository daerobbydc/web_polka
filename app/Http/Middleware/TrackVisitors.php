<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class TrackVisitors
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Only track successful frontend GET requests
        if ($request->isMethod('GET') && !$request->ajax() && !str_contains($request->url(), '/admin') && !str_contains($request->url(), '/api')) {
            try {
                $userAgent = $request->header('User-Agent');
                $ip = $request->ip();
                
                // Simple Device Detection
                $deviceType = 'desktop';
                if (preg_match('/(tablet|ipad|playbook)|(android(?!.*mobi))/i', $userAgent)) {
                    $deviceType = 'tablet';
                } elseif (preg_match('/(up.browser|up.link|mmp|symbian|smartphone|midp|wap|phone|android|iemobile)/i', $userAgent)) {
                    $deviceType = 'mobile';
                }

                // Simple Platform Detection
                $platform = 'Unknown';
                if (preg_match('/windows|win32/i', $userAgent)) $platform = 'Windows';
                elseif (preg_match('/macintosh|mac os x/i', $userAgent)) $platform = 'macOS';
                elseif (preg_match('/linux/i', $userAgent)) $platform = 'Linux';
                elseif (preg_match('/android/i', $userAgent)) $platform = 'Android';
                elseif (preg_match('/iphone|ipad|ipod/i', $userAgent)) $platform = 'iOS';

                // Simple Browser Detection
                $browser = 'Unknown';
                if (preg_match('/msie/i', $userAgent) && !preg_match('/opera/i', $userAgent)) $browser = 'Internet Explorer';
                elseif (preg_match('/firefox/i', $userAgent)) $browser = 'Firefox';
                elseif (preg_match('/chrome/i', $userAgent)) $browser = 'Chrome';
                elseif (preg_match('/safari/i', $userAgent)) $browser = 'Safari';
                elseif (preg_match('/opera/i', $userAgent)) $browser = 'Opera';
                elseif (preg_match('/netscape/i', $userAgent)) $browser = 'Netscape';

                // Geolocation (using a free API - might be limited/slow in local)
                $city = $country = null;
                $lat = $lon = null;
                
                if ($ip !== '127.0.0.1' && $ip !== '::1') {
                    // Cache the geolocation per IP to avoid hitting API limit
                    $geoData = \Illuminate\Support\Facades\Cache::remember('geo_ip_' . $ip, 86400, function() use ($ip) {
                        try {
                            $response = file_get_contents("http://ip-api.com/json/{$ip}?fields=status,country,city,lat,lon");
                            return json_decode($response, true);
                        } catch (\Exception $e) {
                            return null;
                        }
                    });

                    if ($geoData && $geoData['status'] === 'success') {
                        $city = $geoData['city'];
                        $country = $geoData['country'];
                        $lat = $geoData['lat'];
                        $lon = $geoData['lon'];
                    }
                }

                \App\Models\VisitorLog::create([
                    'ip_address' => $ip,
                    'user_agent' => $userAgent,
                    'device_type' => $deviceType,
                    'platform' => $platform,
                    'browser' => $browser,
                    'city' => $city,
                    'country' => $country,
                    'latitude' => $lat,
                    'longitude' => $lon,
                    'url' => $request->fullUrl(),
                    'session_id' => $request->session()->getId(),
                ]);
            } catch (\Exception $e) {
                // Silently fail to not break the page load
                \Illuminate\Support\Facades\Log::error('Visitor Tracking Error: ' . $e->getMessage());
            }
        }

        return $response;
    }
}
