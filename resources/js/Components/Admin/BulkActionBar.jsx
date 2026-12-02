/**
 * Reusable bulk action bar shown when table rows are selected.
 */
export default function BulkActionBar({ selectedCount, onClear, actions = [] }) {
    if (selectedCount === 0) return null;

    return (
        <div className="bg-[#061844] text-white px-5 py-3 rounded-xl shadow-lg border border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
                <span className="px-2.5 py-0.5 rounded-xl bg-amber-500 text-[#061844] font-black text-xs">
                    {selectedCount}
                </span>
                <span>item terpilih</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                {actions.map((action) => (
                    <button
                        key={action.key}
                        type="button"
                        onClick={action.onClick}
                        className={
                            action.className ||
                            'px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer bg-white/10 hover:bg-white/20 text-white'
                        }
                    >
                        {action.label}
                    </button>
                ))}
                <button
                    type="button"
                    onClick={onClear}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                    Batal
                </button>
            </div>
        </div>
    );
}
