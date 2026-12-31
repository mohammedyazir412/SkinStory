'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { trackLead } from '../lib/analytics';
import { site } from '../lib/site';

/** Google Analytics, plus an event for every tap on a phone number or WhatsApp link. Loads nothing until site.gaId is set. */
export default function Analytics() {
    useEffect(() => {
        if (!site.gaId) return;
        const onClick = (event: MouseEvent) => {
            const href = event.target instanceof Element ? event.target.closest('a')?.href ?? '' : '';
            if (href.startsWith('tel:')) trackLead('phone_click');
            else if (href.startsWith('https://wa.me/')) trackLead('whatsapp_click');
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, []);

    if (!site.gaId) return null;
    return (
        <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
                {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
        </>
    );
}
