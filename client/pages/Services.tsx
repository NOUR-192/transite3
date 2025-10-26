import { Link } from "react-router-dom";
import { ArrowRight, Anchor, FileCheck, Truck, Package } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-blue to-blue-600 text-white py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Des solutions logistiques sur mesure.
          </h1>
          <p className="text-lg text-blue-100">
            Nos services couvrent l'ensemble de la chaîne logistique, du transit
            international à la livraison finale.
          </p>
        </div>
        <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F4c7b614cf66b48ea8fe2e87fea116acc?format=webp&width=800" alt="Transit Kolli watermark" className="hidden lg:block absolute bottom-3.5 right-0 pointer-events-none" style={{ width: '24%', opacity: 1, zIndex: 0 }} />
      </section>

      {/* Introduction */}
      <section className="py-14 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-center text-gray-700 leading-relaxed intro-commas-single">
            Chaque prestation repose sur des standards élevés de qualité, de rapidité
            et de fiabilité. Nous nous engageons à transformer vos défis logistiques
            en opportunités de croissance.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="bg-gray-50" style={{ padding: '48px 0 56px' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos services
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-brand-blue to-brand-orange rounded mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Transit International */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden relative">
              <div className="w-full h-40">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F2e4cbf6b15d84adf8ecb083c5a5fb4d7" alt="Transit image" className="w-full h-full object-cover" />
              </div>
              <div style={{ padding: '0 32px 32px' }}>
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center -mt-7 mb-6 relative z-20">
                  <Anchor className="w-7 h-7 text-brand-blue" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Transit international
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Gestion complète des opérations d'import/export, avec coordination
                  portuaire et suivi documentaire intégral. Nous maîtrisons les procédures
                  complexes et assurons une conformité totale avec les réglementations
                  internationales.
                </p>
              </div>
            </div>

            {/* Dédouanement */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden relative">
              <div className="w-full h-40">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2Ff7db1dc1121547feb386648c436e22a7?format=webp&width=1200" alt="Dédouanement image" className="w-full h-full object-cover" />
              </div>
              <div style={{ padding: '0 32px 32px' }}>
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center -mt-7 mb-6 relative z-20">
                  <FileCheck className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Dédouanement
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Traitement précis et conforme aux réglementations algériennes et
                  internationales, pour un passage fluide et rapide des marchandises.
                  Nos experts garantissent la gestion optimale de vos dossiers douaniers.
                </p>
              </div>
            </div>

            {/* Fret & Transport */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden relative">
              <div className="w-full h-40">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F8b9b50cfa25243d894580ebd484f745f?format=webp" alt="Fret image" className="w-full h-full object-cover" />
              </div>
              <div style={{ padding: '0 32px 32px' }}>
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center -mt-7 mb-6 relative z-20">
                  <Truck className="w-7 h-7 text-brand-blue" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Fret & transport
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Solutions de transport maritime, aérien et terrestre, selon les
                  priorités de coût, de délai ou de sécurité. Nous optimisons chaque
                  expédition pour vos besoins spécifiques.
                </p>
              </div>
            </div>

            {/* Logistique Intégrée */}
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden relative">
              <div className="w-full h-40">
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F5b4fd2d03d684631b6e58f1e95a51736?format=webp&width=1200" alt="Logistique image" className="w-full h-full object-cover" />
              </div>
              <div style={{ padding: '0 32px 32px' }}>
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center -mt-7 mb-6 relative z-20">
                  <Package className="w-7 h-7 text-brand-orange" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Logistique intégrée
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Entreposage, conditionnement et livraison : une gestion fluide et
                  connectée de bout en bout. Nous coordonnons tous les aspects de la
                  chaîne logistique pour vous.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Contactez-nous pour une solution adaptée à vos besoins.
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-lg font-bold transition-all transform hover:scale-105"
          >
            Demander un devis
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
