export default function ProgramAccreditationEditor({ value = [], onChange }) {
    const items = Array.isArray(value) ? value : [];

    const addItem = () => {
        onChange([
            ...items,
            {
                id: null,
                grade: 'Baik Sekali',
                sk_number: '',
                agency: 'BAN-PT',
                valid_from: '',
                valid_until: '',
                is_active: items.length === 0,
                notes: '',
                certificate_file: null,
                existing_certificate: '',
                remove_certificate: false,
            },
        ]);
    };

    const removeItem = (idx) => {
        onChange(items.filter((_, i) => i !== idx));
    };

    const updateField = (idx, field, val) => {
        const next = items.map((item, i) => {
            if (field === 'is_active' && val === true) {
                return { ...item, is_active: i === idx };
            }
            if (i !== idx) return item;
            return { ...item, [field]: val };
        });
        onChange(next);
    };

    const handleFileChange = (idx, file) => {
        const next = items.map((item, i) =>
            i === idx
                ? {
                      ...item,
                      certificate_file: file || null,
                      remove_certificate: false,
                  }
                : item
        );
        onChange(next);
    };

    return (
        <div className="space-y-4 p-5 rounded-xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200 dark:border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h4 className="text-sm font-black text-slate-800 dark:text-white">
                        Riwayat &amp; Sertifikat Akreditasi ({items.length})
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Catat riwayat akreditasi dari waktu ke waktu beserta file SK/Sertifikat (PDF atau gambar, maks. 5MB).
                    </p>
                </div>
                <button
                    type="button"
                    onClick={addItem}
                    className="px-4 py-2 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer"
                >
                    + Tambah Riwayat
                </button>
            </div>

            {items.length === 0 ? (
                <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500 dark:text-slate-400">
                    Belum ada riwayat akreditasi. Klik <strong>+ Tambah Riwayat</strong> untuk menambahkan.
                </div>
            ) : (
                <div className="space-y-4">
                    {items.map((item, idx) => (
                        <div
                            key={item.id ?? `new-${idx}`}
                            className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-xs"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-3">
                                    <span className="px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[11px] font-black">
                                        #{idx + 1}
                                    </span>
                                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={!!item.is_active}
                                            onChange={(e) => updateField(idx, 'is_active', e.target.checked)}
                                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span>Akreditasi Aktif Saat Ini</span>
                                    </label>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeItem(idx)}
                                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                                >
                                    Hapus
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                                        Peringkat / Status *
                                    </label>
                                    <input
                                        type="text"
                                        value={item.grade || ''}
                                        onChange={(e) => updateField(idx, 'grade', e.target.value)}
                                        placeholder="Baik Sekali / Unggul / B"
                                        required
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                                        Lembaga Akreditasi
                                    </label>
                                    <input
                                        type="text"
                                        value={item.agency || ''}
                                        onChange={(e) => updateField(idx, 'agency', e.target.value)}
                                        placeholder="BAN-PT / LAM-INFOKOM"
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                                        Berlaku Mulai
                                    </label>
                                    <input
                                        type="date"
                                        value={item.valid_from || ''}
                                        onChange={(e) => updateField(idx, 'valid_from', e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                                        Berlaku Sampai
                                    </label>
                                    <input
                                        type="date"
                                        value={item.valid_until || ''}
                                        onChange={(e) => updateField(idx, 'valid_until', e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                                        Nomor SK Akreditasi
                                    </label>
                                    <input
                                        type="text"
                                        value={item.sk_number || ''}
                                        onChange={(e) => updateField(idx, 'sk_number', e.target.value)}
                                        placeholder="Contoh: 1234/SK/BAN-PT/Ak/S1/V/2025"
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                                        Catatan (Opsional)
                                    </label>
                                    <input
                                        type="text"
                                        value={item.notes || ''}
                                        onChange={(e) => updateField(idx, 'notes', e.target.value)}
                                        placeholder="Contoh: Re-akreditasi siklus 2025-2030"
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                <div className="flex flex-wrap items-center gap-3">
                                    <label className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-xl cursor-pointer transition-colors">
                                        {item.certificate_file ? 'Ganti File Sertifikat' : 'Upload Sertifikat (PDF/Gambar)'}
                                        <input
                                            type="file"
                                            accept=".pdf,image/*"
                                            onChange={(e) => handleFileChange(idx, e.target.files?.[0])}
                                            className="hidden"
                                        />
                                    </label>
                                    {item.certificate_file && (
                                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                            File baru: {item.certificate_file.name}
                                        </span>
                                    )}
                                    {!item.certificate_file && item.existing_certificate && !item.remove_certificate && (
                                        <a
                                            href={`/storage/${item.existing_certificate}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
                                        >
                                            Lihat File Tersimpan ↗
                                        </a>
                                    )}
                                </div>

                                {(item.existing_certificate && !item.remove_certificate) && (
                                    <button
                                        type="button"
                                        onClick={() => updateField(idx, 'remove_certificate', true)}
                                        className="text-xs font-semibold text-slate-400 hover:text-red-500 cursor-pointer"
                                    >
                                        Hapus File
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
