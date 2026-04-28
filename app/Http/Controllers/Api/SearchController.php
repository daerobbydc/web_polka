<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Models\Page;
use App\Models\Lecturer;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        $query = $request->get('q');
        
        if (strlen($query) < 2) {
            return response()->json([]);
        }

        $news = News::where('title', 'like', "%$query%")
            ->where('is_published', true)
            ->limit(5)
            ->get(['title', 'slug', 'image'])
            ->map(function($item) {
                $item->type = 'Berita';
                $item->url = url('/news/' . $item->slug);
                return $item;
            });

        $pages = Page::where('title', 'like', "%$query%")
            ->limit(5)
            ->get(['title', 'slug'])
            ->map(function($item) {
                $item->type = 'Halaman';
                $item->url = url('/' . $item->slug);
                return $item;
            });

        $lecturers = Lecturer::where('name', 'like', "%$query%")
            ->limit(5)
            ->get(['name', 'photo'])
            ->map(function($item) {
                $item->title = $item->name;
                $item->image = $item->photo;
                $item->type = 'Dosen';
                $item->url = url('/profil#dosen'); // Adjust if there's a specific lecturer page
                return $item;
            });

        return response()->json([
            'results' => $news->concat($pages)->concat($lecturers)
        ]);
    }
}
