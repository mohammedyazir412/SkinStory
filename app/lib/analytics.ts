type Gtag = (command: 'event', name: string, details: Record<string, string>) => void;

/** Sends one lead to Google Analytics. Does nothing until site.gaId is set. */
export function trackLead(name: 'phone_click' | 'whatsapp_click' | 'booking_form' | 'contact_form') {
    (window as Window & { gtag?: Gtag }).gtag?.('event', name, { page_path: window.location.pathname });
}
