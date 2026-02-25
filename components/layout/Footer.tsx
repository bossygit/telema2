import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Twitter, Facebook, Linkedin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 py-16 text-sm border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <div className="flex flex-col">
                            <span className="text-white font-semibold text-lg leading-none">Fondation</span>
                            <span className="text-telema-green font-bold text-lg leading-none">TELEMA</span>
                        </div>
                        <p className="leading-relaxed text-gray-500 max-w-xs">
                            Agir pour l'entrepreneuriat des jeunes. Une initiative engagée pour le développement économique du Congo.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Nous contacter</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 text-telema-green" />
                                <span>Boulevard Denis Sassou N'Guesso,<br />Immeuble CAP INFO, Brazzaville</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-telema-green" />
                                <span>+242 06 710 14 14</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-telema-green" />
                                <span>contact@fondationtelema.cg</span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Plan du site</h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="hover:text-telema-green transition-colors">À propos</Link></li>
                            <li><Link href="/incubateur" className="hover:text-telema-green transition-colors">Programme d'incubation</Link></li>
                            <li><Link href="/appel-a-projets" className="hover:text-telema-green transition-colors">Appel à projets</Link></li>
                            <li><Link href="/ressources" className="hover:text-telema-green transition-colors">Ressources & FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter / Action */}
                    <div>
                        <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Newsletter</h4>
                        <p className="mb-4 text-xs">Restez informé des prochains appels à projets.</p>
                        <form className="flex flex-col gap-2">
                            <input
                                type="email"
                                placeholder="Email professionnel"
                                className="bg-gray-800 border-none rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-1 focus:ring-telema-green w-full text-sm outline-none"
                            />
                            <button
                                type="button"
                                className="bg-telema-green hover:bg-telema-darkGreen text-white px-4 py-3 rounded-lg text-sm font-medium transition-colors w-full"
                            >
                                S'inscrire
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
                    <p>© {new Date().getFullYear()} Fondation Telema. Tous droits réservés.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
                        <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
