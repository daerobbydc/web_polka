import { useState, useMemo } from 'react';

/**
 * Parse curriculum string (JSON array, HTML list, or comma-separated text) into table rows.
 */
export function parseCurriculumData(raw) {
    if (!raw) return { mode: 'table', rows: [] };
    if (Array.isArray(raw)) return { mode: 'table', rows: raw };
    if (typeof raw === 'string') {
        const trimmed = raw.trim();
        if (trimmed.startsWith('[')) {
            try {
                const parsed = JSON.parse(trimmed);
                if (Array.isArray(parsed)) {
                    return { mode: 'table', rows: parsed };
                }
            } catch {
                // continue to legacy text/html parsing
            }
        }

        // Parse legacy comma/newline/HTML list curriculum into structured table rows
        const normalized = trimmed
            .replace(/<\/(li|p|div|tr)>/gi, '\n')
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<[^>]*>?/gm, '');

        const items = normalized
            .split(/[\n,;]+/)
            .map((s) => s.trim())
            .filter(Boolean);

        if (items.length > 0) {
            const rows = items.map((name, idx) => ({
                semester: Math.min(8, Math.floor(idx / 2) + 1),
                code: `MK-${String(idx + 1).padStart(2, '0')}`,
                name,
                sks: 3,
                type: 'Teori & Praktik',
            }));
            return { mode: 'table', rows, fromLegacy: true };
        }
    }
    return { mode: 'table', rows: [] };
}

/**
 * Public read-only curriculum table grouped by semester with filter pills.
 */
export function CurriculumTableView({ curriculum }) {
    const [selectedSemester, setSelectedSemester] = useState('ALL');
    const parsed = useMemo(() => parseCurriculumData(curriculum), [curriculum]);

    const semesters = useMemo(() => {
        if (parsed.mode !== 'table') return [];
        const groups = {};
        parsed.rows.forEach((row) => {
            const sem = Number(row.semester) || 1;
            if (!groups[sem]) groups[sem] = [];
            groups[sem].push(row);
        });
        return Object.keys(groups)
            .map(Number)
            .sort((a, b) => a - b)
            .map((sem) => ({
                semester: sem,
                rows: groups[sem],
                totalSks: groups[sem].reduce((sum, r) => sum + (Number(r.sks) || 0), 0),
            }));
    }, [parsed]);

    const totalSks = useMemo(() => semesters.reduce((sum, s) => sum + s.totalSks, 0), [semesters]);

    if (!curriculum) {
        return <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada data kurikulum.</p>;
    }

    if (parsed.mode === 'html') {
        return (
            <div
                className="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium"
                dangerouslySetInnerHTML={{ __html: parsed.html }}
            />
        );
    }

    if (semesters.length === 0) {
        return <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada mata kuliah pada kurikulum ini.</p>;
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {parsed.rows.length} Mata Kuliah • Total {totalSks} SKS
                </p>
                {semesters.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                        <button
                            type="button"
                            onClick={() => setSelectedSemester('ALL')}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                selectedSemester === 'ALL'
                                    ? 'bg-[#061844] text-amber-300'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                        >
                            Semua
                        </button>
                        {semesters.map((s) => (
                            <button
                                key={s.semester}
                                type="button"
                                onClick={() => setSelectedSemester(String(s.semester))}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                    selectedSemester === String(s.semester)
                                        ? 'bg-[#061844] text-amber-300'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                }`}
                            >
                                Sem {s.semester}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="space-y-5">
                {semesters
                    .filter((s) => selectedSemester === 'ALL' || String(s.semester) === selectedSemester)
                    .map((semGroup) => (
                        <div key={semGroup.semester} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                            <div className="px-4 py-3 bg-[#061844] text-white flex items-center justify-between">
                                <span className="text-sm font-black">Semester {semGroup.semester}</span>
                                <span className="px-2.5 py-0.5 rounded-xl bg-amber-500 text-[#061844] text-xs font-black">
                                    {semGroup.totalSks} SKS
                                </span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse text-sm">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            <th className="px-4 py-2.5 w-12">No</th>
                                            <th className="px-4 py-2.5 w-28">Kode</th>
                                            <th className="px-4 py-2.5">Mata Kuliah</th>
                                            <th className="px-4 py-2.5 w-20 text-center">SKS</th>
                                            <th className="px-4 py-2.5 w-36">Jenis</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {semGroup.rows.map((mk, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                                                <td className="px-4 py-2.5 text-xs text-slate-400 font-bold">{idx + 1}</td>
                                                <td className="px-4 py-2.5 text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                                                    {mk.code || '-'}
                                                </td>
                                                <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">{mk.name}</td>
                                                <td className="px-4 py-2.5 text-center font-bold text-slate-800 dark:text-slate-200">
                                                    {mk.sks || 0}
                                                </td>
                                                <td className="px-4 py-2.5">
                                                    <span
                                                        className={`inline-block px-2.5 py-0.5 rounded-xl text-[11px] font-bold ${
                                                            mk.type === 'Praktik'
                                                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                                                : mk.type === 'Teori'
                                                                ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                                                                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                                        }`}
                                                    >
                                                        {mk.type || 'Teori & Praktik'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
}

/**
 * Interactive table builder for study program curriculum in Admin Create/Edit forms.
 */
export default function CurriculumTableEditor({ value, onChange }) {
    const initial = useMemo(() => parseCurriculumData(value), []);
    const [rows, setRows] = useState(
        initial.mode === 'table' && initial.rows.length > 0
            ? initial.rows
            : [{ semester: 1, code: '', name: '', sks: 3, type: 'Teori & Praktik' }]
    );
    const [hasLegacyHtml, setHasLegacyHtml] = useState(Boolean(initial.fromLegacy));

    const emitChange = (nextRows) => {
        setRows(nextRows);
        const cleaned = nextRows.filter((r) => (r.name && r.name.trim() !== '') || (r.code && r.code.trim() !== ''));
        onChange(cleaned.length > 0 ? JSON.stringify(cleaned) : '');
    };

    const addRow = (defaultSemester) => {
        const lastSem = rows.length > 0 ? Number(rows[rows.length - 1].semester) || 1 : 1;
        emitChange([
            ...rows,
            {
                semester: defaultSemester || lastSem,
                code: '',
                name: '',
                sks: 3,
                type: 'Teori & Praktik',
            },
        ]);
    };

    const updateRow = (index, field, val) => {
        const next = rows.map((row, idx) => (idx === index ? { ...row, [field]: val } : row));
        emitChange(next);
    };

    const removeRow = (index) => {
        const next = rows.filter((_, idx) => idx !== index);
        emitChange(next);
    };

    const totalSks = rows.reduce((sum, r) => sum + (Number(r.sks) || 0), 0);

    return (
        <div className="space-y-3">
            {hasLegacyHtml && (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-300">
                    <span>
                        Data kurikulum sebelumnya masih berformat teks HTML. Mengisi tabel di bawah akan menggantinya dengan format tabel terstruktur.
                    </span>
                    <button
                        type="button"
                        onClick={() => setHasLegacyHtml(false)}
                        className="font-bold underline cursor-pointer"
                    >
                        Tutup info
                    </button>
                </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/60 px-4 py-3 rounded-xl border border-slate-200/80 dark:border-white/10">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
                    <span className="px-2.5 py-1 rounded-xl bg-[#061844] text-amber-300">
                        {rows.filter((r) => r.name?.trim()).length} Mata Kuliah
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-blue-600/10 text-blue-700 dark:text-blue-300">
                        Total {totalSks} SKS
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => addRow()}
                    className="px-3.5 py-2 bg-[#061844] hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Tambah Mata Kuliah</span>
                </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                            <th className="px-3 py-3 w-28">Semester</th>
                            <th className="px-3 py-3 w-32">Kode MK</th>
                            <th className="px-3 py-3 min-w-[220px]">Nama Mata Kuliah</th>
                            <th className="px-3 py-3 w-20">SKS</th>
                            <th className="px-3 py-3 w-40">Jenis</th>
                            <th className="px-3 py-3 w-14 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/5 bg-white dark:bg-slate-900 text-sm">
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-4 py-8 text-center text-xs text-slate-400">
                                    Belum ada mata kuliah. Klik &quot;Tambah Mata Kuliah&quot; untuk mulai mengisi tabel kurikulum.
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                                    <td className="p-2">
                                        <select
                                            value={row.semester || 1}
                                            onChange={(e) => updateRow(idx, 'semester', Number(e.target.value))}
                                            className="w-full px-2.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-blue-500"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                                                <option key={s} value={s}>
                                                    Sem {s}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="p-2">
                                        <input
                                            type="text"
                                            value={row.code || ''}
                                            onChange={(e) => updateRow(idx, 'code', e.target.value)}
                                            placeholder="MK101"
                                            className="w-full px-2.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-mono text-slate-800 dark:text-white outline-none focus:border-blue-500"
                                        />
                                    </td>
                                    <td className="p-2">
                                        <input
                                            type="text"
                                            value={row.name || ''}
                                            onChange={(e) => updateRow(idx, 'name', e.target.value)}
                                            placeholder="Nama mata kuliah..."
                                            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-medium text-slate-800 dark:text-white outline-none focus:border-blue-500"
                                        />
                                    </td>
                                    <td className="p-2">
                                        <input
                                            type="number"
                                            min={1}
                                            max={12}
                                            value={row.sks ?? 2}
                                            onChange={(e) => updateRow(idx, 'sks', Number(e.target.value))}
                                            className="w-full px-2.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-bold text-center text-slate-800 dark:text-white outline-none focus:border-blue-500"
                                        />
                                    </td>
                                    <td className="p-2">
                                        <select
                                            value={row.type || 'Teori & Praktik'}
                                            onChange={(e) => updateRow(idx, 'type', e.target.value)}
                                            className="w-full px-2.5 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 rounded-xl text-xs font-semibold text-slate-800 dark:text-white outline-none focus:border-blue-500"
                                        >
                                            <option value="Teori">Teori</option>
                                            <option value="Praktik">Praktik</option>
                                            <option value="Teori & Praktik">Teori &amp; Praktik</option>
                                        </select>
                                    </td>
                                    <td className="p-2 text-center">
                                        <button
                                            type="button"
                                            onClick={() => removeRow(idx)}
                                            className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-colors cursor-pointer"
                                            title="Hapus baris"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
