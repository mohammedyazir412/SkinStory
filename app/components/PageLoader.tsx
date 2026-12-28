'use client';

import { usePathname } from 'next/navigation';

/**
 * Short branded curtain shown on first load and each time the page changes.
 * It lifts by CSS alone (globals.css), so it can never get stuck if JavaScript is slow or fails.
 */
export default function PageLoader() {
    const pathname = usePathname();

    return (
        // A new key restarts the animation for each page
        <div key={pathname} aria-hidden="true" className="page-loader">
            <div className="relative w-32 h-32 sm:w-36 sm:h-36">
                <div className="loader-ring absolute inset-0" />
                <div className="loader-logo absolute inset-3 rounded-full overflow-hidden bg-white shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/logo-small.webp" alt="" className="h-full w-full object-contain p-3" />
                </div>
            </div>
        </div>
    );
}
