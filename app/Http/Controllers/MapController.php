<?php

namespace App\Http\Controllers;

use App\Models\Facility;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MapController extends Controller
{
    public function index()
    {
        $facilities = Facility::active()->whereNotNull('latitude')->whereNotNull('longitude')->get();
        
        // Get settings for SEO
        $settings = Setting::pluck('value', 'key')->toArray();
        
        return Inertia::render('Map', [
            'facilities' => $facilities,
            'settings' => $settings,
        ]);
    }
}
