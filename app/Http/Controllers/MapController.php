<?php

namespace App\Http\Controllers;

use App\Models\Facility;
use App\Models\Setting;
use Illuminate\Http\Request;

class MapController extends Controller
{
    public function index()
    {
        $facilities = Facility::active()->whereNotNull('latitude')->whereNotNull('longitude')->get();
        
        // Get settings for SEO
        $settings = Setting::pluck('value', 'key')->toArray();
        
        return view('pages.map', compact('facilities', 'settings'));
    }
}
