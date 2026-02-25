'use client';

import React, { useEffect, useState } from 'react';
import { CTAButton } from './CTAButton';
import { ArrowUpRight } from 'lucide-react';

export function StickyMobileCTA() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show sticky CTA after scrolling down 300px
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40 md:hidden animate-fade-in-up">
            <CTAButton href="#formulaire-candidature" variant="primary" icon={ArrowUpRight} className="w-full shadow-lg">
                Déposer ma candidature
            </CTAButton>
        </div>
    );
}
