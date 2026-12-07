<?php

namespace App\Jobs;

use App\Models\VisitorLog;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class ProcessVisitorLog implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected array $data;

    /**
     * Create a new job instance.
     */
    public function __construct(array $data)
    {
        $this->data = $data;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $ip = $this->data['ip_address'];
        $city = $country = null;
        $lat = $lon = null;
        
        if ($ip !== '127.0.0.1' && $ip !== '::1') {
            // Cache the geolocation per IP to avoid hitting API limit
            $geoData = Cache::remember('geo_ip_' . $ip, 86400, function() use ($ip) {
                try {
                    $response = Http::timeout(2)->get("http://ip-api.com/json/{$ip}?fields=status,country,city,lat,lon");
                    return $response->successful() ? $response->json() : null;
                } catch (\Exception $e) {
                    return null;
                }
            });

            if ($geoData && isset($geoData['status']) && $geoData['status'] === 'success') {
                $city = $geoData['city'];
                $country = $geoData['country'];
                $lat = $geoData['lat'];
                $lon = $geoData['lon'];
            }
        }

        VisitorLog::create([
            'ip_address' => $ip,
            'user_agent' => $this->data['user_agent'],
            'device_type' => $this->data['device_type'],
            'platform' => $this->data['platform'],
            'browser' => $this->data['browser'],
            'city' => $city,
            'country' => $country,
            'latitude' => $lat,
            'longitude' => $lon,
            'url' => $this->data['url'],
            'session_id' => $this->data['session_id'],
        ]);
    }
}
