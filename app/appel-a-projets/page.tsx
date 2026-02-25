import React, { useRef } from 'react';
import type { Metadata } from 'next';
import { StickyMobileCTA } from '@/components/ui/StickyMobileCTA';
import { CTAButton } from '@/components/ui/CTAButton';
import { StepCard } from '@/components/ui/StepCard';
import { TestimonialCard } from '@/components/ui/TestimonialCard';
import { ArrowUpRight, HelpCircle, Upload, CheckCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import { AppelAProjetsAnimations } from '@/components/animations/PageAnimations';

export const metadata: Metadata = {
    title: "Appel à Projets : Déposez votre candidature | Fondation TELEMA",
    description: "Financez votre projet avec la Fondation TELEMA. Découvrez notre processus en 3 étapes simples et postulez dès aujourd'hui.",
};

export default function AppelAProjetsPage() {
    return (
        <AppelAProjetsAnimations>
            <div className="bg-gray-50 min-h-screen pb-24 md:pb-0">
                <StickyMobileCTA />

                {/* Hero Header */}
                <section className="bg-telema-dark text-white py-16 md:py-24 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-telema-green/20 to-transparent"></div>
                    <div className="max-w-4xl mx-auto px-4 text-center relative z-10 hero-content">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Votre idée mérite de grandir.</h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Un processus simple, transparent et rapide pour obtenir le financement et l'accompagnement nécessaires au succès de votre entreprise au Congo.
                        </p>
                        <CTAButton href="#formulaire-candidature" variant="primary" icon={ArrowUpRight} className="py-4 px-8 text-base shadow-telema-green/20 shadow-xl">
                            Déposer ma candidature (10 min)
                        </CTAButton>
                    </div>
                </section>

                {/* 3 Steps Process */}
                <section className="py-20 -mt-8 relative z-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Un parcours simplifié en 3 étapes</h2>
                            <p className="text-gray-600">Ne perdez plus de temps avec les démarches administratives complexes.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 relative steps-container">
                            {/* Connecting line for desktop */}
                            <div className="hidden md:block absolute top-[68px] left-[15%] right-[15%] h-0.5 bg-gray-200 z-0"></div>

                            <div className="step-card">
                                <StepCard
                                    number={1}
                                    title="Préparation du dossier"
                                    description="Rassemblez votre Business Plan simplifié et la copie de votre pièce d'identité."
                                    icon={Upload}
                                />
                            </div>
                            <div className="step-card">
                                <StepCard
                                    number={2}
                                    title="Soumission en ligne"
                                    description="Remplissez le formulaire de candidature sur cette page. C'est rapide et sécurisé."
                                    icon={CheckCircle2}
                                />
                            </div>
                            <div className="step-card">
                                <StepCard
                                    number={3}
                                    title="Entretien de validation"
                                    description="Si votre dossier est présélectionné, vous défendrez votre projet devant notre jury."
                                    icon={HelpCircle}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 bg-white border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ils ont osé candidater</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">Ces jeunes entrepreneurs congolais sont passés par ce formulaire avant de voir leur projet voir le jour.</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <TestimonialCard
                                quote="Le processus en ligne était extrêmement fluide. J'ai eu une réponse en moins de deux semaines."
                                author="Michel Ndamba"
                                role="Fondateur, Agrotech PNR"
                            />
                            <TestimonialCard
                                quote="L'équipe de Telema m'a même aidé à finaliser mon dossier après mon inscription ici."
                                author="Sarah Banzouzi"
                                role="Gérante, Sarah Fashion Concept"
                            />
                            <TestimonialCard
                                quote="Je pensais que ce serait compliqué. Ce formulaire m'a pris 15 minutes, et cela a changé ma vie."
                                author="Christian Makosso"
                                role="CEO, Congo Trans Logistique"
                            />
                        </div>
                    </div>
                </section>

                {/* The Form (Simulated with embedded iframe or direct action) */}
                <section id="formulaire-candidature" className="py-24 bg-gray-50">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-telema-green rounded-full text-xs font-semibold mb-4">
                                ✨ Ouvert aux candidatures
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Formulaire de candidature</h2>
                            <p className="text-gray-500 text-sm">Préparez vos documents, la réussite n'attend que vous. (Temps estimé : 10 min)</p>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                                    <input type="text" className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none transition-shadow" placeholder="Jean" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                                    <input type="text" className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none transition-shadow" placeholder="Makosso" required />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                                <input type="email" className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none transition-shadow" placeholder="jean.makosso@email.com" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Titre du projet *</label>
                                <input type="text" className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none transition-shadow" placeholder="Ex: Création d'une ferme avicole à Kinkala" required />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Secteur d'activité *</label>
                                <select className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none bg-white transition-shadow text-gray-600">
                                    <option value="">Sélectionnez un secteur...</option>
                                    <option value="agriculture">Agriculture / Pisciculture</option>
                                    <option value="tech">Technologies / Numérique</option>
                                    <option value="commerce">Commerce / Distribution</option>
                                    <option value="artisanat">Artisanat / Transformation</option>
                                    <option value="services">Services</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Business Plan & Documents (PDF) *</label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                    <div className="space-y-1 text-center">
                                        <Upload className="mx-auto h-12 w-12 text-gray-400 group-hover:text-telema-green transition-colors" />
                                        <div className="flex justify-center text-sm text-gray-600">
                                            <span className="relative rounded-md font-medium text-telema-green hover:text-telema-darkGreen focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-telema-green">
                                                Téléverser le fichier
                                            </span>
                                            <p className="pl-1">ou glisser-déposer</p>
                                        </div>
                                        <p className="text-xs text-gray-500">PDF jusqu'à 10MB</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <CTAButton variant="primary" className="w-full py-4 text-base shadow-xl">
                                    Soumettre ma candidature
                                </CTAButton>
                                <p className="text-center text-xs text-gray-500 mt-4">
                                    En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
                                </p>
                            </div>
                        </form>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 bg-white">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Questions fréquentes</h2>
                        </div>

                        <div className="space-y-4">
                            {/* Simple simulated accordion */}
                            <details className="group bg-gray-50 rounded-xl p-6 cursor-pointer open:bg-white open:ring-1 open:ring-gray-200">
                                <summary className="font-semibold text-gray-900 flex justify-between items-center outline-none">
                                    Quels sont les critères d'éligibilité ?
                                    <ChevronDown className="w-5 h-5 group-open:-rotate-180 transition-transform text-gray-500" />
                                </summary>
                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    Vous devez être de nationalité congolaise, avoir entre 18 et 35 ans (parfois étendu selon le programme), et présenter un projet à fort potentiel de création d'emplois ou d'innovation.
                                </p>
                            </details>
                            <details className="group bg-gray-50 rounded-xl p-6 cursor-pointer open:bg-white open:ring-1 open:ring-gray-200">
                                <summary className="font-semibold text-gray-900 flex justify-between items-center outline-none">
                                    Est-ce que je dois déjà avoir une entreprise créée ?
                                    <ChevronDown className="w-5 h-5 group-open:-rotate-180 transition-transform text-gray-500" />
                                </summary>
                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    Non, les porteurs de projet au stade de l'idée ou en phase de création (amorçage) sont également éligibles et peuvent candidater.
                                </p>
                            </details>
                            <details className="group bg-gray-50 rounded-xl p-6 cursor-pointer open:bg-white open:ring-1 open:ring-gray-200">
                                <summary className="font-semibold text-gray-900 flex justify-between items-center outline-none">
                                    Quels montants sont financés ?
                                    <ChevronDown className="w-5 h-5 group-open:-rotate-180 transition-transform text-gray-500" />
                                </summary>
                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                                    Les montants varient selon le programme actif et la taille du projet. L'appui peut se faire sous forme de subvention, de prêt d'honneur, ou de garantie bancaire.
                                </p>
                            </details>
                        </div>
                    </div>
                </section>
            </div>
        </AppelAProjetsAnimations>
    );
}
