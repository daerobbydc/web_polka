import { useState, useRef } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

export default function Index({
    media = { data: [], links: [] },
    filters = { search: '', type: 'all', sort: 'latest' },
    stats = { total_files: 0, total_images: 0, total_documents: 0, total_size: '0 B' },
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [currentType, setCurrentType] = useState(filters.type || 'all');
    const [currentSort, setCurrentSort] = useState(filters.sort || 'latest');
    const [viewMode, setViewMode] = useState('grid');

    const [showUploadZone, setShowUploadZone] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const fileInput = useRef(null);
    const [isUploading, setIsUploading] = useState(false);

    const [selectedMedia, setSelectedMedia] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    const editForm = useForm({
        title: '',
        alt_text: '',
    });

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const searchTimeout = useRef(null);

    const applyFilters = (nextSearch, nextType, nextSort) => {
        router.get(
            '/admin/media',
            {
                search: nextSearch,
                type: nextType,
                sort: nextSort,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearch(val);
        clearTimeout(searchTimeout.current);
        searchTimeout.current = setTimeout(() => {
            applyFilters(val, currentType, currentSort);
        }, 400);
    };

    const setType = (type) => {
        setCurrentType(type);
        applyFilters(search, type, currentSort);
    };

    const setSort = (sort) => {
        setCurrentSort(sort);
        applyFilters(search, currentType, sort);
    };

    const uploadFiles = (files) => {
        setIsUploading(true);
        router.post(
            '/admin/media',
            { files },
            {
                forceFormData: true,
                onSuccess: () => {
                    if (fileInput.current) fileInput.current.value = '';
                    setShowUploadZone(false);
                    setIsUploading(false);
                },
                onError: () => {
                    setIsUploading(false);
                },
            }
        );
    };

    const handleFilesSelect = (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 0) {
            uploadFiles(files);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files || []);
        if (files.length > 0) {
            uploadFiles(files);
        }
    };

    const openDetail = (item) => {
        setSelectedMedia(item);
        editForm.setData({
            title: item.title || '',
            alt_text: item.alt_text || '',
        });
        setCopySuccess(false);
        setShowDetailModal(true);
    };

    const closeDetail = () => {
        setShowDetailModal(false);
        setSelectedMedia(null);
    };

    const saveDetail = () => {
        if (!selectedMedia) return;
        editForm.put(`/admin/media/${selectedMedia.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setSelectedMedia((prev) =>
                    prev
                        ? {
                              ...prev,
                              title: editForm.data.title,
                              alt_text: editForm.data.alt_text,
                          }
                        : null
                );
            },
        });
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(true);
            setTimeout(() => {
                setCopySuccess(false);
            }, 2000);
        });
    };

    const confirmDelete = (item) => {
        setDeleteTarget(item);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        const targetId = deleteTarget.id;
        router.delete(`/admin/media/${targetId}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setDeleteTarget(null);
                if (selectedMedia && selectedMedia.id === targetId) {
                    closeDetail();
                }
            },
        });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const getFileIcon = (ext) => {
        const lower = (ext || '').toLowerCase();
        if (['pdf'].includes(lower)) return 'PDF';
        if (['doc', 'docx'].includes(lower)) return 'DOC';
        if (['xls', 'xlsx', 'csv'].includes(lower)) return 'XLS';
        if (['zip', 'rar', '7z'].includes(lower)) return 'ZIP';
        return lower.toUpperCase();
    };

    return (
        <AdminLayout title="Media Library" subtitle="Kelola seluruh aset gambar dan dokumen digital kampus">
            <Head title="Media Library - Politeknik Krakatau" />

            <div className="space-y-6">
                {/* Top Header & Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Media Library</h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Penyimpanan terpusat untuk foto, brosur, berkas PDF, dan lampiran resmi.
                        </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <button
                            onClick={() => setShowUploadZone((prev) => !prev)}
                            type="button"
                            className="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span>{showUploadZone ? 'Tutup Upload' : 'Unggah Berkas'}</span>
                        </button>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[11px] font-medium text-slate-400 block">Total Berkas</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 block">{stats.total_files}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[11px] font-medium text-slate-400 block">Gambar (WebP)</span>
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-0.5 block">{stats.total_images}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[11px] font-medium text-slate-400 block">Dokumen & Arsip</span>
                        <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 block">{stats.total_documents}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                        <span className="text-[11px] font-medium text-slate-400 block">Kapasitas Terpakai</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 block">{stats.total_size}</span>
                    </div>
                </div>

                {/* Drag & Drop Upload Zone (Collapsible) */}
                {showUploadZone && (
                    <div
                        className={`p-6 rounded-xl border-2 border-dashed transition-all ${
                            isDragging
                                ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20'
                                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                        }`}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                        }}
                        onDragLeave={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                        }}
                        onDrop={handleDrop}
                    >
                        <div className="max-w-md mx-auto text-center space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Tarik & Lepas Berkas ke Sini</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    Mendukung format gambar (JPG, PNG, WEBP) & dokumen (PDF, Word, Excel, ZIP) hingga 20MB per file.
                                </p>
                            </div>

                            <div className="flex items-center justify-center gap-2 pt-2">
                                <label className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors shadow-xs">
                                    <span>Pilih Berkas dari Komputer</span>
                                    <input
                                        ref={fileInput}
                                        type="file"
                                        multiple
                                        className="hidden"
                                        onChange={handleFilesSelect}
                                    />
                                </label>
                            </div>

                            {isUploading && (
                                <div className="pt-3">
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                                        <div className="bg-blue-600 h-1.5 rounded-full animate-pulse w-full" />
                                    </div>
                                    <p className="text-[11px] text-slate-500 mt-1 font-medium">Sedang mengoptimasi & mengunggah berkas...</p>
                                </div>
                            )}

                            <div className="flex items-center justify-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 pt-1">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span>Gambar otomatis dikonversi ke WebP untuk performa maksimal</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Filter & Search Toolbar */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                    {/* Type Tabs */}
                    <div className="flex items-center gap-1 overflow-x-auto">
                        <button
                            onClick={() => setType('all')}
                            type="button"
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                                currentType === 'all'
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                        >
                            Semua
                        </button>
                        <button
                            onClick={() => setType('image')}
                            type="button"
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                                currentType === 'image'
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                        >
                            Gambar ({stats.total_images})
                        </button>
                        <button
                            onClick={() => setType('document')}
                            type="button"
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                                currentType === 'document'
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                        >
                            Dokumen ({stats.total_documents})
                        </button>
                    </div>

                    {/* Right search, sort & view mode */}
                    <div className="flex items-center gap-2.5">
                        <div className="relative flex-1 sm:w-60">
                            <svg className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                value={search}
                                onChange={handleSearchChange}
                                type="text"
                                placeholder="Cari berkas..."
                                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <select
                            value={currentSort}
                            onChange={(e) => setSort(e.target.value)}
                            className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-300 outline-none"
                        >
                            <option value="latest">Terbaru</option>
                            <option value="oldest">Terlama</option>
                            <option value="size_desc">Ukuran (Besar)</option>
                            <option value="size_asc">Ukuran (Kecil)</option>
                        </select>

                        <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-800/60">
                            <button
                                onClick={() => setViewMode('grid')}
                                type="button"
                                className={`p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white ${
                                    viewMode === 'grid' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : ''
                                }`}
                                title="Tampilan Grid"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                type="button"
                                className={`p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-white ${
                                    viewMode === 'list' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs' : ''
                                }`}
                                title="Tampilan Tabel"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Empty / Grid / List */}
                {!media.data || media.data.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white">Belum Ada Berkas</h4>
                        <p className="text-xs text-slate-500 mt-1">Unggah berkas pertama Anda atau sesuaikan kata kunci pencarian.</p>
                        <button
                            onClick={() => setShowUploadZone(true)}
                            type="button"
                            className="mt-4 px-3.5 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-xs"
                        >
                            Mulai Unggah Berkas
                        </button>
                    </div>
                ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                        {media.data.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => openDetail(item)}
                                className="group relative rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden cursor-pointer hover:border-blue-500/50 hover:shadow-sm transition-all flex flex-col"
                            >
                                <div className="aspect-square w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden relative">
                                    {item.is_image ? (
                                        <img
                                            src={item.url}
                                            alt={item.alt_text || item.original_name}
                                            loading="lazy"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                                            <span className="text-xs font-black px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 tracking-wider">
                                                {getFileIcon(item.extension)}
                                            </span>
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                copyToClipboard(item.url);
                                            }}
                                            type="button"
                                            className="p-1.5 rounded-xl bg-white/90 text-slate-800 hover:bg-white text-xs font-semibold shadow-xs"
                                            title="Salin URL Berkas"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                confirmDelete(item);
                                            }}
                                            type="button"
                                            className="p-1.5 rounded-xl bg-rose-500 text-white hover:bg-rose-600 text-xs shadow-xs"
                                            title="Hapus Berkas"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="p-2.5 flex-1 flex flex-col justify-between">
                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate" title={item.original_name}>
                                        {item.title || item.original_name}
                                    </p>
                                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                                        <span>{item.formatted_size}</span>
                                        {item.dimensions ? (
                                            <span>{item.dimensions}</span>
                                        ) : (
                                            <span>{item.extension.toUpperCase()}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[10px] font-semibold border-b border-slate-200 dark:border-slate-800">
                                    <tr>
                                        <th className="p-3 w-14">Preview</th>
                                        <th className="p-3">Nama Berkas</th>
                                        <th className="p-3">Tipe</th>
                                        <th className="p-3">Ukuran</th>
                                        <th className="p-3">Dimensi</th>
                                        <th className="p-3">Pengunggah</th>
                                        <th className="p-3">Tanggal</th>
                                        <th className="p-3 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                                    {media.data.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                                            <td className="p-3">
                                                <div
                                                    className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center cursor-pointer"
                                                    onClick={() => openDetail(item)}
                                                >
                                                    {item.is_image ? (
                                                        <img src={item.url} className="w-full h-full object-cover" alt="" />
                                                    ) : (
                                                        <span className="text-[10px] font-bold text-slate-500">{getFileIcon(item.extension)}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-3">
                                                <button
                                                    onClick={() => openDetail(item)}
                                                    type="button"
                                                    className="text-left font-semibold text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 truncate max-w-xs block"
                                                >
                                                    {item.title || item.original_name}
                                                </button>
                                                <span className="text-[11px] text-slate-400 block truncate max-w-xs">{item.original_name}</span>
                                            </td>
                                            <td className="p-3 uppercase font-medium text-slate-500">{item.extension}</td>
                                            <td className="p-3 text-slate-600 dark:text-slate-400">{item.formatted_size}</td>
                                            <td className="p-3 text-slate-500">{item.dimensions || '-'}</td>
                                            <td className="p-3 text-slate-500">{item.user?.name || '-'}</td>
                                            <td className="p-3 text-slate-500">{formatDate(item.created_at)}</td>
                                            <td className="p-3 text-right space-x-1 whitespace-nowrap">
                                                <button
                                                    onClick={() => copyToClipboard(item.url)}
                                                    type="button"
                                                    className="px-2 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded font-medium text-[11px] transition-colors"
                                                >
                                                    Salin URL
                                                </button>
                                                <button
                                                    onClick={() => openDetail(item)}
                                                    type="button"
                                                    className="px-2 py-1 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded font-medium text-[11px] transition-colors"
                                                >
                                                    Detail
                                                </button>
                                                <button
                                                    onClick={() => confirmDelete(item)}
                                                    type="button"
                                                    className="px-2 py-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded font-medium text-[11px] transition-colors"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Pagination */}
                <AdminPagination links={media.links} />

                {/* Detail Modal / Drawer */}
                {showDetailModal && selectedMedia && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-xl animate-fade-in">
                            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Detail Berkas</h3>
                                <button onClick={closeDetail} className="text-slate-400 hover:text-slate-600 dark:hover:text-white" type="button">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="p-5 overflow-y-auto space-y-5 flex-1">
                                <div className="w-full max-h-64 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden p-2">
                                    {selectedMedia.is_image ? (
                                        <img
                                            src={selectedMedia.url}
                                            alt={selectedMedia.alt_text || selectedMedia.original_name}
                                            className="max-h-60 max-w-full object-contain rounded-xl shadow-xs"
                                        />
                                    ) : (
                                        <div className="text-center py-8">
                                            <span className="text-xl font-bold text-slate-500 uppercase px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700">
                                                {getFileIcon(selectedMedia.extension)}
                                            </span>
                                            <p className="text-xs text-slate-500 mt-2 font-medium">{selectedMedia.original_name}</p>
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Tautan Publik (URL)</label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            readOnly
                                            value={selectedMedia.url}
                                            className="flex-1 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 select-all outline-none"
                                        />
                                        <button
                                            onClick={() => copyToClipboard(selectedMedia.url)}
                                            type="button"
                                            className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-xs flex-shrink-0 flex items-center gap-1.5"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                            <span>{copySuccess ? 'Tersalin!' : 'Salin URL'}</span>
                                        </button>
                                        <a
                                            href={selectedMedia.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="p-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs"
                                            title="Buka Berkas di Tab Baru"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs">
                                    <div>
                                        <span className="text-slate-400 block text-[10px]">Ukuran</span>
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedMedia.formatted_size}</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block text-[10px]">Dimensi</span>
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedMedia.dimensions || '-'}</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block text-[10px]">Tipe Berkas</span>
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedMedia.mime_type}</span>
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block text-[10px]">Diupload</span>
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">{formatDate(selectedMedia.created_at)}</span>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-2">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Judul Tampilan</label>
                                        <input
                                            value={editForm.data.title}
                                            onChange={(e) => editForm.setData('title', e.target.value)}
                                            type="text"
                                            className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>

                                    {selectedMedia.is_image && (
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Alt Text (SEO & Aksesibilitas)</label>
                                            <input
                                                value={editForm.data.alt_text}
                                                onChange={(e) => editForm.setData('alt_text', e.target.value)}
                                                type="text"
                                                placeholder="Deskripsi singkat gambar untuk mesin pencari..."
                                                className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-center justify-between">
                                <button
                                    onClick={() => confirmDelete(selectedMedia)}
                                    type="button"
                                    className="px-3 py-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-semibold rounded-xl transition-colors"
                                >
                                    Hapus Berkas Ini
                                </button>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={closeDetail}
                                        type="button"
                                        className="px-3 py-1.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold rounded-xl transition-colors"
                                    >
                                        Tutup
                                    </button>
                                    <button
                                        onClick={saveDetail}
                                        type="button"
                                        disabled={editForm.processing}
                                        className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-xs disabled:opacity-50"
                                    >
                                        {editForm.processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <DeleteConfirmModal
                    show={showDeleteModal}
                    title="Hapus Berkas?"
                    message={`Apakah Anda yakin ingin menghapus '${deleteTarget?.original_name}'? Berkas fisik di penyimpanan server juga akan dihapus permanen.`}
                    onClose={() => setShowDeleteModal(false)}
                    onConfirm={handleDelete}
                />
            </div>
        </AdminLayout>
    );
}
