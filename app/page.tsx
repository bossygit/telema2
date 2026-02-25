import { CTAButton } from '@/components/ui/CTAButton';
import { ImpactCard } from '@/components/ui/ImpactCard';
import { ChevronRight, Sprout, Coins, TrendingUp, FileCheck } from 'lucide-react';
import { HomeAnimations } from '@/components/animations/PageAnimations';

export default function HomePage() {
  return (
    <HomeAnimations>
      {/* HERO SECTION: Institutional & Impactful */}
      <section className="relative h-[85vh] md:h-[650px] w-full overflow-hidden flex items-center">
        <img
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg"
          alt="Jeunes entrepreneurs congolais"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/50 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="max-w-2xl">
            <div className="hero-anim inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-telema-yellow animate-pulse"></span>
              Candidatures Ouvertes
            </div>

            <h1 className="hero-anim text-4xl md:text-6xl font-semibold text-white tracking-tight mb-6 leading-[1.1]">
              De l'idée à l'impact : <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-telema-yellow to-yellow-200">soutenir l'avenir.</span>
            </h1>

            <p className="hero-anim text-lg text-gray-200 mb-10 max-w-lg leading-relaxed font-light">
              La Fondation TELEMA accompagne, forme et finance la nouvelle génération d'entrepreneurs congolais pour bâtir une économie locale résiliente.
            </p>

            <div className="hero-anim flex flex-col sm:flex-row gap-4">
              <CTAButton href="/appel-a-projets" variant="primary" icon={ChevronRight} className="py-3.5 px-8">
                Déposer ma candidature
              </CTAButton>
              <CTAButton href="#decouvrir" variant="outline" className="text-white border-white/20 hover:bg-white/10 backdrop-blur-sm">
                Être rappelé
              </CTAButton>
            </div>

            <div className="hero-anim mt-12 flex items-center gap-4 text-sm text-gray-300">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="Entrepreneurs" />
                <img className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="Mentors" />
                <img className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64" alt="Financeurs" />
              </div>
              <p><span className="text-white font-semibold">2,000+</span> entrepreneurs soutenus</p>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT METRICS: Building Trust */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            <ImpactCard value={1500} suffix="+" label="Jeunes Accompagnés" colorClass="text-telema-green" />
            <ImpactCard value={350} label="Projets Financés" colorClass="text-telema-yellow" />
            <ImpactCard value={1.5} suffix="M FCA" label="Fonds Déployés" colorClass="text-telema-darkGreen" />
            <ImpactCard value={98} suffix="%" label="Taux de Survie (1 an)" colorClass="text-telema-dark" />
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION: Structured for clarity */}
      <section id="decouvrir" className="py-24 bg-white mt-12 block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <h2 className="text-telema-red font-medium text-sm tracking-wide uppercase mb-3">Notre Mission</h2>
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight mb-6 leading-tight">
                Convertir le potentiel de la jeunesse en <span className="text-telema-green">réussite économique</span>.
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Le programme d'appui de la Fondation TELEMA ne se limite pas au financement. Nous bâtissons un écosystème complet pour sécuriser le parcours entrepreneurial.
              </p>

              <div className="space-y-6 features-container">
                <div className="feature-card flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-telema-green">
                    <Sprout className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Incubation & Formation</h4>
                    <p className="text-sm text-gray-500">Accompagnement technique pour structurer des projets bancables.</p>
                  </div>
                </div>

                <div className="feature-card flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                    <Coins className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Accès au Financement</h4>
                    <p className="text-sm text-gray-500">Subventions et garanties pour faciliter l'accès au crédit bancaire.</p>
                  </div>
                </div>

                <div className="feature-card flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <TrendingUp className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Suivi Post-Création</h4>
                    <p className="text-sm text-gray-500">Mentorat continu pour assurer la pérennité de l'activité.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-telema-green/20 to-transparent rounded-2xl transform translate-x-4 translate-y-4"></div>
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" alt="Session de travail" className="relative rounded-2xl shadow-xl border border-gray-100 w-full object-cover h-[500px]" />

              <div className="absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-lg border border-gray-100 max-w-xs transition-transform hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-telema-green animate-pulse"></div>
                  <span className="text-xs font-semibold text-gray-900 uppercase">Impact Direct</span>
                </div>
                <p className="text-sm text-gray-600 italic">"Grâce à Telema, j'ai transformé mon atelier artisanal en PME."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 bg-telema-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-telema-green/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-telema-red/10 to-transparent"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight mb-6 hidden md:block">Vous avez un projet innovant ?</h2>
          <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight mb-6 md:hidden">Prêt à innover ?</h2>
          <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
            Rejoignez les entrepreneurs qui changent déjà le visage de l'économie Congolaise. Déposez votre candidature aujourd'hui.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <CTAButton href="/appel-a-projets" variant="primary" icon={FileCheck} className="py-4 shadow-xl shadow-telema-green/20">
              Postuler maintenant
            </CTAButton>
            <CTAButton href="/incubateur" variant="secondary" className="py-4">
              Découvrir l'incubateur
            </CTAButton>
          </div>
        </div>
      </section>
    </HomeAnimations>
  );
}
