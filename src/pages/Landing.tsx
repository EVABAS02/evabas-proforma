import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import { LazyMotion, MotionConfig, domAnimation, m, useInView, animate } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Logo } from '@/components/Logo';
import { SpotlightNavbar } from '@/components/ui/spotlight-navbar';
import { LightLines } from '@/components/ui/light-lines';
import { Users2, LayoutGrid, FileDown, Zap, Send, ClipboardList, MessageCircle, Star, Mail, Menu, X, ArrowRight, ChevronDown } from 'lucide-react';

const features = [
  { Icon: Users2, title: 'Gestion des clients', desc: 'Ajoutez et organisez vos clients avec toutes leurs informations en un seul endroit.' },
  { Icon: LayoutGrid, title: 'Catalogue produits', desc: 'Créez votre catalogue avec prix unitaires prédéfinis en FCFA.' },
  { Icon: FileDown, title: 'Génération PDF', desc: 'Générez des factures proforma professionnelles en PDF en un clic.' },
  { Icon: Zap, title: 'Ultra rapide', desc: "Interface fluide pour créer vos proformas en moins d'une minute." },
  { Icon: Send, title: 'Partage WhatsApp', desc: 'Envoyez vos factures directement via WhatsApp en un tap.' },
  { Icon: ClipboardList, title: 'Historique complet', desc: 'Retrouvez toutes vos proformas avec statuts et suivi intégré.' },
];

const testimonials = [
  { quote: "Avant je perdais 20 minutes par facture avec Excel. Maintenant c'est moins de 2 minutes.", name: 'Adjoua K.', role: 'Gérante, Abidjan', avatar: 'https://i.pravatar.cc/80?img=47' },
  { quote: "Mes clients reçoivent des factures professionnelles directement sur WhatsApp. C'est parfait pour mon commerce.", name: 'Moussa D.', role: 'Importateur, Cotonou', avatar: 'https://i.pravatar.cc/80?img=12' },
  { quote: "Le catalogue produits me fait gagner un temps fou. Je recommande à tous les commerçants.", name: 'Fatoumata B.', role: 'Responsable achats, Dakar', avatar: 'https://i.pravatar.cc/80?img=56' },
];

const advantagesLeft = [
  { title: 'GAIN DE TEMPS', desc: "Créez une proforma en moins d'une minute au lieu de 15 minutes avec Excel." },
  { title: 'ZÉRO ERREUR', desc: 'Les calculs sont automatiques. Fini les erreurs de formules.' },
];

const advantagesRight = [
  { title: 'IMAGE PROFESSIONNELLE', desc: "Des documents élégants qui renforcent la crédibilité de votre entreprise." },
  { title: 'ACCESSIBLE PARTOUT', desc: "Utilisez l'application depuis n'importe quel appareil, à tout moment." },
];

// Éléments de la barre de navigation : le clic fait défiler vers la section qui porte cet identifiant.
const NAV_ITEMS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Avantages', href: '#avantages' },
];

// Mettre true pour afficher aussi les traits de lumière animés sur téléphone (plus gourmand en batterie).
const FOND_ANIME_SUR_MOBILE = false;

// Vrai quand le fond animé doit être affiché : écran large (ou option ci-dessus) et animations non réduites.
function useFondAnime(): boolean {
  const requete = FOND_ANIME_SUR_MOBILE
    ? '(prefers-reduced-motion: no-preference)'
    : '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
  const [actif, setActif] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(requete).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(requete);
    const maj = () => setActif(mq.matches);
    maj();
    mq.addEventListener('change', maj);
    return () => mq.removeEventListener('change', maj);
  }, [requete]);
  return actif;
}

// Composant pour animer les chiffres (sans animation pour ceux qui ont réduit les animations)
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    const el = ref.current;
    if (!isInView || !el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = value.toLocaleString('fr-FR') + suffix;
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate(v) {
        el.textContent = Math.floor(v).toLocaleString('fr-FR') + suffix;
      },
    });
    return () => controls.stop();
  }, [isInView, value, suffix]);

  return <span ref={ref} className="tabular-nums">0{suffix}</span>;
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const fondAnime = useFondAnime();

  // Ferme le menu puis fait défiler jusqu'à la section (le décalage sous la barre fixe vient de scroll-mt-*).
  const allerA = (id: string) => {
    setMenuOpen(false);
    if (id === 'accueil') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const lien = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    allerA(id);
  };

  // Le menu mobile se ferme avec la touche Échap et quand l'écran devient large.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const surTaille = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('keydown', surTouche);
    window.addEventListener('resize', surTaille);
    return () => {
      window.removeEventListener('keydown', surTouche);
      window.removeEventListener('resize', surTaille);
    };
  }, [menuOpen]);

  return (
    <div className="font-texte min-h-screen bg-white text-black selection:bg-blue-600 selection:text-white">
      {/* BARRE DU HAUT EN BLANC PUR */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 md:h-20">
          {/* Logo : retour en haut de la page */}
          <a href="#accueil" onClick={lien('accueil')} className="cursor-pointer" aria-label="Evabas, retour en haut de la page">
            <Logo />
          </a>

          {/* Navigation centrale : barre à lumière, à partir de la taille tablette */}
          <div className="hidden md:block">
            <SpotlightNavbar items={NAV_ITEMS} />
          </div>

          {/* Bouton de connexion (grand écran) et bouton du menu (téléphone) */}
          <div className="flex items-center gap-3">
            <Link
              to="/auth"
              className="hidden items-center justify-center rounded-full bg-black px-6 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-gray-800 sm:inline-flex"
            >
              Se connecter
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-black hover:bg-gray-100 md:hidden"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <>
            {/* Fond assombri : un appui à côté du menu le ferme */}
            <div
              className="fixed inset-x-0 bottom-0 top-16 bg-black/30 md:hidden"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <div id="menu-mobile" className="absolute inset-x-0 top-full border-t border-gray-100 bg-white shadow-lg md:hidden">
              <nav aria-label="Menu principal" className="flex flex-col gap-1 p-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={lien(item.href.slice(1))}
                    className="flex min-h-12 items-center rounded-xl px-4 text-base font-semibold text-gray-900 hover:bg-gray-50 active:bg-gray-100"
                  >
                    {item.label}
                  </a>
                ))}
                <Link
                  to="/auth"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex min-h-12 items-center justify-center rounded-xl bg-black text-sm font-bold text-white"
                >
                  Se connecter
                </Link>
              </nav>
            </div>
          </>
        )}
      </header>

      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <main>
            {/* HERO : remplit le premier écran sur téléphone */}
            <section
              id="accueil"
              className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-gradient-to-b from-blue-700 to-blue-600 pb-20 pt-10 text-white sm:py-20 md:min-h-0 md:py-24"
            >
              {/* Fond animé : traits de lumière (écran large seulement, voir FOND_ANIME_SUR_MOBILE) */}
              {fondAnime && <LightLines gradientFrom="#1D4ED8" gradientTo="#2563EB" />}

              <div className="container relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
                <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                  <h1 className="font-titre mb-5 text-balance text-[2.75rem] font-normal leading-[1.05] tracking-normal text-white sm:text-6xl sm:leading-[1.05] md:text-7xl md:leading-[1.05] lg:text-8xl lg:leading-[1.05]">
                    Créez vos factures pro forma
                    <span className="block">en 60 secondes</span>
                  </h1>

                  <p className="mx-auto mb-8 max-w-2xl text-base font-medium leading-relaxed text-white sm:text-lg md:text-xl">
                    L'outil le plus simple pour gérer vos clients, vos produits et générer des factures proforma professionnelles en quelques clics.
                  </p>

                  <Link
                    to="/auth?mode=signup"
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold text-blue-900 shadow-xl transition-all hover:-translate-y-0.5 hover:bg-blue-50 sm:px-10 sm:py-4 sm:text-lg"
                  >
                    S'inscrire <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {/* Boîte de statistiques avec animation */}
                  <div className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-2 rounded-3xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:mt-12 sm:gap-4 sm:p-6">
                    <div className="text-center">
                      <div className="font-titre text-2xl font-normal sm:text-3xl">
                        <AnimatedCounter value={500} suffix="+" />
                      </div>
                      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white">Entreprises</div>
                    </div>
                    <div className="border-x border-white/20 px-2 text-center">
                      <div className="font-titre text-2xl font-normal sm:text-3xl">
                        <AnimatedCounter value={10000} suffix="+" />
                      </div>
                      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white">Factures</div>
                    </div>
                    <div className="text-center">
                      <div className="font-titre text-2xl font-normal sm:text-3xl">
                        <AnimatedCounter value={60} suffix="s" />
                      </div>
                      <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white">Chronomètre</div>
                    </div>
                  </div>
                </m.div>
              </div>

              {/* Flèche vers la suite (téléphone) */}
              <a
                href="#fonctionnalites"
                onClick={lien('fonctionnalites')}
                aria-label="Voir les fonctionnalités"
                className="absolute bottom-4 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/50 text-white md:hidden"
              >
                <ChevronDown className="h-5 w-5 motion-safe:animate-bounce" aria-hidden="true" />
              </a>
            </section>

            {/* FONCTIONNALITÉS SUR FOND BLANC PUR */}
            <section id="fonctionnalites" className="scroll-mt-16 bg-white py-12 sm:py-16 md:scroll-mt-20">
              <div className="container mx-auto max-w-7xl px-4 sm:px-8">
                <div className="mx-auto mb-10 max-w-2xl text-center">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-blue-600">FONCTIONNALITÉS</span>
                  <h2 className="font-titre mb-2 text-3xl font-normal tracking-normal text-black sm:text-5xl">Tout ce dont vous avez besoin</h2>
                  <p className="text-sm font-medium text-gray-500 sm:text-base">Une solution complète pour gérer vos factures proforma de A à Z.</p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {features.map((f, i) => (
                    <m.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                      <div className="group h-full rounded-3xl border border-gray-100 bg-gray-50 p-6 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-xl hover:shadow-blue-600/5">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md transition-transform group-hover:scale-110">
                          <f.Icon size={24} />
                        </div>
                        <h3 className="font-titre mb-2 text-xl font-normal tracking-wide text-black">{f.title}</h3>
                        <p className="text-sm font-medium leading-relaxed text-gray-500">{f.desc}</p>
                      </div>
                    </m.div>
                  ))}
                </div>
              </div>
            </section>

            {/* TÉMOIGNAGES SUR FOND BLANC PUR */}
            <section className="border-t border-gray-100 bg-white py-12 sm:py-16">
              <div className="container mx-auto max-w-7xl px-4 sm:px-8">
                <div className="mx-auto mb-10 max-w-2xl text-center">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-blue-600">TÉMOIGNAGES</span>
                  <h2 className="font-titre text-3xl font-normal tracking-normal text-black sm:text-5xl">Ils nous font confiance</h2>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {testimonials.map((t, i) => (
                    <m.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <div className="flex h-full flex-col justify-between rounded-3xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
                        <div>
                          <div className="mb-3 flex gap-1">
                            {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-blue-600 text-blue-600" />)}
                          </div>
                          <p className="mb-4 text-sm font-medium italic leading-relaxed text-gray-700 sm:text-base">"{t.quote}"</p>
                        </div>
                        <div className="flex items-center gap-4 border-t border-gray-200/60 pt-3">
                          <img src={t.avatar} alt={t.name} width={40} height={40} className="h-10 w-10 rounded-full border-2 border-gray-200 object-cover" loading="lazy" />
                          <div>
                            <p className="text-sm font-bold text-black">{t.name}</p>
                            <p className="text-xs font-semibold text-gray-500">{t.role}</p>
                          </div>
                        </div>
                      </div>
                    </m.div>
                  ))}
                </div>
              </div>
            </section>

            {/* AVANTAGES : blocs de texte reliés à la facture centrale par des lignes (grand écran) */}
            <section id="avantages" className="relative scroll-mt-16 overflow-hidden border-t border-gray-100 bg-white py-12 sm:py-16 md:scroll-mt-20">
              <div className="container mx-auto max-w-7xl px-4 sm:px-8">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-blue-600">AVANTAGES</span>
                  <h2 className="font-titre text-3xl font-normal tracking-normal text-black sm:text-5xl">Pourquoi choisir Evabas ?</h2>
                </div>

                <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-3">

                  {/* SVG Connecteurs (lignes bleues de la facture vers les blocs) */}
                  <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
                    <svg className="h-full w-full" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M 360 130 C 310 130, 290 110, 240 110" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="360" cy="130" r="4" fill="#2563EB" />
                      <circle cx="240" cy="110" r="4" fill="#2563EB" />

                      <path d="M 360 270 C 310 270, 290 290, 240 290" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="360" cy="270" r="4" fill="#2563EB" />
                      <circle cx="240" cy="290" r="4" fill="#2563EB" />

                      <path d="M 640 130 C 690 130, 710 110, 760 110" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="640" cy="130" r="4" fill="#2563EB" />
                      <circle cx="760" cy="110" r="4" fill="#2563EB" />

                      <path d="M 640 270 C 690 270, 710 290, 760 290" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
                      <circle cx="640" cy="270" r="4" fill="#2563EB" />
                      <circle cx="760" cy="290" r="4" fill="#2563EB" />
                    </svg>
                  </div>

                  {/* Colonne gauche (avantages 1 et 2) */}
                  <div className="z-10 space-y-6">
                    {advantagesLeft.map((a) => (
                      <div key={a.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-blue-300">
                        <h3 className="font-titre mb-1 text-lg font-normal tracking-wide text-black">{a.title}</h3>
                        <p className="text-xs font-medium leading-relaxed text-gray-600 sm:text-sm">{a.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* Colonne centrale : facture proforma */}
                  <div className="relative z-10 my-4 flex items-center justify-center lg:my-0">
                    <Card className="relative w-full max-w-xs rounded-3xl border border-blue-200 bg-white p-6 shadow-xl">
                      <div className="mb-4 flex items-start justify-between border-b border-gray-100 pb-4">
                        <div>
                          <p className="font-titre text-lg font-normal tracking-wide text-black">Mon Entreprise</p>
                          <p className="text-[11px] font-medium text-gray-500">Cotonou, Bénin</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black tracking-wider text-blue-600">PROFORMA</p>
                          <p className="mt-0.5 font-mono text-xs font-bold text-black">FP-2026</p>
                        </div>
                      </div>
                      <div className="mb-4 space-y-2 text-xs">
                        {['Vin rouge Bordeaux', 'Huile végétale 5L', 'Savon de Marseille'].map((item, i) => (
                          <div key={item} className="flex justify-between border-b border-gray-50 py-1.5">
                            <span className="font-semibold text-black">{item}</span>
                            <span className="font-mono text-gray-600">{(i + 1) * 4} × 5 000</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between border-t-2 border-black pt-2 text-sm">
                        <span className="font-bold text-black">Total TTC</span>
                        <span className="font-black text-blue-600">180 200 FCFA</span>
                      </div>
                    </Card>
                  </div>

                  {/* Colonne droite (avantages 3 et 4) */}
                  <div className="z-10 space-y-6">
                    {advantagesRight.map((a) => (
                      <div key={a.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-blue-300">
                        <h3 className="font-titre mb-1 text-lg font-normal tracking-wide text-black">{a.title}</h3>
                        <p className="text-xs font-medium leading-relaxed text-gray-600 sm:text-sm">{a.desc}</p>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </section>
          </main>
        </MotionConfig>
      </LazyMotion>

      {/* PIED DE PAGE EN DÉGRADÉ BLEU ET TEXTES EN NOIR */}
      <footer className="border-t border-blue-400 bg-gradient-to-t from-blue-500 to-blue-600 py-12 text-black">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 text-center sm:px-8 md:grid-cols-3 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <a href="#accueil" onClick={lien('accueil')} className="cursor-pointer" aria-label="Evabas, retour en haut de la page">
              <Logo />
            </a>
            <p className="mt-4 max-w-xs text-sm font-semibold text-black/80">La facturation proforma simple pour les entreprises africaines.</p>
          </div>
          <div>
            <h4 className="font-titre mb-4 text-base font-normal uppercase tracking-wider text-black">Navigation</h4>
            <ul className="space-y-2 text-sm font-semibold text-black/90">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={lien(item.href.slice(1))} className="hover:underline">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-titre mb-4 text-base font-normal uppercase tracking-wider text-black">Contact</h4>
            <ul className="inline-flex flex-col items-center space-y-2 text-sm font-semibold text-black/90 md:items-start">
              <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-black" /> +229 0161406443</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-black" /> leonevabas@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-8 max-w-7xl border-t border-black/10 px-4 pt-6 text-center text-xs font-bold text-black/80 sm:px-8">
          © 2026 EVABAS. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}