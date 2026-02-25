import React from 'react';
import Link from 'next/link';
import { Menu, Phone, Mail, Linkedin, Facebook, Youtube, ArrowUpRight } from 'lucide-react';
import { CTAButton } from '../ui/CTAButton';

export function Header() {
    return (
        <>
            {/* TOP BAR: Trust & Contact signals */}
            <div className="bg-telema-green text-white text-xs font-medium py-2">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <a href="tel:+242067101414" className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity cursor-pointer">
                            <Phone className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>(+242) 06 710 1414</span>
                        </a>
                        <a href="mailto:contact@fondationtelema.cg" className="flex items-center gap-2 hidden sm:flex opacity-90 hover:opacity-100 transition-opacity cursor-pointer">
                            <Mail className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>contact@fondationtelema.cg</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-4 opacity-80">
                        <a href="#" className="hover:text-white hover:opacity-100 transition-all"><Linkedin className="w-3.5 h-3.5 stroke-[1.5]" /></a>
                        <a href="#" className="hover:text-white hover:opacity-100 transition-all"><Facebook className="w-3.5 h-3.5 stroke-[1.5]" /></a>
                        <a href="#" className="hover:text-white hover:opacity-100 transition-all"><Youtube className="w-3.5 h-3.5 stroke-[1.5]" /></a>
                    </div>
                </div>
            </div>

            {/* NAVIGATION: Sticky, High Conversion Focus */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16 md:h-20">

                        {/* Brand Logo */}
                        <Link href="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
                            <div className="w-10 h-10 relative transition-transform group-hover:scale-105 flex items-center justify-center bg-telema-green rounded-full shadow-sm">
                                {/* Fallback for logo if no image */}
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-base font-semibold tracking-tight text-gray-900 leading-none">Fondation</span>
                                <span className="text-base font-bold tracking-tight text-telema-green leading-none">TELEMA</span>
                            </div>
                        </Link>

                        {/* Desktop Menu */}
                        <nav className="hidden lg:flex items-center gap-8">
                            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-telema-green transition-colors">Accueil</Link>
                            <Link href="/incubateur" className="text-sm font-medium text-gray-600 hover:text-telema-green transition-colors">L'Incubateur</Link>
                            <Link href="/appel-a-projets" className="text-sm font-medium text-gray-600 hover:text-telema-green transition-colors">Appel à Projets</Link>
                            <Link href="/ressources" className="text-sm font-medium text-gray-600 hover:text-telema-green transition-colors">Ressources</Link>
                            <Link href="/pisciculture" className="text-sm font-medium text-gray-600 hover:text-telema-green transition-colors">Pisciculture</Link>
                        </nav>

                        {/* Conversion Actions */}
                        <div className="flex items-center gap-4">
                            <div className="hidden md:block">
                                <CTAButton href="/appel-a-projets" variant="primary" icon={ArrowUpRight} className="py-2 px-4 shadow-sm hover:translate-y-0">
                                    Candidater
                                </CTAButton>
                            </div>

                            {/* Mobile Menu Trigger */}
                            <button className="lg:hidden p-2 text-gray-600 hover:bg-gray-50 rounded-md">
                                <Menu className="w-6 h-6 stroke-[1.5]" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
