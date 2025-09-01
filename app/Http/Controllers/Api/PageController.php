<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\Request;

class PageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $pages = Page::published()
            ->where('is_homepage', false) // Exclude homepage from general listing
            ->orderBy('sort_order')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($pages);
    }

    /**
     * Display the specified resource.
     */
    public function show($slug)
    {
        $page = Page::where('slug', $slug)->first();

        if (!$page || $page->status !== 'published') {
            abort(404);
        }

        return response()->json($page);
    }

    /**
     * Get homepage content.
     */
    public function homepage()
    {
        $page = Page::published()
            ->homepage()
            ->first();

        if (!$page) {
            // Return default homepage if no homepage is set
            $page = Page::published()
                ->where('slug', 'beranda')
                ->orWhere('slug', 'tentang-politeknik-krakatau')
                ->first();
        }

        if (!$page) {
            return response()->json(['message' => 'Homepage not found'], 404);
        }

        return response()->json($page);
    }

}