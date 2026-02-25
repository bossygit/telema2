'use client';

import React, { useRef } from 'react';
import { LucideIcon } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ANIMATION_CONFIG } from '@/lib/gsap/config';

interface ImpactCardProps {
    value: number; // Expecting number for animation
    prefix?: string;
    suffix?: string;
    label: string;
    icon?: LucideIcon;
    colorClass?: string;
}

export function ImpactCard({ value, prefix = "", suffix = "", label, icon: Icon, colorClass = "text-telema-dark" }: ImpactCardProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const numberRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Media matching for responsive animations
        const mm = gsap.matchMedia();

        mm.add({
            reduceMotion: ANIMATION_CONFIG.preferReducedMotion,
            desktop: ANIMATION_CONFIG.desktop,
            mobile: ANIMATION_CONFIG.mobile
        }, (context) => {
            // @ts-ignore
            const { reduceMotion } = context.conditions;

            if (!reduceMotion && numberRef.current) {
                // Create an object to tween
                const target = { val: 0 };

                gsap.to(target, {
                    val: value,
                    duration: 2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%", // Start animation when the element comes into view
                        toggleActions: "play none none none" // Only play once
                    },
                    onUpdate: () => {
                        if (numberRef.current) {
                            // Add space formatting for thousands
                            const formattedVal = Math.floor(target.val).toLocaleString('fr-FR');
                            numberRef.current.innerText = `${prefix}${formattedVal}${suffix}`;
                        }
                    }
                });

                // Simple fade up for the container
                gsap.from(containerRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: ANIMATION_CONFIG.duration.base,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 90%"
                    }
                });
            }
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="p-8 text-center hover:bg-gray-50/50 transition-colors border-x border-gray-100 first:border-l-0 last:border-r-0 flex flex-col items-center justify-center opacity-100">
            {Icon && <Icon className={`w-6 h-6 mb-3 ${colorClass} opacity-80`} />}
            <div
                ref={numberRef}
                className={`text-3xl md:text-4xl font-semibold tracking-tight mb-2 ${colorClass}`}
            >
                {/* Placeholder before hydration / animation starts */}
                {prefix}{value.toLocaleString('fr-FR')}{suffix}
            </div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {label}
            </div>
        </div>
    );
}
