import React, { useRef } from 'react';
import type { Metadata } from 'next';
import { ResourceCard } from '@/components/ui/ResourceCard';
import { FileText, PlayCircle, BookOpen, Download } from 'lucide-react';
import { CTAButton } from '@/components/ui/CTAButton';
import { RessourcesAnimations } from '@/components/animations/PageAnimations';

export const metadata: Metadata = {
    title: "Espace Ressources pour Entrepreneurs | Fondation TELEMA",
    description: "Téléchargez nos guides gratuits (Business Plan, Pitch Deck) et accédez à nos articles pédagogiques pour préparer votre projet et réussir au Congo.",
};

export default function RessourcesPage() {
    return (
        <RessourcesAnimations>
            <div className="bg-gray-50 min-h-screen pb-20">
                {/* Header */}
                <section className="bg-telema-dark text-white py-16">
                    <div className="max-w-5xl mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Boîte à outils de l'entrepreneur</h1>
                        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                            Pas encore prêt à candidater ? Préparez votre projet grâce à nos guides, modèles et formations vidéo 100% gratuits.
                        </p>
                    </div>
                </section>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                    <div className="grid lg:grid-cols-3 gap-12">

                        {/* Left Column: Essential Downloads (High Value) */}
                        <div className="lg:col-span-2 space-y-12">

                            <section className="resource-section">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <Download className="w-6 h-6 text-telema-green" />
                                    Guides & Modèles à télécharger
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="resource-card">
                                        <ResourceCard
                                            title="Modèle de Business Plan (Simplifié)"
                                            description="Un template Word prêt à remplir, spécialement conçu pour le formulaire TELEMA."
                                            type="pdf"
                                            icon={FileText}
                                            href="#"
                                        />
                                    </div>
                                    <div className="resource-card">
                                        <ResourceCard
                                            title="Structure du Pitch Deck"
                                            description="Les 10 slides indispensables pour convaincre notre jury lors de l'entretien."
                                            type="pdf"
                                            icon={FileText}
                                            href="#"
                                        />
                                    </div>
                                    <div className="resource-card">
                                        <ResourceCard
                                            title="Prévisions Financières Excel"
                                            description="Calcul automatique de votre seuil de rentabilité et BFR."
                                            type="pdf"
                                            icon={FileText}
                                            href="#"
                                        />
                                    </div>
                                    <div className="resource-card">
                                        <ResourceCard
                                            title="Guide: Étude de marché locale"
                                            description="Comment analyser la concurrence à Brazzaville et Pointe-Noire."
                                            type="pdf"
                                            icon={FileText}
                                            href="#"
                                        />
                                    </div>
                                </div>
                            </section>

                            <section className="resource-section">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <PlayCircle className="w-6 h-6 text-telema-green" />
                                    Micro-learning (Vidéos)
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="resource-card">
                                        <ResourceCard
                                            title="Comment trouver son idée de génie ?"
                                            description="Module vidéo de 15 minutes avec notre expert incubation."
                                            type="video"
                                            icon={PlayCircle}
                                            href="#"
                                        />
                                    </div>
                                    <div className="resource-card">
                                        <ResourceCard
                                            title="Les erreurs fatales en création"
                                            description="Témoignages de 3 entrepreneurs qui ont échoué avant de réussir."
                                            type="video"
                                            icon={PlayCircle}
                                            href="#"
                                        />
                                    </div>
                                </div>
                            </section>

                            <section className="resource-section">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                    <BookOpen className="w-6 h-6 text-telema-green" />
                                    Articles pédagogiques
                                </h2>
                                <div className="space-y-4">
                                    <a href="#" className="resource-card block bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow group">
                                        <div className="text-xs font-semibold text-telema-green mb-2 uppercase tracking-wide">Comptabilité</div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-telema-green transition-colors">Faut-il choisir la forme juridique SARL ou Ets ?</h3>
                                        <p className="text-gray-600 text-sm">Comprendre les différences fiscales et responsabilités pour bien démarrer au Congo.</p>
                                    </a>
                                    <a href="#" className="resource-card block bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow group">
                                        <div className="text-xs font-semibold text-telema-green mb-2 uppercase tracking-wide">Agriculture</div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-telema-green transition-colors">La chaîne de valeur agricole au Congo expliquée</h3>
                                        <p className="text-gray-600 text-sm">Où se trouvent les opportunités les plus rentables dans l'agro-pastoral aujourd'hui ?</p>
                                    </a>
                                </div>
                            </section>

                        </div>
                        <div className="lg:col-span-1">
                            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-28 sticky-form">
                                <div className="w-12 h-12 bg-telema-yellow rounded-full flex items-center justify-center mb-6">
                                    <FileText className="w-6 h-6 text-telema-dark" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Recevez le pack du créateur</h3>
                                <p className="text-gray-600 text-sm mb-6">
                                    Laissez votre email pour recevoir instantanément nos 3 meilleurs guides PDF pour structurer votre idée.
                                </p>

                                <form className="space-y-4">
                                    <div>
                                        <input type="text" placeholder="Prénom" className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none text-sm" required />
                                    </div>
                                    <div>
                                        <input type="email" placeholder="Email professionnel" className="w-full border-gray-200 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-telema-green/50 outline-none text-sm" required />
                                    </div>
                                    <button type="button" className="w-full bg-telema-green hover:bg-telema-darkGreen text-white font-semibold py-3 rounded-lg transition-colors shadow-lg shadow-telema-green/20">
                                        M'envoyer le pack (Gratuit)
                                    </button>
                                    <p className="text-xs text-center text-gray-400 mt-4">
                                        En téléchargeant nos guides, vous recevrez également notre newsletter mensuelle.
                                    </p>
                                </form>

                                <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                                    <p className="text-sm text-gray-600 mb-4">Votre projet est déjà structuré ?</p>
                                    <CTAButton href="/appel-a-projets" variant="outline" className="w-full">
                                        Passer à la candidature
                                    </CTAButton>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </RessourcesAnimations>
    );
}
