import { useState, useEffect, useRef, useCallback } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';
import Sortable from 'sortablejs';
import axios from 'axios';

export default function Index({ menus = [] }) {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);
    const [hasChanges, setHasChanges] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const sortableInstances = useRef([]);

    const initSortables = useCallback(() => {
        sortableInstances.current.forEach((inst) => inst.destroy());
        sortableInstances.current = [];

        const menuList = document.getElementById('menu-list');
        if (!menuList) return;

        const parentSortable = new Sortable(menuList, {
            animation: 180,
            handle: '.drag-handle',
            draggable: '.parent-menu-item',
            ghostClass: 'sortable-ghost',
            chosenClass: 'sortable-chosen',
            dragClass: 'sortable-drag',
            onEnd: () => {
                setHasChanges(true);
                setSaveSuccess(false);
            },
        });
        sortableInstances.current.push(parentSortable);

        const submenuLists = document.querySelectorAll('.submenu-list');
        submenuLists.forEach((el) => {
            const childSortable = new Sortable(el, {
                animation: 180,
                handle: '.drag-handle',
                draggable: '.child-menu-item',
                group: 'submenus',
                ghostClass: 'sortable-ghost',
                chosenClass: 'sortable-chosen',
                dragClass: 'sortable-drag',
                onEnd: () => {
                    setHasChanges(true);
                    setSaveSuccess(false);
                },
            });
            sortableInstances.current.push(childSortable);
        });
    }, []);

    useEffect(() => {
        initSortables();
        return () => {
            sortableInstances.current.forEach((inst) => inst.destroy());
            sortableInstances.current = [];
        };
    }, [menus, initSortables]);

    const saveOrder = async () => {
        if (isSaving) return;
        setIsSaving(true);

        const items = [];
        const parentElements = document.querySelectorAll('#menu-list > .parent-menu-item');
        parentElements.forEach((parentEl, parentIdx) => {
            const parentId = parentEl.dataset.id;
            items.push({
                id: parentId,
                order: parentIdx,
                parent_id: null,
            });

            const childElements = parentEl.querySelectorAll('.submenu-list > .child-menu-item');
            childElements.forEach((childEl, childIdx) => {
                items.push({
                    id: childEl.dataset.id,
                    order: childIdx,
                    parent_id: parentId,
                });
            });
        });

        try {
            const response = await axios.post('/admin/menus/reorder', { items });
            if (response.data?.success) {
                setHasChanges(false);
                setSaveSuccess(true);
                setTimeout(() => {
                    setSaveSuccess(false);
                }, 3500);
                router.reload({ preserveScroll: true, only: ['menus'] });
            }
        } catch (err) {
            console.error('Gagal menyimpan urutan menu:', err);
            alert('Terjadi kesalahan saat menyimpan urutan menu.');
        } finally {
            setIsSaving(false);
        }
    };

    const cancelChanges = () => {
        setHasChanges(false);
        router.reload({ preserveScroll: true });
    };

    const confirmDelete = (menu) => {
        setItemToDelete(menu);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = () => {
        if (itemToDelete) {
            router.delete(`/admin/menus/${itemToDelete.id}`, {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setItemToDelete(null);
                },
            });
        }
    };

    const parentMenus = menus
        .filter((m) => !m.parent_id)
        .sort((a, b) => (a.order || 0) - (b.order || 0));

    return (
        <AdminLayout title="Navigasi Website">
            <Head title="Manajemen Menu - Politeknik Krakatau" />

            <style>{`
                .sortable-ghost {
                    opacity: 0.35 !important;
                    background: rgba(99, 102, 241, 0.08) !important;
                    border: 2px dashed #6366f1 !important;
                    border-radius: 1rem;
                }
                .sortable-chosen {
                    box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.25) !important;
                }
                .sortable-drag {
                    opacity: 0.95 !important;
                    transform: rotate(1deg);
                }
            `}</style>

            <div className="space-y-8 animate-fade-in" id="menu-management">
                {/* Header & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Navigasi Website</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Seret dan lepas (drag &amp; drop) untuk mengatur urutan dan hierarki menu navigasi.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        {hasChanges && (
                            <button
                                onClick={saveOrder}
                                disabled={isSaving}
                                className="flex items-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl transition-all shadow-lg shadow-emerald-500/25 active:scale-95 font-bold text-sm cursor-pointer"
                                type="button"
                            >
                                {!isSaving ? (
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                )}
                                <span>{isSaving ? 'Menyimpan...' : 'Simpan Urutan'}</span>
                            </button>
                        )}

                        {hasChanges && (
                            <button
                                onClick={cancelChanges}
                                className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl transition-all font-semibold text-sm cursor-pointer"
                                type="button"
                            >
                                Batal
                            </button>
                        )}

                        <Link
                            href="/admin/menus/create"
                            className="group flex items-center px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-95 font-bold text-sm"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Tambah Menu</span>
                        </Link>
                    </div>
                </div>

                {/* Save Success Notification */}
                {saveSuccess && (
                    <div className="p-4 bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-600 dark:text-emerald-400 rounded-r-xl font-bold flex items-center gap-2">
                        <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Urutan menu berhasil disimpan!</span>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Menu Builder List */}
                    <div className="lg:col-span-2 space-y-4">
                        <div id="menu-list" className="space-y-3">
                            {parentMenus.map((parent) => {
                                const children = menus
                                    .filter((m) => m.parent_id === parent.id)
                                    .sort((a, b) => (a.order || 0) - (b.order || 0));

                                return (
                                    <div key={parent.id} className="parent-menu-item group" data-id={parent.id}>
                                        <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm group-hover:border-blue-300 dark:group-hover:border-blue-500/30 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div
                                                    className="drag-handle text-slate-400 hover:text-blue-600 dark:text-slate-600 dark:hover:text-blue-400 cursor-grab active:cursor-grabbing p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                                    title="Seret untuk memindahkan urutan"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 8h16M4 16h16" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h4 className="font-bold text-slate-800 dark:text-white">{parent.name}</h4>
                                                        {children.length > 0 && (
                                                            <span className="px-2 py-0.5 text-[10px] font-bold rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                                                                {children.length} Sub-menu
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 font-mono tracking-tighter">{parent.url}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={`/admin/menus/${parent.id}/edit`}
                                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all"
                                                    title="Edit Menu"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </Link>
                                                <button
                                                    onClick={() => confirmDelete(parent)}
                                                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-all"
                                                    title="Hapus Menu"
                                                    type="button"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Submenus List (Drop Target) */}
                                        <div className="submenu-list ml-12 mt-2 space-y-2 min-h-[6px]" data-parent={parent.id}>
                                            {children.map((child) => (
                                                <div
                                                    key={child.id}
                                                    className="child-menu-item flex items-center justify-between p-3 bg-slate-50/80 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all"
                                                    data-id={child.id}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className="drag-handle text-slate-400 hover:text-blue-600 dark:text-slate-600 dark:hover:text-blue-400 cursor-grab active:cursor-grabbing p-1 rounded hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
                                                            title="Seret untuk mengubah urutan"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 8h16M4 16h16" />
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h5 className="text-sm font-bold text-slate-700 dark:text-slate-300">{child.name}</h5>
                                                            <p className="text-[9px] text-slate-400 font-mono">{child.url}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Link
                                                            href={`/admin/menus/${child.id}/edit`}
                                                            className="p-1.5 text-slate-400 hover:text-blue-600 rounded-xl transition-all"
                                                            title="Edit Sub-menu"
                                                        >
                                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                        </Link>
                                                        <button
                                                            onClick={() => confirmDelete(child)}
                                                            className="p-1.5 text-slate-400 hover:text-rose-500 rounded-xl transition-all"
                                                            title="Hapus Sub-menu"
                                                            type="button"
                                                        >
                                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}

                            {menus.length === 0 && (
                                <div className="p-12 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-center">
                                    <p className="text-slate-500">Belum ada menu. Klik tombol di atas untuk menambah.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Help & Stats Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white rounded-xl p-6 shadow-xl shadow-blue-500/20">
                            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Tips Mengatur Menu
                            </h3>
                            <ul className="text-sm space-y-3 text-blue-100">
                                <li className="flex items-start gap-2">
                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                                    Seret ikon garis sejajar pada menu untuk memindahkan posisi naik atau turun.
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                                    Sub-menu dapat dipindahkan urutannya atau dipindahkan ke menu induk lainnya.
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                                    Klik tombol <strong>Simpan Urutan</strong> setelah selesai mengatur posisi menu.
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-800 dark:text-white mb-4">Statistik</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">Total Item</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{menus.length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">Menu Utama</span>
                                    <span className="font-bold text-blue-600">{menus.filter((m) => !m.parent_id).length}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">Sub-menu</span>
                                    <span className="font-bold text-emerald-600">{menus.filter((m) => m.parent_id).length}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating Notification for Unsaved Changes */}
                {hasChanges && (
                    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-6 py-3.5 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-5">
                        <div className="flex items-center gap-2.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                            <span className="text-sm font-medium">Urutan menu telah berubah.</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={saveOrder}
                                disabled={isSaving}
                                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                                type="button"
                            >
                                {!isSaving ? (
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        />
                                    </svg>
                                )}
                                <span>{isSaving ? 'Menyimpan...' : 'Simpan'}</span>
                            </button>
                            <button
                                onClick={cancelChanges}
                                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium text-xs transition-all cursor-pointer"
                                type="button"
                            >
                                Batal
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <DeleteConfirmModal
                show={isDeleteModalOpen}
                title="Hapus Menu"
                message={`Apakah Anda yakin ingin menghapus menu '${itemToDelete?.name}'? Sub-menu yang berada di bawahnya juga dapat terpengaruh.`}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
