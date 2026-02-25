import React from 'react';
import type { Metadata } from 'next';
import { CTAButton } from '@/components/ui/CTAButton';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
    title: "Pisciculture au Congo : Financement et Accompagnement | Fondation TELEMA",
    description: "Lancez votre projet de pisciculture au Congo avec la Fondation TELEMA. Découvrez nos subventions, notre accompagnement technique et devenez un agro-entrepreneur à succès.",
    keywords: ["pisciculture au congo", "élevage de poissons congo", "financement projet agricole", "agro-entrepreneur brazzaville", "Fondation TELEMA"],
};

export default function PisciculturePage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Header - SEO Optimized H1 */}
            <section className="bg-telema-dark text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
                    <img src="https://images.unsplash.com/photo-1518557984649-7b161c230cfa?q=80&w=2070&auto=format&fit=crop" alt="Pisciculture élevage" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-telema-green/20 text-telema-green rounded-full text-xs font-semibold mb-6 border border-telema-green/30">
                        🐟 Secteur Prioritaire 2024-2025
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                        Réussir dans la <span className="text-telema-green">Pisciculture au Congo</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                        Découvrez pourquoi l'élevage de poissons (tilapia, silure) est l'une des filières les plus rentables du pays, et comment obtenir un financement pour démarrer.
                    </p>
                    <CTAButton href="/appel-a-projets" variant="primary" icon={ArrowUpRight} className="shadow-2xl">
                        Financer mon projet piscicole
                    </CTAButton>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Main Content - SEO Structure (H2, H3, paragraphs) */}
                    <div className="lg:col-span-2 prose prose-lg prose-green max-w-none">
                        <h2 className="text-3xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">
                            Pourquoi investir dans la pisciculture au Congo-Brazzaville ?
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            La demande en protéines animales, particulièrement en poisson frais, ne cesse de croître dans les grands centres urbains comme Brazzaville et Pointe-Noire. Actuellement, le pays importe une grande partie de sa consommation halieutique, ce qui représente une opportunité économique majeure pour les agro-entrepreneurs locaux.
                        </p>

                        <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                            L'élevage du Tilapia et du Silure : Les espèces reines
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            En raison de notre climat tropical, la croissance des espèces comme le <strong>Tilapia (Oreochromis niloticus)</strong> et le <strong>Silure (Clarias gariepinus)</strong> est particulièrement rapide. Avec une bonne gestion de l'alimentation, il est possible d'obtenir des rendements commerciaux en 6 mois.
                        </p>

                        <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">
                            L'appui de la Fondation TELEMA pour les pisciculteurs
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Démarrer de zéro nécessite de l'espace, de l'eau de qualité, et surtout un capital important pour la construction des étangs ou bacs hors-sol, et l'achat de l'aliment pour poissons (qui représente 60 à 70% des charges).
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            La <strong>Fondation TELEMA offre un dispositif complet</strong> pour sécuriser votre installation :
                        </p>

                        <ul className="space-y-3 mb-8 list-none pl-0">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-telema-green shrink-0 mt-0.5" />
                                <span className="text-gray-700"><strong>Financement de l'installation :</strong> Achat des alevins de souche, construction des infrastructures et financement du premier cycle d'aliment.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-telema-green shrink-0 mt-0.5" />
                                <span className="text-gray-700"><strong>Formation technique :</strong> Accompagnement par des ingénieurs agronomes sur la gestion de la qualité de l'eau et de l'alimentation.</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-telema-green shrink-0 mt-0.5" />
                                <span className="text-gray-700"><strong>Structuration du plan d'affaires :</strong> Aide à la création d'un Business Plan piscicole bancable.</span>
                            </li>
                        </ul>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mt-12 mb-8">
                            <h4 className="text-xl font-bold text-gray-900 mb-4">Prêt à creuser vos premiers étangs ?</h4>
                            <p className="text-gray-600 mb-6 text-base">
                                Ne laissez pas le manque de financement freiner votre ambition. L'agriculture et l'élevage sont les piliers de notre économie de demain.
                            </p>
                            <CTAButton href="/appel-a-projets" variant="primary">
                                Déposer un dossier pour la Pisciculture
                            </CTAButton>
                        </div>
                    </div>

                    {/* Sidebar - Links and Context */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-6">

                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <div className="font-bold text-gray-900 mb-4">Sommaire de l'article</div>
                                <ul className="space-y-3 text-sm text-gray-600">
                                    <li><a href="#" className="hover:text-telema-green transition-colors">Pourquoi investir dans la pisciculture ?</a></li>
                                    <li><a href="#" className="hover:text-telema-green transition-colors">Tilapia et Silure : Espèces reines</a></li>
                                    <li><a href="#" className="hover:text-telema-green transition-colors">Financement par la Fondation TELEMA</a></li>
                                </ul>
                            </div>

                            <div className="bg-telema-green text-white p-8 rounded-2xl shadow-lg border border-telema-green">
                                <h4 className="text-xl font-bold mb-4">Vous avez déjà un terrain ?</h4>
                                <p className="text-sm text-green-100 mb-6 leading-relaxed">
                                    Avoir un site avec accès à une source d'eau pérenne est le premier critère de réussite. Si c'est votre cas, votre dossier gagne fortement en crédibilité.
                                </p>
                                <CTAButton href="/appel-a-projets" variant="secondary" className="w-full text-center">
                                    Candidater maintenant
                                </CTAButton>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
