@extends('layouts.app')

@section('title', 'Akademik - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

@section('content')
    {{-- Header Section --}}
    <section class="relative pt-8 pb-20 md:pt-12 md:pb-28 bg-gradient-hero overflow-hidden">
        <div class="absolute inset-0 bg-grid-pattern opacity-20"></div>

        {{-- Decorative Blobs --}}
        <div class="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
        <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>

        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {{-- Breadcrumbs --}}
            <div class="reveal">
                <x-breadcrumbs :links="[
            ['title' => 'Akademik', 'url' => '#']
        ]" />
            </div>

            <div class="text-center mt-12 reveal">
                <span
                    class="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                    📚 Informasi Akademik
                </span>
                <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
                    Akademik</h1>
                <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                    Pusat kendali informasi akademik, kalender perkuliahan, dan pengumuman penting mahasiswa.
                </p>
            </div>
        </div>
    </section>

    {{-- Tabs Section --}}
    <section class="py-24 bg-white relative overflow-hidden" x-data="{ activeTab: 'calendar' }">
        {{-- Background accents --}}
        <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div class="absolute bottom-0 left-0 w-1/3 h-1/3 bg-red-500/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {{-- Tab Navigation --}}
            <div class="flex flex-col items-center mb-16">
                <div
                    class="inline-flex p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
                    <button @click="activeTab = 'calendar'"
                        :class="activeTab === 'calendar' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'"
                        class="px-8 py-3.5 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Kalender Akademik
                    </button>
                    <button @click="activeTab = 'announcements'"
                        :class="activeTab === 'announcements' ? 'bg-white dark:bg-slate-800 text-red-500 shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'"
                        class="px-8 py-3.5 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        Pengumuman
                    </button>
                </div>
            </div>

            {{-- Tab Content: Calendar --}}
            <div x-show="activeTab === 'calendar'" x-transition:enter="transition ease-out duration-500"
                x-transition:enter-start="opacity-0 translate-y-8" x-transition:enter-end="opacity-100 translate-y-0"
                class="space-y-12">
                <div class="text-center md:text-left">
                    <h4 class="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Timeline Pendidikan
                    </h4>
                    <h2 class="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Kalender Akademik</h2>
                </div>
                <livewire:academic-calendar />
            </div>

            {{-- Tab Content: Announcements --}}
            <div x-show="activeTab === 'announcements'" x-transition:enter="transition ease-out duration-500"
                x-transition:enter-start="opacity-0 translate-y-8" x-transition:enter-end="opacity-100 translate-y-0"
                x-cloak class="space-y-12">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div class="text-center md:text-left">
                        <h4 class="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Informasi Terbaru
                        </h4>
                        <h2 class="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Pengumuman Terkini</h2>
                    </div>
                    <a href="{{ url('/news') }}"
                        class="inline-flex items-center mx-auto md:mx-0 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors">
                        Lihat Semua Pengumuman
                        <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
                <livewire:announcements-grid />
            </div>
        </div>
    </section>


@endsection