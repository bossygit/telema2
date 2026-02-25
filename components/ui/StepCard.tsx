import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StepCardProps {
    number: number;
    title: string;
    description: string;
    icon?: LucideIcon;
}

export function StepCard({ number, title, description, icon: Icon }: StepCardProps) {
    return (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative hover:shadow-md transition-shadow group">
            <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-telema-yellow flex items-center justify-center font-bold text-telema-dark shadow-sm border-4 border-white">
                {number}
            </div>
            <div className="mb-4">
                {Icon ? (
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-telema-green group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>
                ) : (
                    <div className="h-12"></div>
                )}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
                {description}
            </p>
        </div>
    );
}
