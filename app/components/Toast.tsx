'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Check, X } from 'lucide-react';

export interface ToastMessage {
    type: 'success' | 'error';
    title: string;
    text: string;
}

/** Small message at the top of the screen. Closes by itself after 6 seconds. Pass a new object to show it again. */
export default function Toast({ message, onClose }: { message: ToastMessage | null; onClose: () => void }) {
    useEffect(() => {
        if (!message) return;
        let timer: ReturnType<typeof setTimeout>;
        // Only counts while the page is on screen, so it is still there when someone comes back from WhatsApp
        const start = () => {
            clearTimeout(timer);
            if (!document.hidden) timer = setTimeout(onClose, 6000);
        };
        start();
        document.addEventListener('visibilitychange', start);
        return () => {
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', start);
        };
    }, [message, onClose]);

    if (!message) return null;
    const isError = message.type === 'error';

    // Placed directly in the body, because the form card would clip it
    return createPortal(
        <div className="fixed top-24 inset-x-4 sm:left-auto sm:right-8 z-[60] sm:w-96">
            <div role={isError ? 'alert' : 'status'} className="toast-in flex items-start gap-4 rounded-2xl bg-charcoal p-4 text-white shadow-2xl border border-gold-primary/40">
                <span className={`flex w-10 h-10 shrink-0 items-center justify-center rounded-full ${isError ? 'bg-red-100 text-red-700' : 'bg-gold-gradient text-charcoal'}`}>
                    {isError ? <AlertCircle size={20} aria-hidden="true" /> : <Check size={20} strokeWidth={3} aria-hidden="true" />}
                </span>
                <div className="flex-1">
                    <p className="font-semibold">{message.title}</p>
                    <p className="mt-0.5 text-gray-300 leading-snug">{message.text}</p>
                </div>
                <button type="button" onClick={onClose} aria-label="Close message" className="-mr-1 -mt-1 p-2 text-gray-300 hover:text-white transition-colors cursor-pointer">
                    <X size={18} />
                </button>
            </div>
        </div>,
        document.body
    );
}
