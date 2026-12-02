<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'roles' => $request->user()->roles?->pluck('name'),
                ] : null,
            ],
            'settings' => \Inertia\Inertia::always(fn () => \App\Models\Setting::allAsArray()),
            'menus' => \Inertia\Inertia::always(function () {
                $menus = \App\Models\Menu::whereNull('parent_id')
                    ->with(['children' => fn ($q) => $q->orderBy('order')])
                    ->orderBy('order')
                    ->get();

                $programMenu = $menus->first(fn ($m) => trim((string) $m->url, '/') === 'program-studi');
                if ($programMenu) {
                    $activePrograms = \App\Models\Program::where('is_active', true)
                        ->orderBy('name')
                        ->get(['id', 'name', 'slug', 'degree']);

                    if ($activePrograms->isNotEmpty()) {
                        $existingChildren = $programMenu->children ?? collect();
                        $dynamicChildren = $activePrograms->map(fn ($prog) => (object) [
                            'id' => 'program-' . $prog->id,
                            'name' => $prog->name,
                            'url' => '/program-studi/' . $prog->slug,
                        ]);

                        $dynamicUrls = $dynamicChildren->pluck('url')->all();
                        $merged = $dynamicChildren->merge(
                            $existingChildren->reject(fn ($c) => in_array($c->url, $dynamicUrls, true))
                        )->values();

                        $programMenu->setRelation('children', $merged);
                    }
                }

                return $menus;
            }),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'status' => fn () => $request->session()->get('status'),
            ],
            'adminNotifications' => fn () => ($request->user() && $request->is('admin*')) ? [
                'unreadContacts' => \App\Models\Contact::where('is_read', false)->count(),
                'openTickets' => \App\Models\Ticket::where('status', \App\Models\Ticket::STATUS_OPEN)->count(),
            ] : null,
        ];
    }
}
