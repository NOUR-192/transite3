import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function CountOnVisible({ end = 0, prefix = '', duration = 1500, className = '' }:{ end?: number, prefix?: string, duration?: number, className?: string }){
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let rafId: number | null = null;
    let startTime: number | null = null;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startTime = performance.now();
          const start = 0;
          const animate = (time: number) => {
            if (startTime === null) return;
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);
            setValue(current);
            if (progress < 1) {
              rafId = requestAnimationFrame(animate);
            } else {
              setValue(end);
            }
          };
          rafId = requestAnimationFrame(animate);
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end, duration]);

  return (
    <div ref={ref} className={className}>
      {prefix}{value}
    </div>
  );
}

function RevealByCount({ end = 0, items = [], className = '' }:{ end?: number, items?: string[], className?: string }){
  const ref = useRef<HTMLDivElement | null>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let rafId: number | null = null;
    let startTime: number | null = null;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startTime = performance.now();
          const start = 0;
          const animate = (time: number) => {
            if (startTime === null) return;
            const elapsed = time - startTime;
            const duration = 800;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(start + (end - start) * progress);
            setValue(current);
            if (progress < 1) {
              rafId = requestAnimationFrame(animate);
            } else {
              setValue(end);
            }
          };
          rafId = requestAnimationFrame(animate);
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end]);

  return (
    <div className="">
      <div ref={ref} className={className}>
        {value}
      </div>
      <p className="text-lg text-gray-700 font-semibold">
        implantations :
      </p>
      <div className="mt-2 flex items-center justify-center gap-2 flex-wrap">
        {items.map((it, i) => (
          <span key={i} className={`text-gray-600 font-normal text-base transition-all duration-300 ${value >= i + 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

import { ArrowRight, Anchor, FileCheck, Truck, Package, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Index() {
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    // start with initial state, then activate for transition
    el.classList.add('page-enter');
    // next frame add active to trigger transition
    requestAnimationFrame(() => {
      el.classList.add('page-enter-active');
    });
    return () => {
      el.classList.remove('page-enter-active');
      el.classList.remove('page-enter');
    };
  }, []);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.reveal-on-scroll')) as HTMLElement[];
    if (!items.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          el.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.15 });

    items.forEach(i => {
      obs.observe(i);
    });

    return () => {
      obs.disconnect();
    };
  }, []);

  const faqItems = [
    {
      id: "faq-1",
      question: "Quels sont vos délais moyens de dédouanement ?",
      answer: "Entre 3 et 5 jours ouvrables pour les dossiers complets.",
    },
    {
      id: "faq-2",
      question: "Travaillez-vous avec les particuliers ?",
      answer: "Oui, nous accompagnons aussi les commerçants, particuliers et diplomates.",
    },
    {
      id: "faq-3",
      question: "Pouvez-vous gérer un dossier d'import depuis la Chine ou l'Europe ?",
      answer: "Oui, dossier import ou export tous les marchandises et tous les pays du monde.",
    },
    {
      id: "faq-4",
      question: "Offrez-vous le transport jusqu’à l’adresse du client ?",
      answer: "Oui, nos équipes assurent la coordination complète jusqu'à la livraison finale.",
    },
  ];

  const partnersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = partnersRef.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const items = Array.from(node.querySelectorAll('.stagger-item')) as HTMLElement[];
          items.forEach((el, i) => {
            el.style.transitionDelay = (i * 150) + 'ms';
            el.classList.add('stagger-visible');
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.15 });

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const processesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = processesRef.current;
    if (!node) return;

    const mql = window.matchMedia('(min-width: 768px)');
    let intervalId: number | null = null;
    let slides = Array.from(node.querySelectorAll('.snap-start')) as HTMLElement[];

    const updateActive = (activeIndex: number) => {
      slides.forEach((s, i) => {
        if (i === activeIndex) s.classList.add('active-slide');
        else s.classList.remove('active-slide');
      });
    };

    let index = 0;

    const startAutoplay = () => {
      if (intervalId || slides.length === 0) return;
      // ensure starting position
      updateActive(index);
      slides[index].scrollIntoView?.({ behavior: 'auto', block: 'nearest', inline: 'start' });
      intervalId = window.setInterval(() => {
        index = (index + 1) % slides.length;
        slides[index].scrollIntoView?.({ behavior: 'smooth', block: 'nearest', inline: 'start' });
        updateActive(index);
      }, 5500);
    };

    const stopAutoplay = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    // Observe slides to reflect manual scroll / touch (only on mobile/tablet)
    let io: IntersectionObserver | null = null;
    if (!mql.matches) {
      io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const idx = slides.indexOf(el);
            if (idx !== -1) {
              index = idx;
              updateActive(idx);
            }
          }
        });
      }, { threshold: [0.5] });

      slides.forEach(s => io.observe(s));
    } else {
      // On desktop, ensure no slide is forced active (hover should control appearance)
      slides.forEach(s => s.classList.remove('active-slide'));
    }

    // Start autoplay only when the processes section is visible
    const visObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const isVisible = entry.isIntersecting && entry.intersectionRatio > 0.25;
        const nowMatches = window.matchMedia('(min-width: 768px)').matches;
        if (isVisible && !nowMatches) {
          // refresh slides in case DOM changed
          slides = Array.from(node.querySelectorAll('.snap-start')) as HTMLElement[];
          startAutoplay();
        } else {
          stopAutoplay();
        }
      });
    }, { threshold: [0.25] });

    visObserver.observe(node);

    const handleResize = () => {
      const nowMatches = window.matchMedia('(min-width: 768px)').matches;
      if (nowMatches) {
        stopAutoplay();
      } else {
        // if section already visible, start autoplay
        const rect = node.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        slides = Array.from(node.querySelectorAll('.snap-start')) as HTMLElement[];
        if (inView) startAutoplay();
      }
    };

    window.addEventListener('resize', handleResize);

    // clean up
    return () => {
      stopAutoplay();
      window.removeEventListener('resize', handleResize);
      if (io) io.disconnect();
      visObserver.disconnect();
    };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-brand-blue to-blue-600 text-white py-20 md:py-32 reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                25 ans d'expertise pour faire avancer votre logistique.
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
                Depuis plus de deux décennies, Transit Kolli Samira accompagne les
                entreprises nationales et internationales dans leurs opérations de
                transit et de logistique.
              </p>
              <p className="text-lg text-blue-50 mb-8">
                Notre mission : offrir des solutions rapides, précises et transparentes,
                pour relier les entreprises à leurs objectifs avec fiabilité.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-lg font-bold transition-all transform hover:scale-105"
              >
                Découvrir nos services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="hidden lg:flex justify-center items-center">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Ff437020d2595432692b5e23d56de6c22%2F55908aae084540378e8e7097120cdbda?format=webp&width=800"
                alt="Conteneur Transit"
                className="max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative overflow-hidden bg-gray-50 reveal-on-scroll" style={{ padding: "92px 0 82px" }}>
        <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 opacity-30 pointer-events-none" style={{ backgroundImage: "url('https://cdn.builder.io/api/v1/image/assets%2F9594538a551145488b546a16911c69ba%2Fda5894b320df48dc9c129d8d04143173?format=webp&width=800')", backgroundSize: "contain", backgroundRepeat: "no-repeat" }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16 flex flex-col">
            <p className="font-bold text-gray-700 max-w-3xl mb-9" style={{ fontSize: "22px", lineHeight: "32px", margin: "0 auto 52px 0" }}>
              En tant que commissionnaire en douane agréé en Algérie, <span style={{ color: "#0046ff" }}>Transit Kolli</span> accompagne entreprises et particuliers dans toutes leurs opérations d'importation et d'exportation.
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos domaines d'expertise
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-brand-blue to-brand-orange rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Transit International */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Anchor className="w-6 h-6 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Transit international
              </h3>
              <p className="text-gray-600">
                Gestion complète des importations et exportations.
              </p>
            </div>

            {/* Dédouanement */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Dédouanement
              </h3>
              <p className="text-gray-600">
                Maîtrise des procédures et conformité assurée.
              </p>
            </div>

            {/* Fret & Transport */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Fret & transport
              </h3>
              <p className="text-gray-600">
                Solutions maritimes, aériennes et terrestres.
              </p>
            </div>

            {/* Logistique Intégrée */}
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Logistique intégrée
              </h3>
              <p className="text-gray-600">
                Entreposage, coordination et suivi.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-brand-orange text-brand-orange hover:bg-orange-50 rounded-lg font-bold transition-all"
            >
              Obtenir un devis
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Processes Section */}
      <section className="py-16 bg-white reveal-on-scroll">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8" style={{ marginBottom: "58px" }}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nos processus en 4 étapes</h2>
            <div style={{ backgroundImage: "linear-gradient(to right, rgb(0, 68, 255), rgb(231, 110, 80))", borderRadius: 4, height: 4, width: 80 }} />
          </div>

          {/* Full-bleed images: break out of centered container */}
          <div className="no-scrollbar" style={{ width: '99.3vw', marginLeft: 'calc(50% - 50vw)', overflowX: 'auto', boxSizing: 'border-box' }}>
            <div ref={processesRef} className="no-scrollbar flex flex-row gap-4 md:grid md:grid-cols-4 md:gap-0 snap-x snap-mandatory overflow-x-auto md:overflow-visible" style={{ padding: '0 16px' }}>
              <div className="flex flex-col items-center text-center min-w-[80vw] sm:min-w-[45vw] md:min-w-0 snap-start">
                <div style={{ position: 'relative', width: '100%', height: 475, overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,1)' }} className="group">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2Fc5d3d0c216e447158aae8d9402f3942f" alt="Etape 1" loading="lazy" style={{ position: 'absolute', inset: 0, display: 'block', fontWeight: 400, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', backgroundColor: '#0046ff' }} className="process-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-45" />
                  <span aria-hidden className="process-text-left" style={{ position: 'absolute', top: 36, color: '#ffffff', fontSize: '48px', fontWeight: 500, zIndex: 4, pointerEvents: 'none', textShadow: '0 2px 6px rgba(0,0,0,0.6)' }}>
                    01
                  </span>

                  <div aria-hidden className="process-text-left process-text-bottom" style={{ position: 'absolute', zIndex: 6, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-title text-white font-extrabold transition-transform duration-300 transform translate-y-10 group-hover:-translate-y-0" style={{ fontSize: '26px', fontWeight: 700 }}>Analyse & préparation</div>
                  </div>

                  <div aria-hidden className="process-text-left" style={{ position: 'absolute', bottom: 26, zIndex: 5, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-desc text-white opacity-0 transform translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 max-w-xs mt-2">Nous étudions votre besoin, vos documents et les réglementations applicables.</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center text-center min-w-[80vw] sm:min-w-[45vw] md:min-w-0 snap-start">
                <div style={{ position: 'relative', width: '100%', height: 475, overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,1)' }} className="group">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F90d271d842574d5fa592e8f3ed55b799" alt="Etape 2" loading="lazy" style={{ position: 'absolute', inset: 0, display: 'block', fontWeight: 400, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', backgroundColor: '#0046ff' }} className="process-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-45" />
                  <span aria-hidden className="process-text-left" style={{ position: 'absolute', top: 36, color: '#ffffff', fontSize: '48px', fontWeight: 500, zIndex: 4, pointerEvents: 'none', textShadow: '0 2px 6px rgba(0,0,0,0.6)' }}>
                    02
                  </span>

                  <div aria-hidden className="process-text-left process-text-bottom" style={{ position: 'absolute', zIndex: 6, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-title text-white font-extrabold transition-transform duration-300 transform translate-y-10 group-hover:-translate-y-2" style={{ fontSize: '26px', fontWeight: 700 }}>Traitement & formalités</div>
                  </div>

                  <div aria-hidden className="process-text-left" style={{ position: 'absolute', bottom: 26, zIndex: 5, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-desc text-white opacity-0 transform translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 max-w-xs mt-2">Nos spécialistes effectuent toutes les procédures douanières et administratives nécessaires.</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center text-center min-w-[80vw] sm:min-w-[45vw] md:min-w-0 snap-start">
                <div style={{ position: 'relative', width: '100%', height: 475, overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,1)' }} className="group">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F212015529c5c4ab28aa3ebe8cd5efb75" alt="Etape 3" loading="lazy" style={{ position: 'absolute', inset: 0, display: 'block', fontWeight: 400, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', backgroundColor: '#0046ff' }} className="process-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-45" />
                  <span aria-hidden className="process-text-left" style={{ position: 'absolute', top: 36, color: '#ffffff', fontSize: '48px', fontWeight: 500, zIndex: 4, pointerEvents: 'none', textShadow: '0 2px 6px rgba(0,0,0,0.6)' }}>
                    03
                  </span>

                  <div aria-hidden className="process-text-left process-text-bottom" style={{ position: 'absolute', zIndex: 6, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-title text-white font-extrabold transition-transform duration-300 transform translate-y-10 group-hover:-translate-y-0" style={{ fontSize: '26px', fontWeight: 700 }}>Suivi & coordination</div>
                  </div>

                  <div aria-hidden className="process-text-left" style={{ position: 'absolute', bottom: 26, zIndex: 5, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-desc text-white opacity-0 transform translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 max-w-xs mt-2">Nous assurons un suivi constant du dossier, avec communication en temps réel.</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center text-center min-w-[80vw] sm:min-w-[45vw] md:min-w-0 snap-start">
                <div style={{ position: 'relative', width: '100%', height: 475, overflow: 'hidden' }} className="group">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F306c7ade4e7b4c338199cb9039aa8bfc" alt="Etape 4" loading="lazy" style={{ position: 'absolute', inset: 0, display: 'block', fontWeight: 400, width: '99%', height: '100%', objectFit: 'cover' }} />
                  <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', backgroundColor: '#0046ff' }} className="process-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-45" />
                  <span aria-hidden className="process-text-left" style={{ position: 'absolute', top: 36, color: '#ffffff', fontSize: '48px', fontWeight: 500, zIndex: 4, pointerEvents: 'none', textShadow: '0 2px 6px rgba(0,0,0,0.6)' }}>
                    04
                  </span>

                  <div aria-hidden className="process-text-left process-text-bottom" style={{ position: 'absolute', zIndex: 6, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-title text-white font-extrabold transition-transform duration-300 transform translate-y-10 group-hover:-translate-y-0" style={{ fontSize: '26px', fontWeight: 700 }}>Livraison & clôture</div>
                  </div>

                  <div aria-hidden className="process-text-left" style={{ position: 'absolute', bottom: 26, zIndex: 5, pointerEvents: 'none', textAlign: 'left' }}>
                    <div className="process-desc text-white opacity-0 transform translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 max-w-xs mt-2">Votre marchandise arrive à destination, accompagnée de tous les justificatifs requis.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Figures Section */}
      <section className="relative py-20 md:py-32 bg-white mobile-padding-bottom reveal-on-scroll" style={{ padding: "48px 0 128px" }}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos repères de performance
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-brand-blue to-brand-orange rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Years */}
            <div className="text-center">
              <CountOnVisible end={25} prefix="+" className="text-5xl md:text-6xl font-bold text-brand-blue mb-4" />
              <p className="text-lg text-gray-700 font-semibold">
                ans d'activité continue
              </p>
            </div>

            {/* Locations */}
            <div className="text-center">
              <RevealByCount end={3} items={["Sétif,", "Alger,", "Béjaïa"]} className="text-5xl md:text-6xl font-bold text-brand-orange mb-4" />
            </div>

            {/* Partners */}
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-brand-blue mb-4">
                Partenaires de référence
              </div>
              <div ref={partnersRef} className="grid grid-cols-3 gap-[18px] items-center justify-items-center" style={{ gridTemplate: 'none / repeat(3, minmax(0px, 1fr))' }}>
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2Fc75187bfe53e437bb979cb2259204572?format=webp&width=800" alt="Sonatrach" className="h-14 object-contain rounded-[7px] overflow-hidden stagger-item" />
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2Fd1d30eb08f4c4f2cb2efd26e5e5ca449" alt="Force Express" className="h-14 object-contain stagger-item" />
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F8a21788cc78647e496f1ea6b6b9dddc9" alt="Sekceram" className="h-14 object-contain stagger-item" />
                <img src="https://cdn.builder.io/api/v1/image/assets%2F5b6505a026914ab59ebde3a74ba47731%2F69f413bb2e6a499b8e6f8f8151241ab3?format=webp" alt="Okids" className="h-14 object-contain col-span-3 justify-self-center rounded-[7px] overflow-hidden stagger-item" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden reveal-on-scroll" style={{ padding: "82px 0", backgroundColor: "rgba(248, 248, 248, 1)" }}>
        <div className="absolute right-0 top-0 w-full h-[60%] lg:w-[55%] lg:top-0 lg:bottom-0 lg:h-full overflow-hidden" style={{ zIndex: 0 }}>
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F9594538a551145488b546a16911c69ba%2F3da4677b94bc47c29c2a5130f348d798"
            alt="Logistics and Shipping"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(0, 70, 255, 0.35)" }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-xl">
            <div className="bg-white rounded-lg p-12 sswe mt-[42px] sm:mt-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Faites confiance à une équipe d'<span className="text-brand-blue">expérience</span>.
              </h2>
              <p className="text-lg md:text-xl text-gray-900 mb-8 leading-relaxed">
                Nos spécialistes sont à votre écoute pour concevoir la solution
                logistique qui répond à vos exigences.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand-orange hover:bg-orange-600 text-white rounded-lg font-bold transition-all transform hover:scale-105"
              >
                Nous contacter
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="reveal-on-scroll" style={{ position: "relative", backgroundColor: "rgb(0, 70, 255)", padding: "82px 0 128px", overflow: "hidden" }}>
        {/* decorative background watermark */}
        <div aria-hidden className="faqs-watermark" style={{ position: "absolute", left: 0, transform: "rotate(90deg)", transformOrigin: "left bottom", fontWeight: 900, color: "#ffffff", opacity: 0.12, pointerEvents: "none", zIndex: 0 }}>
          FAQs
        </div>
        <div style={{ position: "relative", zIndex: 1, fontWeight: 400, maxWidth: "896px", margin: "0 auto", padding: "0 32px" }}>
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Questions fréquentes</h2>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <div key={item.id} className="rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFAQ(openFAQ === item.id ? null : item.id)}
                  className="w-full flex items-center justify-between text-white"
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    color: "rgb(255, 255, 255)",
                    fontWeight: 400,
                    justifyContent: "space-between",
                    width: "100%",
                    padding: index === 0 ? "42px 12px 10px" : "36px 12px 10px",
                  }}
                >
                  <h3 className="text-lg font-bold text-left text-white">{item.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 ${
                      openFAQ === item.id ? "rotate-180" : ""
                    } text-white`}
                  />
                  {/* animated bottom line */}
                  <span
                    aria-hidden
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: "1.6px",
                      backgroundColor: "#ffffff",
                      width: openFAQ === item.id ? "0%" : "100%",
                      transition: "width 250ms ease",
                    }}
                  />
                </button>
                {openFAQ === item.id && (
                  <div className="px-6 py-4" style={{ color: "rgb(255,255,255)" }}>
                    <p className="text-white">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
