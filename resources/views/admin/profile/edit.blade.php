@extends('admin.layout')

@section('title', 'Edit Profil - Admin Panel')
@section('page-title', 'Pengaturan Akun')

@section('content')
<div class="animate-fade-in max-w-4xl mx-auto pb-20">
    {{-- Header Section --}}
    <div class="flex items-center justify-between mb-8">
        <div>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Profil <span class="text-blue-600">Saya</span></h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Kelola informasi pribadi dan keamanan akun Anda</p>
        </div>
    </div>

    @if(session('success'))
        <div class="mb-8 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl flex items-center gap-3 animate-slide-up">
            <div class="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            </div>
            <p class="text-sm font-bold text-emerald-800 dark:text-emerald-400">{{ session('success') }}</p>
        </div>
    @endif

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {{-- Left: User Card --}}
        <div class="lg:col-span-1 space-y-6">
            <div class="card-premium p-8 text-center">
                <div class="relative inline-block mb-6">
                    <div class="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-black shadow-xl mx-auto ring-4 ring-white dark:ring-slate-800">
                        {{ substr($user->name, 0, 1) }}
                    </div>
                    <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 border-4 border-white dark:border-slate-800 rounded-full flex items-center justify-center">
                        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    </div>
                </div>
                <h3 class="text-xl font-black text-slate-800 dark:text-white">{{ $user->name }}</h3>
                <p class="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-1">{{ $user->role ?? 'Administrator' }}</p>
                
                <div class="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 space-y-4">
                    <div class="flex items-center justify-between text-left">
                        <span class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Email Terdaftar</span>
                        <span class="text-xs font-bold text-slate-700 dark:text-slate-200">{{ $user->email }}</span>
                    </div>
                    <div class="flex items-center justify-between text-left">
                        <span class="text-[10px] font-black text-slate-400 uppercase tracking-wider">Anggota Sejak</span>
                        <span class="text-xs font-bold text-slate-700 dark:text-slate-200">{{ $user->created_at->format('d M Y') }}</span>
                    </div>
                </div>
            </div>

            <div class="card-premium p-6 bg-slate-900 text-white border-none overflow-hidden relative group">
                <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/40 transition-all"></div>
                <h4 class="text-sm font-black uppercase tracking-widest mb-2 relative z-10">Keamanan Akun</h4>
                <p class="text-[11px] text-slate-400 leading-relaxed relative z-10">Gunakan password yang kuat dengan kombinasi huruf, angka, dan simbol untuk menjaga keamanan akses ke panel kontrol.</p>
            </div>
        </div>

        {{-- Right: Forms --}}
        <div class="lg:col-span-2 space-y-8">
            {{-- Informasi Dasar --}}
            <div class="card-premium p-8">
                <div class="flex items-center gap-3 mb-8">
                    <div class="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                    </div>
                    <div>
                        <h4 class="text-lg font-black text-slate-800 dark:text-white uppercase tracking-tight">Informasi Dasar</h4>
                        <p class="text-xs text-slate-500 italic">Identitas publik Anda dalam sistem</p>
                    </div>
                </div>

                <form action="{{ route('admin.profile.update') }}" method="POST" class="space-y-6">
                    @csrf
                    @method('PUT')

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <label for="name" class="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Nama Lengkap</label>
                            <input type="text" id="name" name="name" value="{{ old('name', $user->name) }}" 
                                   class="input-premium font-bold @error('name') border-rose-500 @enderror" required>
                            @error('name') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                        </div>

                        <div class="space-y-2">
                            <label for="email" class="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Alamat Email</label>
                            <input type="email" id="email" name="email" value="{{ old('email', $user->email) }}" 
                                   class="input-premium font-bold @error('email') border-rose-500 @enderror" required>
                            @error('email') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                        </div>
                    </div>

                    <div class="flex justify-end pt-4">
                        <button type="submit" class="flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-95 border-b-4 border-blue-800">
                            <span class="font-black uppercase tracking-widest text-xs">Simpan Perubahan</span>
                        </button>
                    </div>
                </form>
            </div>

            {{-- Ganti Password --}}
            <div class="card-premium p-8">
                <div class="flex items-center gap-3 mb-8">
                    <div class="w-10 h-10 bg-amber-50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                    </div>
                    <div>
                        <h4 class="text-lg font-black text-slate-800 dark:text-white uppercase tracking-tight">Privasi & Keamanan</h4>
                        <p class="text-xs text-slate-500 italic">Perbarui kata sandi secara berkala</p>
                    </div>
                </div>

                <form action="{{ route('admin.profile.password.update') }}" method="POST" class="space-y-6">
                    @csrf
                    @method('PUT')

                    <div class="space-y-2">
                        <label for="current_password" class="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Password Saat Ini</label>
                        <input type="password" id="current_password" name="current_password" 
                               class="input-premium font-bold @error('current_password') border-rose-500 @enderror" required>
                        @error('current_password') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-2">
                            <label for="password" class="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Password Baru</label>
                            <input type="password" id="password" name="password" 
                                   class="input-premium font-bold @error('password') border-rose-500 @enderror" required>
                            @error('password') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                        </div>

                        <div class="space-y-2">
                            <label for="password_confirmation" class="block text-[10px] font-black text-slate-500 uppercase tracking-widest">Konfirmasi Password Baru</label>
                            <input type="password" id="password_confirmation" name="password_confirmation" 
                                   class="input-premium font-bold" required>
                        </div>
                    </div>

                    <div class="flex justify-end pt-4">
                        <button type="submit" class="flex items-center px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl transition-all shadow-lg shadow-slate-500/25 active:scale-95 border-b-4 border-slate-950">
                            <span class="font-black uppercase tracking-widest text-xs">Update Password</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>
@endsection
