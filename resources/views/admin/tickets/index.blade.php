@extends('admin.layout')

@section('title', 'Manajemen Tiket Helpdesk - Politeknik Krakatau')
@section('page-title', 'Manajemen Tiket Helpdesk')

@section('content')
@if(session('success'))
    <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
        {{ session('success') }}
    </div>
@endif

<!-- Filters -->
<div class="bg-white rounded-xl shadow-lg p-6 mb-6 card-hover">
    <form method="GET" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select name="status" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Status</option>
                <option value="open" {{ request('status') == 'open' ? 'selected' : '' }}>Terbuka</option>
                <option value="in_progress" {{ request('status') == 'in_progress' ? 'selected' : '' }}>Sedang Diproses</option>
                <option value="resolved" {{ request('status') == 'resolved' ? 'selected' : '' }}>Terselesaikan</option>
                <option value="closed" {{ request('status') == 'closed' ? 'selected' : '' }}>Ditutup</option>
            </select>
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Prioritas</label>
            <select name="priority" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Prioritas</option>
                <option value="low" {{ request('priority') == 'low' ? 'selected' : '' }}>Rendah</option>
                <option value="medium" {{ request('priority') == 'medium' ? 'selected' : '' }}>Sedang</option>
                <option value="high" {{ request('priority') == 'high' ? 'selected' : '' }}>Tinggi</option>
                <option value="urgent" {{ request('priority') == 'urgent' ? 'selected' : '' }}>Mendesak</option>
            </select>
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select name="category" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Kategori</option>
                <option value="academic" {{ request('category') == 'academic' ? 'selected' : '' }}>Akademik</option>
                <option value="facility" {{ request('category') == 'facility' ? 'selected' : '' }}>Fasilitas</option>
                <option value="financial" {{ request('category') == 'financial' ? 'selected' : '' }}>Keuangan</option>
                <option value="technical" {{ request('category') == 'technical' ? 'selected' : '' }}>Teknis</option>
                <option value="other" {{ request('category') == 'other' ? 'selected' : '' }}>Lainnya</option>
            </select>
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Cari</label>
            <input type="text" name="search" value="{{ request('search') }}" placeholder="Judul atau deskripsi..." class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        <div class="md:col-span-4 flex justify-end space-x-2">
            <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                Filter
            </button>
            <a href="{{ route('admin.tickets.index') }}" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                Reset
            </a>
        </div>
    </form>
</div>

<div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
    <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
        <div class="flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">Daftar Tiket</h3>
            <div class="flex items-center space-x-2 text-sm text-gray-600">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <span>{{ $tickets->total() }} Tiket</span>
            </div>
        </div>
    </div>

    <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gradient-to-r from-blue-50 to-indigo-50">
                <tr>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Judul</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Status</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Prioritas</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Kategori</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Pengguna</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Ditugaskan</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Tanggal</th>
                    <th class="px-6 py-4 text-left text-xs font-semibold text-blue-700 uppercase tracking-wider">Aksi</th>
                </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
                @forelse($tickets as $ticket)
                     <tr class="table-row hover:bg-blue-50 transition-colors">
                         <td class="px-6 py-4">
                             <div class="flex items-center">
                                 <div class="w-12 h-12 bg-blue-100 rounded-lg mr-4 flex items-center justify-center">
                                     <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                     </svg>
                                 </div>
                                 <div>
                                     <div class="text-sm font-semibold text-gray-900">{{ Str::limit($ticket->title, 50) }}</div>
                                     <div class="text-sm text-gray-500">{{ Str::limit($ticket->description, 70) }}</div>
                                 </div>
                             </div>
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap">
                             @php
                                 $statusColors = [
                                     'open' => 'bg-yellow-100 text-yellow-800 border-yellow-200',
                                     'in_progress' => 'bg-blue-100 text-blue-800 border-blue-200',
                                     'resolved' => 'bg-green-100 text-green-800 border-green-200',
                                     'closed' => 'bg-gray-100 text-gray-800 border-gray-200'
                                 ];
                                 $statusLabels = [
                                     'open' => 'Terbuka',
                                     'in_progress' => 'Sedang Diproses',
                                     'resolved' => 'Terselesaikan',
                                     'closed' => 'Ditutup'
                                 ];
                             @endphp
                             <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border {{ $statusColors[$ticket->status] ?? 'bg-gray-100 text-gray-800 border-gray-200' }}">
                                 <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 8 8">
                                     <circle cx="4" cy="4" r="3"/>
                                 </svg>
                                 {{ $statusLabels[$ticket->status] ?? ucfirst($ticket->status) }}
                             </span>
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap">
                             @php
                                 $priorityColors = [
                                     'low' => 'bg-gray-100 text-gray-800 border-gray-200',
                                     'medium' => 'bg-blue-100 text-blue-800 border-blue-200',
                                     'high' => 'bg-orange-100 text-orange-800 border-orange-200',
                                     'urgent' => 'bg-red-100 text-red-800 border-red-200'
                                 ];
                                 $priorityLabels = [
                                     'low' => 'Rendah',
                                     'medium' => 'Sedang',
                                     'high' => 'Tinggi',
                                     'urgent' => 'Mendesak'
                                 ];
                             @endphp
                             <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border {{ $priorityColors[$ticket->priority] ?? 'bg-gray-100 text-gray-800 border-gray-200' }}">
                                 {{ $priorityLabels[$ticket->priority] ?? ucfirst($ticket->priority) }}
                             </span>
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                             @php
                                 $categoryLabels = [
                                     'academic' => 'Akademik',
                                     'facility' => 'Fasilitas',
                                     'financial' => 'Keuangan',
                                     'technical' => 'Teknis',
                                     'other' => 'Lainnya'
                                 ];
                             @endphp
                             {{ $categoryLabels[$ticket->category] ?? ucfirst($ticket->category) }}
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                             <div class="flex items-center">
                                 <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                     <span class="text-xs font-medium text-white">{{ substr($ticket->user->name, 0, 1) }}</span>
                                 </div>
                                 {{ $ticket->user->name }}
                             </div>
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                             {{ $ticket->assignedAdmin ? $ticket->assignedAdmin->name : 'Belum ditugaskan' }}
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                             {{ $ticket->created_at->format('d/m/Y') }}
                         </td>
                         <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                             <div class="flex space-x-2">
                                 <a href="{{ route('admin.tickets.show', $ticket) }}" class="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                                     <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                     </svg>
                                     Lihat
                                 </a>
                             </div>
                         </td>
                     </tr>
                @empty
                     <tr>
                         <td colspan="8" class="px-6 py-12 text-center">
                             <div class="flex flex-col items-center">
                                 <svg class="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                 </svg>
                                 <h3 class="text-lg font-medium text-gray-900 mb-2">Belum ada tiket</h3>
                                 <p class="text-gray-500 mb-4">Belum ada tiket helpdesk yang diajukan</p>
                             </div>
                         </td>
                     </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    <!-- Pagination -->
    @if($tickets->hasPages())
        <div class="px-6 py-4 border-t border-gray-200">
            {{ $tickets->links() }}
        </div>
    @endif
</div>
@endsection
