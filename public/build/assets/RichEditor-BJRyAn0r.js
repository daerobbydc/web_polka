import{r as x,j as e,c as N}from"./app-D_2lOGIA.js";const M=[{id:"director-speech",name:"Sambutan & Profil Direktur",category:"Pimpinan / Profil",description:"Layout eksekutif lengkap dengan profil direktur, kutipan pimpinan, statistik kampus, narasi sambutan, dan tanda tangan resmi.",icon:"M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",code:`
<div class="my-8 space-y-10">
    <!-- Director Header & Profile Card -->
    <div class="rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-8 md:p-12 shadow-2xl border border-blue-500/20 relative overflow-hidden">
        <div class="absolute -right-16 -top-16 w-80 h-80 bg-blue-600/15 rounded-full blur-[90px] pointer-events-none"></div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <!-- Left Portrait / Avatar -->
            <div class="md:col-span-4 flex flex-col items-center text-center">
                <div class="relative mb-4">
                    <div class="w-32 h-32 md:w-36 md:h-36 rounded-xl overflow-hidden ring-4 ring-blue-500/40 shadow-2xl bg-gradient-to-tr from-blue-700 to-blue-600 flex items-center justify-center text-white text-3xl font-black">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80" alt="Direktur Politeknik Krakatau" class="w-full h-full object-cover" onerror="this.style.display='none'" />
                        <span>PK</span>
                    </div>
                    <div class="absolute -bottom-2.5 px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-md">
                        Direktur
                    </div>
                </div>
                <h3 class="text-base md:text-lg font-black text-white">Prof. Dr. Ahmad Sutrisno, M.T., Ph.D.</h3>
                <p class="text-xs text-blue-200 mt-0.5">Direktur Politeknik Krakatau</p>
                <div class="flex items-center gap-2 mt-3">
                    <span class="px-2.5 py-1 rounded-full bg-white/10 text-[10px] text-blue-200 font-semibold border border-white/10">Periode 2024 - 2029</span>
                    <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-[10px] text-emerald-300 font-semibold border border-emerald-500/30">SK Resmi</span>
                </div>
            </div>

            <!-- Right Executive Quote -->
            <div class="md:col-span-8 space-y-4">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/30">
                    <span>Sambutan Resmi Pimpinan</span>
                </div>
                <h2 class="text-2xl md:text-3xl font-black leading-tight text-white">
                    "Pendidikan vokasi berkualitas adalah jembatan emas antara potensi generasi bangsa dan kemajuan industri modern."
                </h2>
                <p class="text-sm md:text-base text-blue-100/90 leading-relaxed">
                    Selamat datang di Politeknik Krakatau. Kami berkomitmen menyelenggarakan pendidikan terapan berstandar internasional yang mencetak lulusan kompeten, beretika luhur, dan siap memimpin di dunia kerja.
                </p>
            </div>
        </div>
    </div>

    <!-- 4 Key Institutional Highlights -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div class="p-5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-sm">
            <div class="text-2xl md:text-3xl font-black text-blue-600 dark:text-blue-400">1.800+</div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mt-1">Mahasiswa Aktif</div>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-sm">
            <div class="text-2xl md:text-3xl font-black text-blue-600 dark:text-blue-400">100%</div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mt-1">Dosen Tersertifikasi</div>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-sm">
            <div class="text-2xl md:text-3xl font-black text-emerald-600 dark:text-emerald-400">94.8%</div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mt-1">Serapan Kerja</div>
        </div>
        <div class="p-5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-sm">
            <div class="text-2xl md:text-3xl font-black text-amber-600 dark:text-amber-400">Baik Sekali</div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase mt-1">Akreditasi Kampus</div>
        </div>
    </div>

    <!-- Speech Narrative Content -->
    <div class="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
        <p>
            Assalamu’alaikum Warahmatullahi Wabarakatuh,<br />
            Salam sejahtera bagi kita semua,
        </p>
        <p>
            Puji syukur kehadirat Tuhan Yang Maha Esa atas karunia dan rahmat-Nya. Politeknik Krakatau terus melangkah teguh sebagai garda terdepan pendidikan vokasi terapan di kawasan industri Cilegon dan Banten. Di era transformasi industri yang bergerak sangat cepat, kebutuhan terhadap sumber daya manusia yang terampil, berintegritas, dan tangkas berinovasi menjadi keniscayaan mutlak.
        </p>
        <div class="p-6 rounded-xl bg-blue-50/70 dark:bg-blue-900/10 border-l-4 border-blue-600 my-6">
            <p class="font-bold text-slate-800 dark:text-white text-base italic leading-relaxed">
                "Kami tidak sekadar melatih mahasiswa untuk siap bekerja, melainkan membina mereka untuk menjadi inovator, pemimpin lapangan, dan profesional handal yang membawa kemajuan nyata bagi industri nasional."
            </p>
        </div>
        <p>
            Melalui integrasi kurikulum bersama mitra industri strategis serta penyediaan laboratorium berstandar operasional mutakhir, kami memastikan setiap lulusan memiliki sertifikasi kompetensi yang diakui secara nasional maupun internasional.
        </p>
        
        <!-- Official Signature block -->
        <div class="pt-8 border-t border-slate-200/80 dark:border-slate-800 flex justify-end">
            <div class="text-right space-y-1">
                <p class="text-xs text-slate-400">Cilegon, Banten</p>
                <p class="text-xs font-bold text-slate-500 dark:text-slate-400">Direktur Politeknik Krakatau,</p>
                <div class="py-2 text-2xl font-serif italic text-blue-700 dark:text-blue-400 select-none">
                    Ahmad Sutrisno
                </div>
                <p class="text-sm font-black text-slate-800 dark:text-white">Prof. Dr. Ahmad Sutrisno, M.T., Ph.D.</p>
                <p class="text-[11px] text-slate-400">NIP. 19740512 200003 1 002</p>
            </div>
        </div>
    </div>
</div>
`},{id:"hero",name:"Banner Hero Unggulan",category:"Banner",description:"Banner gradasi modern dengan judul besar, badge informasi, dan tombol aksi (CTA).",icon:"M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",code:`
<div class="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-950 text-white p-8 md:p-14 my-8 shadow-2xl border border-blue-500/20">
    <div class="max-w-2xl relative z-10">
        <span class="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-400/30">Highlight Informasi</span>
        <h2 class="text-3xl md:text-5xl font-black tracking-tight mb-4 text-white">Keunggulan Politeknik Krakatau</h2>
        <p class="text-blue-100/90 text-base md:text-lg mb-8 leading-relaxed">Menyiapkan generasi unggul dan kompeten dengan kurikulum vokasi industri berbasis teknologi modern terdepan.</p>
        <a href="#daftar" class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all">Pelajari Selengkapnya &rarr;</a>
    </div>
</div>
`},{id:"features-3",name:"3 Kolom Fitur / Program",category:"Grid Konten",description:"3 kartu berdampingan untuk menampilkan poin keunggulan, program studi, atau fasilitas.",icon:"M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",code:`
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-10">
    <div class="p-6 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
        <div class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 flex items-center justify-center font-bold text-xl mb-4">01</div>
        <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-2">Kurikulum Vokasi Industri</h3>
        <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Diselaraskan langsung dengan standar kompetensi industri manufaktur dan teknologi modern.</p>
    </div>
    <div class="p-6 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
        <div class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 flex items-center justify-center font-bold text-xl mb-4">02</div>
        <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-2">Laboratorium Modern</h3>
        <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Fasilitas lab komputer dan bengkel praktek lengkap dengan lisensi software industri.</p>
    </div>
    <div class="p-6 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
        <div class="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 flex items-center justify-center font-bold text-xl mb-4">03</div>
        <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-2">Penyaluran Kerja Luas</h3>
        <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Jejaring magang dan penempatan karir lulusan bersama puluhan mitra industri strategis.</p>
    </div>
</div>
`},{id:"split-story",name:"Teks & Foto Berdampingan (Profil)",category:"Cerita / Profil",description:"Layout 2 kolom dengan foto di satu sisi dan narasi profil/sambutan di sisi lain.",icon:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",code:`
<div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center my-10 p-6 md:p-8 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
    <div class="md:col-span-5">
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" alt="Kampus Politeknik Krakatau" class="rounded-xl shadow-lg w-full h-64 object-cover" />
    </div>
    <div class="md:col-span-7 space-y-4">
        <span class="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Tentang Politeknik Krakatau</span>
        <h3 class="text-2xl font-black text-slate-800 dark:text-white">Membangun SDM Kompeten & Berdaya Saing Global</h3>
        <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Politeknik Krakatau berfokus pada pendidikan vokasi terapan yang membekali mahasiswa dengan keahlian teknis nyata, etika profesional tinggi, dan kesiapan karir yang matang.</p>
        <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Didukung oleh staf pengajar berpengalaman dan kemitraan industri yang kokoh di kawasan industri Cilegon dan Banten.</p>
    </div>
</div>
`},{id:"stats-4",name:"4 Angka Statistik / Prestasi",category:"Metrik",description:"Tampilan 4 angka pencapaian penting kampus (Akreditasi, Alumni, Mitra, dll).",icon:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",code:`
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 my-10 text-center">
    <div class="p-6 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30">
        <div class="text-3xl md:text-4xl font-black text-blue-600 dark:text-blue-400 mb-1">94%</div>
        <div class="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">Tingkat Serapan Kerja</div>
    </div>
    <div class="p-6 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30">
        <div class="text-3xl md:text-4xl font-black text-blue-600 dark:text-blue-400 mb-1">50+</div>
        <div class="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">Mitra Perusahaan</div>
    </div>
    <div class="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/30">
        <div class="text-3xl md:text-4xl font-black text-emerald-600 dark:text-emerald-400 mb-1">Baik Sekali</div>
        <div class="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">Akreditasi Institusi</div>
    </div>
    <div class="p-6 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/30">
        <div class="text-3xl md:text-4xl font-black text-amber-600 dark:text-amber-400 mb-1">100%</div>
        <div class="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">Dosen Praktisi Industri</div>
    </div>
</div>
`},{id:"faq",name:"Daftar Tanya Jawab (FAQ Accordion)",category:"Informasi",description:"Daftar pertanyaan dan jawaban yang dapat diklik buka-tutup secara interaktif.",icon:"M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",code:`
<div class="space-y-4 my-8">
    <details class="group p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm" open>
        <summary class="font-bold text-slate-800 dark:text-white cursor-pointer flex items-center justify-between">
            <span>Bagaimana alur pendaftaran mahasiswa baru di Politeknik Krakatau?</span>
            <span class="text-blue-600 font-bold group-open:rotate-180 transition-transform">&darr;</span>
        </summary>
        <p class="mt-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Pendaftaran dapat dilakukan secara daring melalui website PMB Politeknik Krakatau atau secara luring langsung di sekretariat pendaftaran kampus.</p>
    </details>
    <details class="group p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
        <summary class="font-bold text-slate-800 dark:text-white cursor-pointer flex items-center justify-between">
            <span>Apakah tersedia program beasiswa untuk mahasiswa berprestasi?</span>
            <span class="text-blue-600 font-bold group-open:rotate-180 transition-transform">&darr;</span>
        </summary>
        <p class="mt-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">Ya, kami menyediakan beasiswa prestasi akademik, beasiswa kerjasama industri Krakatau Steel group, serta program KIP-Kuliah.</p>
    </details>
</div>
`},{id:"cta-action",name:"Call To Action (Ajakan Kontak / PMB)",category:"Aksi",description:"Banner ajakan untuk mendaftar kuliah atau menghubungi tim pendaftaran.",icon:"M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z",code:`
<div class="my-10 p-8 md:p-12 rounded-xl bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 text-white text-center shadow-xl">
    <h3 class="text-2xl md:text-4xl font-black mb-3 text-white">Siap Memulai Langkah Menuju Karir Impian?</h3>
    <p class="text-blue-100 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">Bergabunglah bersama ribuan alumni sukses Politeknik Krakatau yang telah berkarir di berbagai industri manufaktur dan teknologi terdepan.</p>
    <div class="flex flex-wrap justify-center gap-4">
        <a href="/kontak" class="px-6 py-3 rounded-xl bg-white text-blue-700 font-bold text-sm shadow hover:bg-blue-50 transition-all">Hubungi Kami</a>
        <a href="#daftar" class="px-6 py-3 rounded-xl bg-blue-900/60 hover:bg-blue-900 text-white font-bold text-sm border border-white/20 transition-all">Daftar Sekarang &rarr;</a>
    </div>
</div>
`}];function L({value:d="",onChange:n,placeholder:g="Tulis konten lengkap di sini...",enableBlocks:b=!1}){const[s,o]=x.useState("visual"),[m,p]=x.useState(!1),r=x.useRef(null),k=x.useRef(null),c=()=>{r.current&&n&&n(r.current.innerHTML)},t=(a,l=null)=>{r.current&&(r.current.focus(),document.execCommand(a,!1,l),c())},u=a=>{t("formatBlock",a==="p"?"<p>":`<${a}>`)},v=()=>{const a=prompt("Masukkan URL Tautan (Link):","https://");a&&t("createLink",a)},f=()=>{const a=prompt("Masukkan URL Gambar:","https://");a&&t("insertImage",a)},w=async a=>{const l=a.target.files?.[0];if(l){p(!0);try{const i=new FormData;i.append("image",l);const h=await N.post("/admin/editor/upload-image",i,{headers:{"Content-Type":"multipart/form-data"}});h.data?.url&&t("insertHTML",`<img src="${h.data.url}" alt="${l.name}" class="rounded-xl max-w-full my-3" />`)}catch(i){alert(i.response?.data?.message||"Gagal mengunggah gambar. Pastikan file berupa gambar maksimal 4MB.")}finally{p(!1),a.target.value=""}}},j=()=>{t("insertHTML",`
<table class="w-full border-collapse border border-slate-300 dark:border-slate-700 my-4 text-sm">
    <thead>
        <tr class="bg-slate-100 dark:bg-slate-800">
            <th class="border border-slate-300 dark:border-slate-700 p-2 font-bold text-left">Kolom 1</th>
            <th class="border border-slate-300 dark:border-slate-700 p-2 font-bold text-left">Kolom 2</th>
            <th class="border border-slate-300 dark:border-slate-700 p-2 font-bold text-left">Kolom 3</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td class="border border-slate-300 dark:border-slate-700 p-2">Baris 1 Data A</td>
            <td class="border border-slate-300 dark:border-slate-700 p-2">Baris 1 Data B</td>
            <td class="border border-slate-300 dark:border-slate-700 p-2">Baris 1 Data C</td>
        </tr>
        <tr>
            <td class="border border-slate-300 dark:border-slate-700 p-2">Baris 2 Data A</td>
            <td class="border border-slate-300 dark:border-slate-700 p-2">Baris 2 Data B</td>
            <td class="border border-slate-300 dark:border-slate-700 p-2">Baris 2 Data C</td>
        </tr>
    </tbody>
</table>
`)},y=a=>{const l=d||"",i=l.trim()?`${l}

${a.trim()}`:a.trim();n&&n(i),o("visual")};return x.useEffect(()=>{r.current&&r.current.innerHTML!==(d||"")&&(r.current.innerHTML=d||"")},[d,s]),e.jsxs("div",{className:"flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden transition-all",children:[(b||s==="code")&&e.jsxs("div",{className:"px-3 py-2 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 select-none",children:[e.jsxs("div",{className:"flex items-center gap-1 p-0.5 bg-slate-200/70 dark:bg-slate-800 rounded-xl text-xs font-semibold",children:[e.jsx("button",{type:"button",onClick:()=>o("visual"),className:`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${s==="visual"?"bg-white dark:bg-slate-900 text-[#061844] dark:text-amber-300 shadow-xs font-bold":"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,children:e.jsx("span",{children:"Visual"})}),b&&e.jsx("button",{type:"button",onClick:()=>o("blocks"),className:`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${s==="blocks"?"bg-white dark:bg-slate-900 text-[#061844] dark:text-amber-300 shadow-xs font-bold":"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,children:e.jsx("span",{children:"Blok Section"})})]}),e.jsxs("button",{type:"button",onClick:()=>o(s==="code"?"visual":"code"),className:`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer ${s==="code"?"bg-[#061844] text-amber-300":"text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800"}`,title:"Toggle Kode HTML",children:[e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"})}),e.jsx("span",{children:"HTML"})]})]}),s==="visual"&&e.jsxs("div",{className:"p-2 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-1 select-none text-slate-700 dark:text-slate-200",children:[e.jsx("button",{type:"button",onClick:()=>u("p"),className:"px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-semibold text-xs",title:"Paragraf Normal",children:"P"}),e.jsx("button",{type:"button",onClick:()=>u("h2"),className:"px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-bold text-xs",title:"Judul Utama (H2)",children:"H2"}),e.jsx("button",{type:"button",onClick:()=>u("h3"),className:"px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-bold text-xs",title:"Subjudul (H3)",children:"H3"}),e.jsx("span",{className:"w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1"}),e.jsx("button",{type:"button",onClick:()=>t("bold"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-black text-xs",title:"Tebal (Ctrl+B)",children:e.jsx("strong",{children:"B"})}),e.jsx("button",{type:"button",onClick:()=>t("italic"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded italic text-xs",title:"Miring (Ctrl+I)",children:e.jsx("em",{children:"I"})}),e.jsx("button",{type:"button",onClick:()=>t("underline"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded underline text-xs",title:"Garis Bawah (Ctrl+U)",children:e.jsx("u",{children:"U"})}),e.jsx("button",{type:"button",onClick:()=>t("strikeThrough"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded line-through text-xs",title:"Coret",children:"S"}),e.jsxs("label",{className:"relative p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs font-black cursor-pointer flex items-center gap-0.5",title:"Warna Teks",children:[e.jsx("span",{className:"border-b-2 border-blue-600 leading-none",children:"A"}),e.jsx("input",{type:"color",defaultValue:"#061844",onChange:a=>t("foreColor",a.target.value),className:"absolute inset-0 opacity-0 w-full h-full cursor-pointer"})]}),e.jsxs("label",{className:"relative p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs font-bold cursor-pointer flex items-center gap-0.5",title:"Warna Sorotan (Highlight)",children:[e.jsx("span",{className:"px-1 rounded bg-amber-300 text-slate-900 leading-tight",children:"ab"}),e.jsx("input",{type:"color",defaultValue:"#fde68a",onChange:a=>t("hiliteColor",a.target.value),className:"absolute inset-0 opacity-0 w-full h-full cursor-pointer"})]}),e.jsx("span",{className:"w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1"}),e.jsx("button",{type:"button",onClick:()=>t("insertUnorderedList"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs flex items-center gap-1",title:"Daftar Poin (Bullet List)",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 6h16M4 12h16M4 18h16"})})}),e.jsx("button",{type:"button",onClick:()=>t("insertOrderedList"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs flex items-center gap-1",title:"Daftar Nomor",children:e.jsx("span",{className:"font-mono text-xs font-bold",children:"1."})}),e.jsx("span",{className:"w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1"}),e.jsx("button",{type:"button",onClick:()=>t("justifyLeft"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs",title:"Rata Kiri",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 6h16M4 12h10M4 18h14"})})}),e.jsx("button",{type:"button",onClick:()=>t("justifyCenter"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs",title:"Rata Tengah",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 6h16M7 12h10M5 18h14"})})}),e.jsx("button",{type:"button",onClick:()=>t("justifyRight"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs",title:"Rata Kanan",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 6h16M10 12h10M6 18h14"})})}),e.jsx("button",{type:"button",onClick:()=>t("justifyFull"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs",title:"Rata Kiri-Kanan (Justify)",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 6h16M4 12h16M4 18h16"})})}),e.jsx("span",{className:"w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-1"}),e.jsx("button",{type:"button",onClick:v,className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs flex items-center gap-1",title:"Sisipkan Tautan (Link)",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"})})}),e.jsx("button",{type:"button",onClick:()=>k.current?.click(),disabled:m,className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs flex items-center gap-1 disabled:opacity-50 cursor-pointer",title:"Upload Gambar dari Komputer",children:m?e.jsxs("svg",{className:"animate-spin w-3.5 h-3.5 text-blue-600",fill:"none",viewBox:"0 0 24 24",children:[e.jsx("circle",{className:"opacity-25",cx:"12",cy:"12",r:"10",stroke:"currentColor",strokeWidth:"4"}),e.jsx("path",{className:"opacity-75",fill:"currentColor",d:"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"})]}):e.jsx("svg",{className:"w-3.5 h-3.5 text-blue-600",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"})})}),e.jsx("input",{ref:k,type:"file",accept:"image/*",onChange:w,className:"hidden"}),e.jsx("button",{type:"button",onClick:f,className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs flex items-center gap-1",title:"Sisipkan Gambar dari URL",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"})})}),e.jsx("button",{type:"button",onClick:j,className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs flex items-center gap-1",title:"Sisipkan Tabel",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"})})}),e.jsx("button",{type:"button",onClick:()=>t("insertHorizontalRule"),className:"px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs font-mono",title:"Garis Pembatas",children:"—"}),e.jsx("span",{className:"w-[1px] h-4 bg-slate-200 dark:border-slate-700 mx-1"}),e.jsx("button",{type:"button",onClick:()=>t("removeFormat"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs text-rose-500",title:"Hapus Format / Bersihkan",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"})})}),e.jsx("button",{type:"button",onClick:()=>t("undo"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs",title:"Urungkan (Undo)",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M3 10h10a5 5 0 015 5v2M3 10l6-6m-6 6l6 6"})})}),e.jsx("button",{type:"button",onClick:()=>t("redo"),className:"p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-xs",title:"Ulangi (Redo)",children:e.jsx("svg",{className:"w-3.5 h-3.5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:"M21 10H11a5 5 0 00-5 5v2m15-7l-6-6m6 6l-6 6"})})}),!b&&e.jsx("button",{type:"button",onClick:()=>o("code"),className:"ml-auto px-2 py-1 rounded-lg text-[11px] font-bold text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer",title:"Edit Kode HTML",children:"</>"})]}),e.jsx("div",{className:`p-4 bg-white dark:bg-slate-900 min-h-[380px] ${s==="visual"?"":"hidden"}`,children:e.jsx("div",{ref:r,contentEditable:!0,suppressContentEditableWarning:!0,onInput:c,onBlur:c,className:"visual-editor-canvas focus:outline-none min-h-[350px] leading-relaxed text-slate-800 dark:text-slate-100 text-sm font-sans","data-placeholder":g})}),s==="blocks"&&e.jsxs("div",{className:"p-5 bg-slate-50 dark:bg-slate-950 min-h-[380px] max-h-[550px] overflow-y-auto",children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("h4",{className:"text-sm font-bold text-slate-800 dark:text-white",children:"Pilih Blok Bagian (Section) Siap Pakai"}),e.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400",children:'Klik "Sisipkan Blok" untuk memasukkan section dengan desain siap pakai. Teks dan gambarnya bisa langsung Anda edit di Mode Visual.'})]}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:M.map(a=>e.jsxs("div",{className:"p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500/50 hover:shadow-md transition-all flex flex-col justify-between group",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-2",children:[e.jsx("span",{className:"text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded",children:a.category}),e.jsx("svg",{className:"w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2",d:a.icon})})]}),e.jsx("h5",{className:"text-sm font-bold text-slate-800 dark:text-white mb-1.5",children:a.name}),e.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4",children:a.description})]}),e.jsxs("div",{className:"pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between",children:[e.jsx("span",{className:"text-[11px] text-slate-400 font-medium",children:"Desain Tailwind Siap Pakai"}),e.jsx("button",{type:"button",onClick:()=>y(a.code),className:"px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95 flex items-center gap-1 cursor-pointer",children:e.jsx("span",{children:"+ Sisipkan Blok"})})]})]},a.id))})]}),s==="code"&&e.jsxs("div",{className:"p-0 bg-slate-950 min-h-[380px] flex flex-col",children:[e.jsxs("div",{className:"px-4 py-2 bg-slate-900/90 text-slate-400 text-xs border-b border-slate-800 flex items-center justify-between font-mono",children:[e.jsx("span",{children:"<HTML Source Editor>"}),e.jsx("span",{className:"text-[10px] text-emerald-400 font-sans",children:"Perubahan otomatis sinkron ke pratinjau"})]}),e.jsx("textarea",{value:d||"",onChange:a=>n&&n(a.target.value),className:"w-full min-h-[350px] p-4 bg-slate-950 text-emerald-400 font-mono text-xs leading-relaxed border-none focus:outline-none focus:ring-0 resize-y",placeholder:"<!-- Ketik atau paste kode HTML kustom di sini... -->"})]})]})}export{L as R};
