import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Heart, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal-on-scroll')) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add('reveal-visible');
            // once visible, unobserve to avoid repeated triggers
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="reveal-on-scroll bg-gradient-to-r from-brand-blue to-blue-600 text-white py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Une entreprise bâtie sur la confiance et la précision.
          </h1>
          <p className="text-lg text-blue-100">
            Plus de 25 ans d'expertise au service de la logistique internationale
          </p>
        </div>
        <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F4c7b614cf66b48ea8fe2e87fea116acc?format=webp&width=800" alt="Transit Kolli watermark" className="hidden lg:block absolute bottom-3.5 right-0 pointer-events-none" style={{ width: '24%', opacity: 1, zIndex: 0 }} />
      </section>

      {/* Introduction */}
      <section className="reveal-on-scroll py-12 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center md:items-center gap-6">
            <div className="w-full md:w-1/3 text-center md:text-right order-2 md:order-1">
              <p className="text-lg text-center text-gray-700 leading-relaxed">
                Fondée il y a plus de 25 ans, Transit Kolli Samira est aujourd'hui une référence dans le transit international et la logistique en Algérie.
              </p>
            </div>

            <div className="w-full md:w-1/3 flex items-center justify-center order-1 md:order-2">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2Fc727843d769b47b3b39cceb0f5de3d8a?format=webp&width=800"
                alt="Transit Kolli Samira"
                className="w-2/5 h-auto"
              />
            </div>

            <div className="w-full md:w-1/3 text-center md:text-left order-3">
              <p className="text-lg text-center text-gray-700 leading-relaxed">
                Notre force réside dans l'alliance entre une expérience solide et une vision moderne, adaptée aux enjeux du commerce mondial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="reveal-on-scroll py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Vision & Mission
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-blue to-brand-orange rounded mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Vision */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-8 h-8 text-brand-blue" />
                <h3 className="text-2xl font-bold text-gray-900">Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Devenir la référence moderne et fiable du transit en Algérie,
                symbole d'excellence opérationnelle.
              </p>
            </div>

            {/* Mission */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-brand-orange" />
                <h3 className="text-2xl font-bold text-gray-900">Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Simplifier et sécuriser chaque étape du transport de marchandises,
                en garantissant rapidité, conformité et transparence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="reveal-on-scroll py-14 md:pt-[86px] md:pb-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos valeurs
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-blue to-brand-orange rounded mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8">
              <h3 className="text-lg font-bold text-brand-blue mb-3">
                Vitesse & Fluidité
              </h3>
              <p className="text-gray-700">
                Optimiser chaque étape pour un acheminement sans friction.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-8">
              <h3 className="text-lg font-bold text-brand-orange mb-3">
                Leadership & Direction
              </h3>
              <p className="text-gray-700">
                Guider nos clients avec expertise et vision stratégique.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8">
              <h3 className="text-lg font-bold text-brand-blue mb-3">
                Précision & Contrôle
              </h3>
              <p className="text-gray-700">
                Garantir la fiabilité grâce à une gestion rigoureuse.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-8">
              <h3 className="text-lg font-bold text-brand-orange mb-3">
                Connectivité & Réseau
              </h3>
              <p className="text-gray-700">
                S'appuyer sur un réseau solide pour une couverture mondiale.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Commitments Section */}
      <section className="reveal-on-scroll py-16 md:py-[84px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos engagements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-blue to-brand-orange rounded mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Respect des délais et des normes internationales",
              "Accompagnement sur mesure",
              "Suivi transparent à chaque étape",
              "Sécurité et fiabilité des opérations",
            ].map((commitment, index) => (
              <div key={index} className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-brand-orange flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {commitment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="reveal-on-scroll bg-gradient-to-r from-brand-blue to-blue-600 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Découvrez nos services
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Explorez comment nous pouvons accompagner votre entreprise.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-lg font-bold transition-all transform hover:scale-105"
          >
            Nos services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
