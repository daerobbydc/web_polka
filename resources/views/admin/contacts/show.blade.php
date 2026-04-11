@extends('admin.layout')

@section('title', 'Detail Pesan - Politeknik Krakatau')
@section('page-title', 'Detail Pesan')

@section('content')
<div class="max-w-4xl mx-auto">
    <!-- Back Navigation -->
    <div class="mb-6 flex items-center justify-between">
        <a href="{{ route('admin.contacts.index') }}" class="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors font-bold text-sm">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            KEMBALI KE DAFTAR
        </a>
        
        <div class="flex items-center space-x-2">
            @if(!$contact->is_read)
                <form method="POST" action="{{ route('admin.contacts.update', $contact) }}" class="inline">
                    @csrf
                    @method('PUT')
                    <input type="hidden" name="is_read" value="1">
                    <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold text-sm shadow-lg shadow-blue-200">
                        TANDAI DIBACA
                    </button>
                </form>
            @endif
            <form method="POST" action="{{ route('admin.contacts.destroy', $contact) }}" class="inline" onsubmit="return confirm('Hapus pesan ini secara permanen?')">
                @csrf
                @method('DELETE')
                <button type="submit" class="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </form>
        </div>
    </div>

    <!-- Main Message Card -->
    <div class="card-premium overflow-hidden !p-0 mb-8">
        <!-- Message Header -->
        <div class="p-8 border-b border-slate-100 bg-slate-50/50">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="flex items-center">
                    <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-black text-white text-2xl shadow-lg border-4 border-white">
                        {{ substr($contact->first_name, 0, 1) }}
                    </div>
                    <div class="ml-5">
                        <h2 class="text-2xl font-black text-slate-800">{{ $contact->first_name }} {{ $contact->last_name }}</h2>
                        <div class="flex flex-wrap gap-2 mt-1">
                            <span class="text-sm font-medium text-slate-500 flex items-center">
                                <svg class="w-4 h-4 mr-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                                {{ $contact->email }}
                            </span>
                            @if($contact->phone)
                                <span class="text-sm font-medium text-slate-500 flex items-center before:content-['•'] before:mr-2 before:opacity-30">
                                    <svg class="w-4 h-4 mr-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                    </svg>
                                    {{ $contact->phone }}
                                </span>
                            @endif
                        </div>
                    </div>
                </div>
                
                <div class="text-right">
                    <p class="text-[11px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">Diterima Pada</p>
                    <p class="text-sm font-bold text-slate-600">{{ $contact->created_at->format('d M Y, H:i') }}</p>
                    <p class="text-[10px] font-medium text-slate-400 mt-0.5">{{ $contact->created_at->diffForHumans() }}</p>
                </div>
            </div>
        </div>

        <!-- Subject Badge Area -->
        <div class="px-8 py-4 bg-white flex items-center border-b border-slate-50">
            <span class="text-[11px] font-black text-slate-400 uppercase tracking-widest mr-4">PERIHAL</span>
            <span class="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100 italic">
                # {{ $contact->subject }}
            </span>
        </div>

        <!-- Message Content -->
        <div class="p-8 bg-white min-h-[300px]">
            <div class="prose prose-slate max-w-none">
                <p class="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">{{ $contact->message }}</p>
            </div>
        </div>

        <!-- Message Footer Actions -->
        <div class="p-8 border-t border-slate-100 bg-slate-50/50 flex flex-wrap gap-4 items-center justify-between">
            <div class="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                <span class="w-2 h-2 rounded-full mr-2 {{ $contact->is_read ? 'bg-slate-300' : 'bg-amber-400 animate-pulse' }}"></span>
                Status: {{ $contact->is_read ? 'SUDAH DITINJAU' : 'BUTUH TINJAUAN' }}
            </div>
            
            <div class="flex items-center space-x-3">
                <a href="mailto:{{ $contact->email }}?subject=RE: {{ ucfirst($contact->subject) }} - Politeknik Krakatau" class="inline-flex items-center px-6 py-2.5 bg-slate-800 text-white rounded-xl hover:bg-slate-900 transition-all font-bold text-sm">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    BALAS VIA EMAIL
                </a>
            </div>
        </div>
    </div>
</div>
@endsection
