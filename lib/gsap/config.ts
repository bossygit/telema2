export const ANIMATION_CONFIG = {
    // Reduces motion for users who prefer it (Accessibility)
    preferReducedMotion: '(prefers-reduced-motion: reduce)',

    // Breakpoints for matchMedia
    mobile: '(max-width: 767px)',
    desktop: '(min-width: 768px)',

    // Common timing constants
    duration: {
        base: 0.6,
        slow: 1.0,
        fast: 0.3
    },

    // Stagger constants
    stagger: {
        base: 0.1,
        slow: 0.2
    }
};
