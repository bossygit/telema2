'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ANIMATION_CONFIG } from '@/lib/gsap/config';

export function HomeAnimations({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            reduceMotion: ANIMATION_CONFIG.preferReducedMotion,
            desktop: ANIMATION_CONFIG.desktop,
            mobile: ANIMATION_CONFIG.mobile
        }, (context) => {
            // @ts-ignore
            const { reduceMotion } = context.conditions;

            if (!reduceMotion) {
                const tl = gsap.timeline();
                tl.from('.hero-anim', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    delay: 0.2
                });

                gsap.from('.feature-card', {
                    scrollTrigger: {
                        trigger: '.features-container',
                        start: 'top 80%',
                    },
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power2.out'
                });
            }
        });

    }, { scope: containerRef });

    return <div ref={containerRef}>{children}</div>;
}

export function AppelAProjetsAnimations({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            reduceMotion: ANIMATION_CONFIG.preferReducedMotion,
            desktop: ANIMATION_CONFIG.desktop,
            mobile: ANIMATION_CONFIG.mobile
        }, (context) => {
            // @ts-ignore
            const { reduceMotion } = context.conditions;

            if (!reduceMotion) {
                gsap.from('.hero-content > *', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out'
                });

                gsap.from('.step-card', {
                    scrollTrigger: {
                        trigger: '.steps-container',
                        start: 'top 80%'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.2,
                    ease: 'power2.out'
                });
            }
        });
    }, { scope: containerRef });

    return <div ref={containerRef}>{children}</div>;
}

export function IncubateurAnimations({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            reduceMotion: ANIMATION_CONFIG.preferReducedMotion,
            desktop: ANIMATION_CONFIG.desktop,
            mobile: ANIMATION_CONFIG.mobile
        }, (context) => {
            // @ts-ignore
            const { reduceMotion } = context.conditions;

            if (!reduceMotion) {
                gsap.from('.hero-content > *', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out'
                });

                gsap.from('.phase-card', {
                    scrollTrigger: {
                        trigger: '.phases-container',
                        start: 'top 75%'
                    },
                    y: 40,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.2,
                    ease: 'power2.out'
                });
            }
        });
    }, { scope: containerRef });

    return <div ref={containerRef}>{children}</div>;
}

export function RessourcesAnimations({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add({
            reduceMotion: ANIMATION_CONFIG.preferReducedMotion,
            desktop: ANIMATION_CONFIG.desktop,
            mobile: ANIMATION_CONFIG.mobile
        }, (context) => {
            // @ts-ignore
            const { reduceMotion } = context.conditions;

            if (!reduceMotion) {
                gsap.from('.hero-content > *', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out'
                });

                gsap.utils.toArray('.resource-section').forEach((section: any) => {
                    gsap.from(section.querySelectorAll('.resource-card'), {
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%'
                        },
                        y: 30,
                        opacity: 0,
                        duration: 0.5,
                        stagger: 0.1,
                        ease: 'power2.out'
                    });
                });

                gsap.from('.sticky-form', {
                    scrollTrigger: {
                        trigger: '.sticky-form',
                        start: 'top 90%'
                    },
                    x: 30,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    delay: 0.2
                });
            }
        });
    }, { scope: containerRef });

    return <div ref={containerRef}>{children}</div>;
}
