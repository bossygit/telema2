import React from 'react';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
    quote: string;
    author: string;
    role: string;
    imageUrl?: string;
    company?: string;
}

export function TestimonialCard({ quote, author, role, imageUrl, company }: TestimonialCardProps) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow relative">
            <Quote className="absolute top-6 right-6 w-8 h-8 text-gray-100" />
            <div className="flex-1">
                <p className="text-gray-600 leading-relaxed relative z-10 italic mb-6">
                    "{quote}"
                </p>
            </div>
            <div className="flex items-center gap-4 mt-auto">
                {imageUrl ? (
                    <img src={imageUrl} alt={author} className="w-12 h-12 rounded-full object-cover border-2 border-gray-50 bg-gray-100" />
                ) : (
                    <div className="w-12 h-12 rounded-full bg-telema-green/10 flex items-center justify-center text-telema-green font-bold text-lg">
                        {author.charAt(0)}
                    </div>
                )}
                <div>
                    <div className="font-semibold text-gray-900">{author}</div>
                    <div className="text-xs text-gray-500">{role} {company && `• ${company}`}</div>
                </div>
            </div>
        </div>
    );
}
