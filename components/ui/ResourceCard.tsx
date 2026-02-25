import React from 'react';
import { Download, ExternalLink, LucideIcon } from 'lucide-react';

interface ResourceCardProps {
    title: string;
    description: string;
    type: 'pdf' | 'link' | 'video' | 'article';
    icon: LucideIcon;
    href: string;
}

export function ResourceCard({ title, description, type, icon: Icon, href }: ResourceCardProps) {
    return (
        <a href={href} className="flex items-start gap-4 p-5 rounded-xl border border-gray-100 bg-white hover:border-telema-green/30 hover:shadow-md transition-all group">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-50 group-hover:bg-telema-green/10 flex items-center justify-center text-gray-400 group-hover:text-telema-green transition-colors">
                <Icon className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-telema-green transition-colors truncate">{title}</h4>
                <p className="text-sm text-gray-500 line-clamp-2">{description}</p>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-telema-green">
                    {type === 'pdf' ? (
                        <><Download className="w-3.5 h-3.5" /> Télécharger ({type.toUpperCase()})</>
                    ) : (
                        <><ExternalLink className="w-3.5 h-3.5" /> Ouvrir le lien</>
                    )}
                </div>
            </div>
        </a>
    );
}
