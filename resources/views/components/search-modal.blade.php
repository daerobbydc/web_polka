<div id="search-modal" class="fixed inset-0 z-[9999] hidden" role="dialog" aria-modal="true">
    {{-- Backdrop --}}
    <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300" onclick="toggleSearch()"></div>
    
    {{-- Modal Content --}}
    <div class="absolute top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl px-4">
        <div class="bg-white dark:bg-slate-800 rounded-[2rem] shadow-2xl shadow-blue-500/10 border border-slate-200 dark:border-slate-700 overflow-hidden animate-fade-in">
            {{-- Search Input --}}
            <div class="relative p-6 border-b border-slate-100 dark:border-slate-700">
                <svg class="absolute left-10 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <input type="text" id="search-input" placeholder="Apa yang ingin Anda cari? (Berita, Dosen, Halaman...)" 
                    class="w-full pl-14 pr-6 py-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl outline-none text-lg font-bold text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500/20 transition-all">
                <div class="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    <span class="px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded text-[10px] font-black text-slate-500 uppercase tracking-widest">ESC</span>
                </div>
            </div>

            {{-- Results Area --}}
            <div id="search-results" class="max-h-[60vh] overflow-y-auto p-4 space-y-2">
                <div class="text-center py-12 text-slate-400">
                    <p class="text-sm font-bold uppercase tracking-widest">Ketik minimal 2 karakter untuk memulai...</p>
                </div>
            </div>

            {{-- Footer --}}
            <div class="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div class="flex items-center gap-4">
                    <span class="flex items-center gap-1"><span class="w-2 h-2 rounded bg-blue-500"></span> Berita</span>
                    <span class="flex items-center gap-1"><span class="w-2 h-2 rounded bg-emerald-500"></span> Halaman</span>
                    <span class="flex items-center gap-1"><span class="w-2 h-2 rounded bg-amber-500"></span> Dosen</span>
                </div>
                <p>WebsiteQ Search Engine</p>
            </div>
        </div>
    </div>
</div>

<style>
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
        animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
</style>

<script>
    let searchTimeout = null;
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    function toggleSearch() {
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (mobileMenu && mobileMenu.classList.contains('open')) {
            mobileMenu.classList.remove('open');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        }

        if (searchModal.classList.contains('hidden')) {
            searchModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            setTimeout(() => searchInput.focus(), 100);
        } else {
            searchModal.classList.add('hidden');
            document.body.style.overflow = '';
            searchInput.value = '';
            resetResults();
        }
    }

    function resetResults() {
        searchResults.innerHTML = `
            <div class="text-center py-12 text-slate-400">
                <p class="text-sm font-bold uppercase tracking-widest">Ketik minimal 2 karakter untuk memulai...</p>
            </div>
        `;
    }

    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value;

        if (query.length < 2) {
            resetResults();
            return;
        }

        searchTimeout = setTimeout(() => {
            fetchResults(query);
        }, 300);
    });

    async function fetchResults(query) {
        searchResults.innerHTML = `
            <div class="flex items-center justify-center py-12">
                <div class="w-8 h-8 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
        `;

        try {
            const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();
            
            if (data.results.length === 0) {
                searchResults.innerHTML = `
                    <div class="text-center py-12 text-slate-400">
                        <p class="text-sm font-bold uppercase tracking-widest">Tidak ada hasil ditemukan untuk "${query}"</p>
                    </div>
                `;
                return;
            }

            renderResults(data.results);
        } catch (error) {
            console.error('Search error:', error);
            searchResults.innerHTML = `<p class="text-center py-8 text-rose-500 font-bold">Gagal mengambil hasil pencarian.</p>`;
        }
    }

    function renderResults(results) {
        searchResults.innerHTML = results.map(item => {
            const colorClass = item.type === 'Berita' ? 'bg-blue-500' : (item.type === 'Halaman' ? 'bg-emerald-500' : 'bg-amber-500');
            return `
                <a href="${item.url}" class="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all group">
                    <div class="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-800">
                        ${item.image ? `<img src="/storage/${item.image}" class="w-full h-full object-cover">` : `<span class="text-xl">🔍</span>`}
                    </div>
                    <div class="flex-grow">
                        <div class="flex items-center gap-2 mb-1">
                            <span class="px-2 py-0.5 rounded text-[8px] font-black text-white uppercase tracking-widest ${colorClass}">${item.type}</span>
                        </div>
                        <h4 class="text-sm font-black text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">${item.title}</h4>
                    </div>
                    <svg class="w-5 h-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7"/></svg>
                </a>
            `;
        }).join('');
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            toggleSearch();
        }
        if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
            toggleSearch();
        }
    });
</script>
