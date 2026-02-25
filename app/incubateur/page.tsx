import React, { useRef } from 'react';
import type { Metadata } from 'next';
import { CTAButton } from '@/components/ui/CTAButton';
import { Target, BookOpen, Clock, Users, Trophy, Lightbulb, ArrowUpRight } from 'lucide-react';
import { IncubateurAnimations } from '@/components/animations/PageAnimations';

export const metadata: Metadata = {
    title: "Programme d'Incubation | Accompagnement entrepreneurial au Congo",
    description: "Rejoignez le programme d'incubation TELEMA. Un accompagnement entrepreneurial sur-mesure pour transformer votre idée en entreprise viable. Financement pour les jeunes au Congo.",
    keywords: ["accompagnement entrepreneurial", "financement jeunes Congo", "incubateur Brazzaville", "formation création entreprise", "Fondation TELEMA"],
};

export default function IncubateurPage() {
    return (
        <IncubateurAnimations>
            <div className="bg-white min-h-screen">
                {/* Hero Header */}
                <section className="bg-telema-dark text-white py-20 md:py-32 relative overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-20">
                        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute inset-0 z-0 bg-gradient-to-r from-telema-dark via-telema-dark/90 to-transparent"></div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 hero-content">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                                Plus qu'un financement : <span className="text-telema-green">un accompagnement entrepreneurial</span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
                                Notre incubateur offre aux jeunes congolais les outils, le mentorat et l'environnement nécessaires pour bâtir des entreprises structurées et pérennes.
                            </p>
                            <CTAButton href="/appel-a-projets" variant="primary" icon={ArrowUpRight}>
                                Rejoindre l'incubateur
                            </CTAButton>
                        </div>
                    </div>
                </section>

                {/* Overview stats */}
                <section className="border-b border-gray-100 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100 py-10">
                            <div className="px-6 text-center">
                                <div className="text-3xl font-bold text-gray-900 mb-1">6 mois</div>
                                <div className="text-sm font-medium text-gray-500 uppercase">Durée moyenne</div>
                            </div>
                            <div className="px-6 text-center">
                                <div className="text-3xl font-bold text-telema-green mb-1">45+</div>
                                <div className="text-sm font-medium text-gray-500 uppercase">Experts & Mentors</div>
                            </div>
                            <div className="px-6 text-center">
                                <div className="text-3xl font-bold text-gray-900 mb-1">12</div>
                                <div className="text-sm font-medium text-gray-500 uppercase">Modules clés</div>
                            </div>
                            <div className="px-6 text-center">
                                <div className="text-3xl font-bold text-telema-yellow mb-1">85</div>
                                <div className="text-sm font-medium text-gray-500 uppercase">Projets Incubés</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Le Processus */}
                <section className="py-24 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16 max-w-3xl mx-auto">
                            <h2 className="text-telema-red font-medium text-sm tracking-wide uppercase mb-3">La Méthode TELEMA</h2>
                            <h3 className="text-3xl font-bold text-gray-900 mb-6">Notre processus d'accompagnement</h3>
                            <p className="text-lg text-gray-600">
                                Chaque porteur de projet bénéficie d'un parcours sur-mesure structuré autour de phases intensives d'apprentissage et de mise en pratique.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 phases-container">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative pt-12 phase-card">
                                <div className="absolute top-0 left-8 transform -translate-y-1/2 w-16 h-16 bg-telema-green rounded-2xl flex items-center justify-center text-white shadow-lg rotate-3">
                                    <Lightbulb className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3">1. Structuration (Mois 1-2)</h4>
                                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                                    De l'idée brute au modèle économique viable. Ateliers de design thinking, études de marché et validation de l'offre.
                                </p>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-telema-green" /> Business Model Canvas</li>
                                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-telema-green" /> Étude de marché locale</li>
                                </ul>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative pt-12 phase-card">
                                <div className="absolute top-0 left-8 transform -translate-y-1/2 w-16 h-16 bg-telema-yellow rounded-2xl flex items-center justify-center text-telema-dark shadow-lg -rotate-3">
                                    <BookOpen className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3">2. Consolidation (Mois 3-4)</h4>
                                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                                    Développement des compétences entrepreneuriales essentielles : finance, marketing, droit et gestion d'équipe.
                                </p>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-telema-green" /> Prévisions financières</li>
                                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-telema-green" /> Stratégie go-to-market</li>
                                </ul>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative pt-12 phase-card">
                                <div className="absolute top-0 left-8 transform -translate-y-1/2 w-16 h-16 bg-telema-red rounded-2xl flex items-center justify-center text-white shadow-lg rotate-3">
                                    <Trophy className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3">3. Lancement (Mois 5-6)</h4>
                                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                                    Préparation au pitch, financement de la Fondation TELEMA pour lancer les jeunes projets au Congo.
                                </p>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-telema-green" /> Pitch devant le Jury</li>
                                    <li className="flex items-center gap-2"><Target className="w-4 h-4 text-telema-green" /> Accès au financement</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SEO Optimized Content Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-green">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Le financement des jeunes au Congo : Un levier de développement</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            L'entrepreneuriat des jeunes est la clé de la diversification économique. Cependant, l'accès au <strong>financement pour les jeunes au Congo</strong> reste un défi majeur. Les banques traditionnelles demandent souvent des garanties que nos jeunes talents ne possèdent pas.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            C'est ici qu'intervient la Fondation TELEMA. En couplant un <strong>accompagnement entrepreneurial</strong> rigoureux à des prêts d'honneur ou des subventions, nous minimisons le risque et maximisons les chances de survie des entreprises congolaises dans leurs premières années.
                        </p>
                    </div>
                </section>

                {/* CTA Bottom */}
                <section className="bg-telema-green py-20 text-center">
                    <div className="max-w-3xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-white mb-6">Prêt à intégrer notre prochaine cohorte ?</h2>
                        <p className="text-green-100 mb-10 text-lg">
                            Déposez votre idée. Nous vous aidons à en faire un business florissant.
                        </p>
                        <CTAButton href="/appel-a-projets" variant="secondary" className="px-8 py-4 shadow-2xl hover:bg-white text-telema-green">
                            Candidater maintenant
                        </CTAButton>
                    </div>
                </section>
            </div>
        </IncubateurAnimations>
    );
}
