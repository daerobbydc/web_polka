<?php

namespace App\Http\Controllers;

use App\Models\News;
use App\Models\Program;
use App\Models\Page;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $news = News::where('is_published', true)->orderBy('updated_at', 'desc')->get();
        $programs = Program::where('is_active', true)->orderBy('updated_at', 'desc')->get();
        $pages = Page::where('status', 'published')->orderBy('updated_at', 'desc')->get();

        return response()->view('sitemap', [
            'news' => $news,
            'programs' => $programs,
            'pages' => $pages,
        ])->header('Content-Type', 'text/xml');
    }
}
