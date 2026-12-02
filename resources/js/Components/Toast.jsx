import { useState, useEffect, useRef } from 'react';
import { usePage } from '@inertiajs/react';

export default function Toast() {
    const { props } = usePage();
    const flash = props.flash;

    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState('success');
    const timeoutRef = useRef(null);

    const showToast = (msg, msgType = 'success') => {
        setMessage(msg);
        setType(msgType);
        setVisible(true);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
            setVisible(false);
        }, 4000);
    };

    useEffect(() => {
        if (flash?.success) {
            showToast(flash.success, 'success');
        } else if (flash?.error) {
            showToast(flash.error, 'error');
        } else if (flash?.status) {
            showToast(flash.status, 'info');
        }
    }, [flash]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    if (!visible) return null;

    const typeClasses =
        type === 'success'
            ? 'bg-emerald-500/90 text-white border-emerald-400'
            : type === 'error'
            ? 'bg-rose-500/90 text-white border-rose-400'
            : 'bg-blue-500/90 text-white border-blue-400';

    return (
        <div
            className={`fixed top-24 right-6 z-[1070] max-w-sm rounded-xl p-4 shadow-2xl border backdrop-blur-xl transition-all duration-300 flex items-start gap-3 ${typeClasses}`}
        >
            <span className="text-xl">
                {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
            </span>
            <div className="flex-1 text-sm font-medium leading-relaxed">
                {message}
            </div>
            <button
                onClick={() => setVisible(false)}
                className="text-white/70 hover:text-white text-lg leading-none"
                type="button"
            >
                &times;
            </button>
        </div>
    );
}
