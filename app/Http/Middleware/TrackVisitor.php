<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class TrackVisitor
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // 1. Basic Exclusions (Admin, API, Non-GET, AJAX)
        if ($request->is('admin*') || $request->is('api*') || !$request->isMethod('get') || $request->ajax()) {
            return $response;
        }

        $userAgent = $request->userAgent();

        // 2. Advanced Bot Filtering
        $bots = [
            'bot', 'crawler', 'spider', 'slurp', 'search', 'facebookexternalhit', 
            'googlebot', 'bingbot', 'yandexbot', 'baiduspider', 'twitterbot', 
            'linkedinbot', 'vocusbot', 'ia_archiver', 'semrushbot', 'ahrefsbot'
        ];
        
        foreach ($bots as $bot) {
            if (stripos($userAgent, $bot) !== false) {
                return $response;
            }
        }

        // 3. IP Anonymization (Privacy Compliance)
        $ip = $request->ip();
        if ($ip) {
            if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
                // 192.168.1.123 -> 192.168.1.0
                $ipSegments = explode('.', $ip);
                $ipSegments[3] = '0';
                $ip = implode('.', $ipSegments);
            } elseif (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6)) {
                // 2001:0db8:85a3:0000:0000:8a2e:0370:7334 -> 2001:db8:85a3::
                $ip = substr(bin2hex(inet_pton($ip)), 0, 16);
                $ip = inet_ntop(hex2bin(str_pad($ip, 32, '0', STR_PAD_RIGHT)));
            }
        }
        
        // 4. Device detection logic
        $deviceType = 'Desktop';
        if (preg_match('/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i', $userAgent)) {
            $deviceType = 'Mobile';
        } elseif (preg_match('/tablet|ipad|playbook|silk/i', $userAgent)) {
            $deviceType = 'Tablet';
        }

        // 5. Browser detection logic
        $browser = 'Other';
        if (stripos($userAgent, 'Firefox') !== false) $browser = 'Firefox';
        elseif (stripos($userAgent, 'Chrome') !== false) $browser = 'Chrome';
        elseif (stripos($userAgent, 'Safari') !== false) $browser = 'Safari';
        elseif (stripos($userAgent, 'Edge') !== false) $browser = 'Edge';
        elseif (stripos($userAgent, 'Opera') !== false || stripos($userAgent, 'OPR') !== false) $browser = 'Opera';

        // 6. Platform detection logic
        $platform = 'Other';
        if (stripos($userAgent, 'Windows') !== false) $platform = 'Windows';
        elseif (stripos($userAgent, 'Android') !== false) $platform = 'Android';
        elseif (stripos($userAgent, 'iPhone') !== false || stripos($userAgent, 'iPad') !== false) $platform = 'iOS';
        elseif (stripos($userAgent, 'Macintosh') !== false) $platform = 'Mac';
        elseif (stripos($userAgent, 'Linux') !== false) $platform = 'Linux';

        try {
            \App\Jobs\LogVisitor::dispatch([
                'ip_address' => $ip,
                'user_agent' => $userAgent,
                'url' => $request->fullUrl(),
                'referer' => $request->headers->get('referer'),
                'session_id' => session()->getId(),
                'device_type' => $deviceType,
                'browser' => $browser,
                'platform' => $platform,
            ]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Visitor tracking dispatch error: ' . $e->getMessage());
        }

        return $response;
    }
}
