import React from 'react';
import { LucideIcon } from 'lucide-react';

interface CTAButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    icon?: LucideIcon;
    href?: string;
    className?: string;
}

export function CTAButton({ children, variant = 'primary', icon: Icon, href, className = '', ...props }: CTAButtonProps) {
    const baseStyle = "inline-flex justify-center items-center gap-2 px-8 py-3.5 rounded-lg text-sm font-semibold transition-all shadow-sm hover:-translate-y-0.5";

    const variants = {
        primary: "bg-telema-green hover:bg-telema-darkGreen text-white shadow-telema-green/20 hover:shadow-telema-green/40",
        secondary: "bg-telema-yellow hover:bg-yellow-400 text-telema-dark shadow-telema-yellow/20",
        outline: "bg-transparent border border-gray-200 text-gray-900 hover:bg-gray-50",
    };

    const Component = href ? 'a' : 'button';
    const combinedClassName = `${baseStyle} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <a href={href} className={combinedClassName}>
                {children}
                {Icon && <Icon className="w-4 h-4 stroke-[2]" />}
            </a>
        );
    }

    return (
        <button className={combinedClassName} {...props}>
            {children}
            {Icon && <Icon className="w-4 h-4 stroke-[2]" />}
        </button>
    );
}
