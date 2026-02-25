'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins once
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Set default easing for more premium feel
    gsap.defaults({ ease: 'power2.out' });
}

export function GSAPProvider({ children }: { children: React.ReactNode }) {
    // Use layout effect to ensure ScrollTrigger is refreshed properly on route changes
    useLayoutEffect(() => {
        ScrollTrigger.refresh();

        // Cleanup 
        return () => {
            ScrollTrigger.killAll();
        };
    }, []);

    return <>{children}</>;
}
