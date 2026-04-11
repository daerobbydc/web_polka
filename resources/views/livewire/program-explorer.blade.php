<?php

use Livewire\Volt\Component;
use App\Models\Program;

new class extends Component {
    public $programs;
    public $activeSlug = '';

    public function mount()
    {
        $this->programs = Program::with([
                'lecturers' => function($query) {
                    $query->where('is_active', true)->orderBy('name');
                },
                'galleries'
            ])
            ->where('is_active', true)
            ->orderBy('name')
            ->get();

        if ($this->programs->isNotEmpty()) {
            $this->activeSlug = $this->programs->first()->slug;
        }
    }

    public function setActive($slug)
    {
        $this->activeSlug = $slug;
    }
}; ?>

<div x-data="{ 
    activeTab: '{{ $activeSlug }}',
    modalOpen: false,
    modalUrl: '',
    modalType: '',
    openModal(url, type) {
        this.modalUrl = url;
        this.modalType = type;
        this.modalOpen = true;
        if(type === 'video') {
            this.$nextTick(() => this.$refs.modalVideo.play());
        }
    },
    closeModal() {
        this.modalOpen = false;
        if(this.modalType === 'video') {
            this.$refs.modalVideo.pause();
        }
    }
}">
    @if($programs->count() > 0)
        {{-- Modern Tab Navigation --}}
        <div class="mb-20 flex flex-wrap justify-center items-center gap-3 reveal">
            @foreach($programs as $program)
                <button 
                    @click="activeTab = '{{ $program->slug }}'"
                    class="group relative px-8 py-4 rounded-2xl text-xs font-black transition-all duration-500"
                    :class="activeTab === '{{ $program->slug }}' ? 'text-white' : 'text-slate-400 hover:text-slate-900 bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-200'"
                >
                    {{-- Background for Active State --}}
                    <div class="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl transition-all duration-500 shadow-xl shadow-blue-600/30 pointer-events-none"
                         :class="activeTab === '{{ $program->slug }}' ? 'opacity-100 scale-100' : 'scale-90 opacity-0'"></div>
                    
                    <span class="relative z-10 uppercase tracking-[0.2em]">{{ $program->name }}</span>
                </button>
            @endforeach
        </div>

        {{-- Tab Panels Container --}}
        <div class="relative">
            @foreach($programs as $program)
            <div 
                x-show="activeTab === '{{ $program->slug }}'"
                x-transition:enter="transition ease-out duration-500"
                x-transition:enter-start="opacity-0 translate-y-8"
                x-transition:enter-end="opacity-100 translate-y-0"
                class="program-panel"
                style="display: none;"
            >
                <div class="flex flex-col lg:flex-row items-start gap-12 xl:gap-20">
                    {{-- Visual Side (Left) --}}
                    <div class="w-full lg:w-[25%] md:flex md:justify-center lg:block">
                        <div class="relative group max-w-sm">
                            <div class="relative z-10 rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-2xl shadow-blue-900/10 border-8 border-white">
                                @if($program->image)
                                    <img src="{{ asset('storage/' . $program->image) }}" alt="{{ $program->name }}" class="w-full h-full object-cover">
                                @else
                                    <div class="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                                        <span class="text-6xl opacity-20">🎓</span>
                                    </div>
                                @endif
                            </div>
                            {{-- Year Badge --}}
                            <div class="absolute -bottom-6 -right-4 z-20 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-xl ring-4 ring-white">
                                <div class="font-black text-2xl leading-none">{{ $program->duration_years }} <span class="text-[10px] uppercase tracking-tighter opacity-80 pl-1">Thn</span></div>
                            </div>
                        </div>
                    </div>

                    {{-- Content Side (Right) --}}
                    <div class="w-full lg:w-[75%]">
                        <div class="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
                            <div class="flex-1">
                                <div class="inline-flex items-center gap-3 px-3 py-1 bg-blue-50 rounded-full border border-blue-100 mb-6">
                                    <span class="text-blue-600 font-black uppercase tracking-[0.2em] text-[9px]">{{ $program->degree }}</span>
                                </div>
                                <h3 class="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
                                    {{ $program->name }}
                                </h3>
                                <div class="text-slate-500 text-base leading-relaxed max-w-3xl font-medium">
                                    {!! $program->description !!}
                                </div>
                            </div>
                        </div>

                        {{-- Premium Lecturer Cards --}}
                        @if($program->lecturers->isNotEmpty())
                        <div class="mb-16">
                            <h4 class="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                                <span class="w-12 h-0.5 bg-blue-600/30 rounded-full"></span>
                                Dosen Pengajar
                            </h4>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                @foreach($program->lecturers as $lecturer)
                                <div class="group/lecturer bg-white rounded-[2.5rem] p-8 flex items-center gap-8 border border-slate-100 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_60px_rgba(37,99,235,0.15)]">
                                    <div class="absolute -top-12 -right-12 w-32 h-32 bg-blue-50 rounded-full group-hover/lecturer:scale-125 transition-transform duration-700"></div>
                                    
                                    <div class="relative shrink-0">
                                        <div class="w-28 h-28 rounded-full overflow-hidden border-4 border-slate-50 group-hover/lecturer:border-blue-100 transition-all p-1.5 bg-slate-100 shadow-inner">
                                            <img src="{{ $lecturer->photo_url }}" alt="{{ $lecturer->name }}" class="w-full h-full rounded-full object-cover bg-white">
                                        </div>
                                        <div class="absolute bottom-2 right-2 w-6 h-6 bg-blue-500 border-4 border-white rounded-full z-10 shadow-lg group-hover/lecturer:scale-110 transition-transform"></div>
                                    </div>

                                    <div class="flex-1 min-w-0 relative z-10">
                                        <h5 class="text-xl font-black text-slate-900 truncate leading-tight mb-1 group-hover/lecturer:text-blue-600 transition-colors">{{ $lecturer->name }}</h5>
                                        <p class="text-xs text-slate-400 font-black uppercase tracking-widest mb-5">{{ $lecturer->position ?: 'Lektor' }}</p>
                                        
                                        <div class="inline-flex items-center px-4 py-2 bg-blue-50 rounded-xl border border-blue-100 mb-6 max-w-full overflow-hidden">
                                            <p class="text-[10px] text-blue-600 font-black truncate">{{ $lecturer->education ?: 'S2 Informatika | S1 Komputer' }}</p>
                                        </div>

                                        <div class="flex gap-3">
                                            <a href="mailto:{{ $lecturer->email }}" class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                            </a>
                                            <a href="#" class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                @endforeach
                            </div>
                        </div>
                        @endif

                        {{-- Program Activities Gallery --}}
                        @if($program->galleries->count() > 0)
                        <div class="mb-20">
                            <h4 class="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                                <span class="w-12 h-0.5 bg-indigo-600/30 rounded-full"></span>
                                Galeri Kegiatan {{ $program->name }}
                            </h4>
                            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                @foreach($program->galleries as $gallery)
                                <div @click="openModal('{{ $gallery->file_url }}', '{{ $gallery->type }}')" 
                                     class="group relative overflow-hidden rounded-[1.5rem] cursor-pointer hover:shadow-2xl transition-all duration-500 {{ $loop->index % 3 == 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square' }}">
                                    
                                    @if($gallery->type == 'image')
                                        <img src="{{ $gallery->file_url }}" alt="{{ $gallery->title }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                                    @else
                                        <div class="w-full h-full bg-slate-900 relative">
                                            <video src="{{ $gallery->file_url }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"></video>
                                            <div class="absolute inset-0 flex items-center justify-center">
                                                <div class="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-125 transition-transform">
                                                    <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                                                </div>
                                            </div>
                                        </div>
                                    @endif

                                    <div class="absolute inset-0 bg-gradient-to-t from-blue-600/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                                        <span class="text-[10px] font-black text-white uppercase tracking-widest">{{ $gallery->title ?: 'Dokumentasi Prodi' }}</span>
                                    </div>
                                </div>
                                @endforeach
                            </div>
                        </div>
                        @endif

                        {{-- Secondary Details --}}
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-12 border-t border-slate-100">
                            <div class="space-y-4">
                                <h4 class="text-slate-900 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
                                    <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                                    Materi Unggulan
                                </h4>
                                <div class="text-slate-500 text-sm leading-relaxed prose prose-slate max-w-none">
                                    {!! $program->curriculum !!}
                                </div>
                            </div>
                            <div class="space-y-4">
                                <h4 class="text-slate-900 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
                                    <span class="w-2 h-2 rounded-full bg-indigo-600"></span>
                                    Prospek Karir
                                </h4>
                                <div class="text-slate-500 text-sm leading-relaxed prose prose-slate max-w-none">
                                    {!! $program->career_prospects !!}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            @endforeach
        </div>

        {{-- Gallery Modal Lightbox --}}
        <div x-show="modalOpen" 
             x-transition:enter="transition ease-out duration-300"
             x-transition:enter-start="opacity-0"
             x-transition:enter-end="opacity-100"
             x-transition:leave="transition ease-in duration-200"
             x-transition:leave-start="opacity-100"
             x-transition:leave-end="opacity-0"
             class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
             style="display: none;">
            <div class="absolute inset-0 bg-slate-900/90 backdrop-blur-xl" @click="closeModal()"></div>
            <div class="relative z-10 max-w-5xl w-full h-[80vh] flex items-center justify-center bg-transparent rounded-[2rem] overflow-hidden group">
                <template x-if="modalType === 'image'">
                    <img :src="modalUrl" class="w-full h-full object-contain">
                </template>
                <template x-if="modalType === 'video'">
                    <video x-ref="modalVideo" :src="modalUrl" controls class="w-full h-full object-contain"></video>
                </template>
                
                {{-- Close Button --}}
                <button @click="closeModal()" class="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-red-600 transition-all z-20">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
        </div>
    @else
        <div class="text-center py-32 bg-slate-50 rounded-[4rem] border border-slate-100 reveal">
            <div class="text-9xl mb-8 opacity-20">📚</div>
            <h3 class="text-3xl font-bold text-slate-900 mb-4">Belum Ada Program Studi</h3>
            <p class="text-slate-500 max-w-sm mx-auto">Informasi program studi sedang kami siapkan.</p>
        </div>
    @endif
</div>
