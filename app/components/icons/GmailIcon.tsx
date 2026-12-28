/** Gmail "M" drawn as an outline, to match the Lucide icons it sits beside */
export default function GmailIcon({ size = 20, className }: { size?: number; className?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M2 18.5V6.6a2.4 2.4 0 0 1 3.9-1.9L12 9.5l6.1-4.8A2.4 2.4 0 0 1 22 6.6v11.9a1 1 0 0 1-1 1h-3.5v-8.2L12 15.6l-5.5-4.3v8.2H3a1 1 0 0 1-1-1z" />
        </svg>
    );
}
