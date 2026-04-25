@extends('admin.layout')

@section('title', 'Tambah User - Politeknik Krakatau')
@section('page-title', 'Create New Account')
@section('subtitle', 'Daftarkan administrator atau staf pengelola baru')

@section('content')
<div class="max-w-4xl mx-auto animate-fade-in">
    {{-- Breadcrumbs & Back --}}
    <div class="flex items-center gap-6 mb-10">
        <a href="{{ route('admin.users.index') }}" class="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm border border-slate-100 dark:border-slate-700 transition-all active:scale-90 group">
            <svg class="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </a>
        <div>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Buat Akun Baru</h2>
            <p class="text-sm font-medium text-slate-500">Lengkapi kredensial akses pengguna</p>
        </div>
    </div>

    <form action="{{ route('admin.users.store') }}" method="POST" class="space-y-8">
        @csrf
        
        <div class="card-premium">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                {{-- Nama Lengkap --}}
                <div class="space-y-3">
                    <label for="name" class="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Nama Lengkap</label>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                        </div>
                        <input type="text" name="name" id="name" value="{{ old('name') }}" required 
                            class="input-premium pl-14"
                            placeholder="Ahmad Dahlan, M.Kom">
                    </div>
                    @error('name') <p class="text-rose-500 text-[10px] font-black uppercase tracking-wider mt-1 ml-1">{{ $message }}</p> @enderror
                </div>

                {{-- Email --}}
                <div class="space-y-3">
                    <label for="email" class="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Alamat Email</label>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        </div>
                        <input type="email" name="email" id="email" value="{{ old('email') }}" required 
                            class="input-premium pl-14"
                            placeholder="staf@politek-krakatau.ac.id">
                    </div>
                    @error('email') <p class="text-rose-500 text-[10px] font-black uppercase tracking-wider mt-1 ml-1">{{ $message }}</p> @enderror
                </div>

                {{-- Role Selection --}}
                <div class="space-y-3">
                    <label for="role" class="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Hak Akses (Role)</label>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                        </div>
                        <select name="role" id="role" required 
                            class="input-premium pl-14 appearance-none">
                            <option value="">Pilih Otoritas...</option>
                            @foreach($roles as $role)
                                <option value="{{ $role->name }}" {{ old('role') == $role->name ? 'selected' : '' }}>
                                    {{ ucfirst($role->name) }}
                                </option>
                            @endforeach
                        </select>
                        <div class="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none text-slate-400">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"/></svg>
                        </div>
                    </div>
                    @error('role') <p class="text-rose-500 text-[10px] font-black uppercase tracking-wider mt-1 ml-1">{{ $message }}</p> @enderror
                </div>

                <div class="md:col-span-2 py-4">
                    <div class="flex items-center gap-4">
                        <div class="flex-grow h-px bg-slate-100 dark:bg-slate-700"></div>
                        <span class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Security Credentials</span>
                        <div class="flex-grow h-px bg-slate-100 dark:bg-slate-700"></div>
                    </div>
                </div>

                {{-- Password --}}
                <div class="space-y-3">
                    <label for="password" class="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Kata Sandi</label>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                        </div>
                        <input type="password" name="password" id="password" required 
                            class="input-premium pl-14"
                            placeholder="••••••••">
                    </div>
                    @error('password') <p class="text-rose-500 text-[10px] font-black uppercase tracking-wider mt-1 ml-1">{{ $message }}</p> @enderror
                </div>

                {{-- Confirm Password --}}
                <div class="space-y-3">
                    <label for="password_confirmation" class="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] ml-1">Ulangi Sandi</label>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                        </div>
                        <input type="password" name="password_confirmation" id="password_confirmation" required 
                            class="input-premium pl-14"
                            placeholder="••••••••">
                    </div>
                </div>
            </div>
        </div>

        {{-- Form Actions --}}
        <div class="flex items-center justify-end gap-4">
            <a href="{{ route('admin.users.index') }}" class="px-8 py-4 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-black text-sm rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-slate-100 dark:border-slate-700">
                Batalkan
            </a>
            <button type="submit" class="btn-premium-primary min-w-[200px]">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                Finalisasi Akun
            </button>
        </div>
    </form>
</div>
@endsection
