import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Star, ShieldCheck, Send, Sparkles, Sprout, Hammer, Trees, ClipboardCheck, Eye } from 'lucide-react';
import { translations } from '../translations';

interface HomeHeroProps {
  language: 'en' | 'es' | 'fr';
  theme: string;
  setTheme: (theme: string) => void;
  onAddNotification: (title: string, message: string, type: 'inquiry' | 'order' | 'booking' | 'system' | 'security') => void;
  onSubmitInquiry: (inquiry: any) => Promise<boolean>;
}

export default function HomeHero({
  language,
  theme,
  setTheme,
  onAddNotification,
  onSubmitInquiry
}: HomeHeroProps) {
  const t = translations[language];

  // State for unified system audit search simulation
  const [searchQuery, setSearchQuery] = useState('React, Shopify, SEO');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[] | null>(null);

  // State for inquiry form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contactService, setContactService] = useState('Bespoke React Application Mapping');
  const [contactMessage, setContactMessage] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Search technology database trigger
  const handleQueryFlora = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearching(true);
    setSearchResults(null);
    
    setTimeout(() => {
      setSearchResults([
        {
          zone: "Lighthouse Performance Grade A+",
          soil: "Edge CDN / Serverless Cloud Distribution",
          verified: true,
          flora: "Modern React Architecture, Tailwind CSS Grid system, Optimized Shopify APIs",
          matchRate: "100% SEO Rating"
        },
        {
          zone: "Core Web Vitals Speed Score 99/100",
          soil: "Dynamic React Client-Side hydration & cached assets",
          verified: true,
          flora: "D3 Visualizations, Recharts Engine, Secure MFA Consultations",
          matchRate: "99% Mobile Score"
        }
      ]);
      setSearching(false);
      onAddNotification(
        "SEO Audit Completed",
        `Discovered optimized web structures matching '${searchQuery}' tech index.`,
        "system"
      );
    }, 1200);
  };

  // Submit Landscaping Lead
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;
    setFormLoading(true);
    try {
      const success = await onSubmitInquiry({
        name: contactName,
        email: contactEmail,
        company: contactCompany,
        service: contactService,
        message: contactMessage,
        fiverrOrderLinked: true
      });
      if (success) {
        setFormSuccess(true);
        onAddNotification(
          "Project Valuation Logged",
          `Landscape specifications recorded for ${contactName}. Estimation generated!`,
          "inquiry"
        );
        // Clear fields
        setContactName('');
        setContactEmail('');
        setContactCompany('');
        setContactMessage('');
      }
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className={`font-sans pb-20 space-y-24 ${
      theme === 'red-black-white' ? 'bg-black text-white' : 'bg-slate-950 text-slate-100'
    }`} id="home-hero-root">

      {/* LUXURY CINEMATIC HERO BANNER (Added at the top of landing page) */}
      <div className="relative overflow-hidden w-full border-b border-slate-900 bg-slate-950" id="luxury-cinematic-banner">
        {/* Background Image with Dark Linear Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={
              theme === 'red-black-white'
                ? "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1600&q=80"
                : "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"
            }
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-transform duration-1000 scale-102 hover:scale-105 ${
              theme === 'red-black-white' ? 'grayscale brightness-[0.25] sepia-[20%] hue-rotate-[320deg]' : 'brightness-[0.4]'
            }`}
            alt="Estate Garden Hero Back"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${
            theme === 'red-black-white' 
              ? 'from-black via-black/70 to-transparent' 
              : 'from-slate-950 via-slate-950/70 to-slate-950/20'
          }`} />
        </div>

        {/* Banner Inner Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 sm:py-32 flex flex-col justify-center min-h-[55vh] lg:min-h-[65vh]">
          <div className="max-w-4xl space-y-6">
            
            {/* Elite Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold font-mono tracking-widest uppercase ${
                theme === 'red-black-white'
                  ? 'bg-red-950/40 text-red-500 border border-red-650/40'
                  : 'bg-red-950/40 text-red-400 border border-red-900/60'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
              <span>
                {language === 'es' 
                  ? 'CONSULTORES DESIGNADOS CON fiverr ELITE' 
                  : language === 'fr' 
                  ? 'CONCEPTEURS CERTIFIÉS fiverr ELITE' 
                  : 'FIVERR ELITE CERTIFIED CONSULTANTS'
                }
              </span>
            </motion.div>

            {/* Cinematic Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl sm:text-7xl font-extrabold tracking-tighter leading-tight select-all text-white"
            >
              Elevating Digital Space <br />
              <span className="text-red-650 font-black">To High-Performance Artistry</span>
            </motion.h1>

            {/* Narrative Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`text-sm sm:text-base leading-relaxed max-w-2xl font-light ${
                theme === 'red-black-white' ? 'text-neutral-300' : 'text-slate-300'
              }`}
            >
              Bespoke high-end custom application architectures, secure Shopify/React platforms, and advanced search engine optimizations. We seamlessly blend clean Interactive UX/UI, blazing-fast serverless endpoints, and rigorous security standards to build digital masterpieces that rank.
            </motion.p>

            {/* Luxury Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={() => {
                  const el = document.getElementById('landscape-services-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg active:scale-95 duration-250 ${
                  theme === 'red-black-white'
                    ? 'bg-red-650 text-white hover:bg-red-600 shadow-red-950/50'
                    : 'bg-red-600 text-white hover:bg-red-500 hover:scale-102 shadow-red-950/50'
                }`}
              >
                {language === 'es' ? 'Explorar Servicios' : language === 'fr' ? 'Découvrir Services' : 'Explore Collections'}
              </button>
              
              <button
                onClick={() => {
                  const el = document.getElementById('valuation-gate');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wide transition-all cursor-pointer border ${
                  theme === 'red-black-white'
                    ? 'border-red-600 bg-black text-white hover:bg-neutral-900'
                    : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900 text-slate-200 hover:border-red-600'
                }`}
              >
                {language === 'es' ? 'Presupuesto Rápido' : language === 'fr' ? 'Devis Instantané' : 'Instant Estimate'}
              </button>
            </motion.div>

          </div>
        </div>

        {/* Bottom Abstract Bar Details */}
        <div className={`border-t py-4 ${
          theme === 'red-black-white' ? 'border-red-950 bg-black/60 text-white' : 'border-slate-900 bg-slate-950/60 text-slate-400'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-[10px] sm:text-xs">
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-extrabold font-mono text-base">250+</span>
              <span className="uppercase tracking-wider font-bold opacity-80">
                {language === 'es' ? 'Proyectos Entregados' : language === 'fr' ? 'Projets Réalisés' : 'Estates Converted'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-extrabold font-mono text-base">99.8%</span>
              <span className="uppercase tracking-wider font-bold opacity-80">
                {language === 'es' ? 'Satisfacción' : language === 'fr' ? 'Satisfaction' : 'Certified Ratings'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-extrabold font-mono text-base">10+</span>
              <span className="uppercase tracking-wider font-bold opacity-80">
                {language === 'es' ? 'Años de Prestigio' : language === 'fr' ? 'Ans d\'Expérience' : 'Years Experience'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-extrabold font-mono text-base font-bold">24H</span>
              <span className="uppercase tracking-wider font-bold opacity-80">
                {language === 'es' ? 'Soporte Especial' : language === 'fr' ? 'Assistance' : 'Technical Support'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* SECTION 1: HERO CONTAINER (Welcome to SMAHWEB) */}
      <div className="relative pt-12 sm:pt-16 lg:pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-950/40 text-red-400 border border-red-900/60"
            >
              <Sparkles className="w-3.5 h-3.5 text-red-500 animate-spin" />
              <span>Secure Modern Applications &amp; Commerce</span>
            </motion.div>

            <h1 className="text-4.5xl sm:text-5.5xl font-black tracking-tight leading-none text-white select-all">
              Bespoke Applications <br />
              <span className="text-red-650 block mt-1 hover:text-red-500 transition-colors">
                Engineered to Convert
              </span>
            </h1>

            <p className="text-base text-slate-400 leading-relaxed max-w-2xl font-medium">
              We design, build, and optimize high-grade modern applications, customized Shopify digital facades, and secure serverless backend networks. Turn your corporate identity or e-commerce target into an ultra-fast, user-friendly digital machine with certified code and optimized SEO.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById('landscape-services-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-xl bg-red-650 font-bold text-sm text-white hover:bg-red-500 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-red-950/50 cursor-pointer"
              >
                View Services
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('valuation-gate');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl border border-slate-800 hover:border-red-600 hover:bg-slate-900 text-slate-200 font-bold text-sm transition-all cursor-pointer"
              >
                Inquire Proposal
              </button>
            </div>

            {/* Micro Badges (Expertise credentials) */}
            <div className="grid grid-cols-2 gap-4 max-w-md pt-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-920">
                <div className="p-2 rounded-lg bg-red-950/50 text-red-500">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-slate-200">Defense-Grade Sec</p>
                  <p className="text-[10px] text-slate-500">Rigid compliance</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-920">
                <div className="p-2 rounded-lg bg-red-950/50 text-red-500">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-slate-200">SEO &amp; Lead Systems</p>
                  <p className="text-[10px] text-slate-500">Engineered to rank</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Column (Beautiful Cottage Image as shown in screenshot) */}
          <div className="lg:col-span-5 relative">
            <div className={`absolute inset-0 rounded-3xl blur-2xl ${
              theme === 'red-black-white' ? 'bg-red-600/10' : 'bg-gradient-to-tr from-red-650/10 to-transparent'
            }`} />
            <div className={`relative overflow-hidden rounded-3xl border shadow-2xl transition-all ${
              theme === 'red-black-white' ? 'border-red-600 ring-2 ring-red-600/35' : 'border-slate-900'
            }`}>
              <img
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80"
                referrerPolicy="no-referrer"
                onClick={() => {
                  setTheme('red-black-white');
                  onAddNotification(
                    "Theme Preset Synchronized",
                    "Activated luxury Red, Black & White absolute high-contrast theme.",
                    "system"
                  );
                }}
                className={`w-full h-[460px] object-cover transition-transform duration-700 cursor-pointer ${
                  theme === 'red-black-white' ? 'scale-105' : 'hover:scale-105'
                }`}
                title="Click to activate absolute Red, Black & White Theme!"
                alt="Beautiful Landscape Cottage"
              />
              <div className={`absolute bottom-5 left-5 right-5 p-4 rounded-2xl backdrop-blur-md space-y-1 border ${
                theme === 'red-black-white' ? 'bg-black/95 border-red-600 text-white' : 'bg-slate-950/80 border-slate-800'
              }`}>
                <p className="text-xs font-bold text-red-500">Latest Signature Project</p>
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>Oak & Iron Guild Estate</span>
                  <span>Completed May 2026</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 2: SYSTEM ARCHITECTURES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="landscape-services-section">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <h2 className="text-3xl font-black text-white tracking-tight">
            Our Architectural Services
          </h2>
          <hr className="w-12 border-t-2 border-red-650 mx-auto" />
          <p className="text-xs text-slate-400 font-medium">
            Designed to fit your specifications: custom database architectures, search engine optimization, and lightning-fast client interfaces.
          </p>
        </div>

        {/* 3 Horizontal Cards (Matching exactly page layout with auto-equal heights) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: Performance Frontends */}
          <div className={`group relative rounded-2xl overflow-hidden border bg-slate-900/40 min-h-[38vh] h-full flex flex-col justify-end p-6 hover:border-red-900/30 transition-all ${
            theme === 'red-black-white' ? 'border-red-600' : 'border-slate-900'
          }`}>
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.3]"
                alt="Web development code"
              />
            </div>
            <div className="relative z-10 space-y-2">
              <h3 className="font-extrabold text-lg text-white">Performance Frontends</h3>
              <p className="text-xs text-slate-300">
                Pristine interactive web user interfaces styled with custom tailwind frameworks and smooth motion animations.
              </p>
              <div className="flex items-center gap-1.5 text-red-500 font-mono text-[10px] font-bold">
                <span>View project metrics</span>
                <span>&rarr;</span>
              </div>
            </div>
          </div>

          {/* Card 2: E-Commerce stores */}
          <div className={`group relative rounded-2xl overflow-hidden border bg-slate-900/40 min-h-[38vh] h-full flex flex-col justify-end p-6 hover:border-red-900/30 transition-all ${
            theme === 'red-black-white' ? 'border-red-600' : 'border-slate-900'
          }`}>
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.3]"
                alt="E-Commerce store interface"
              />
            </div>
            <div className="relative z-10 space-y-2">
              <h3 className="font-extrabold text-lg text-white">Custom Shopify &amp; Storefronts</h3>
              <p className="text-xs text-slate-300">
                Robust checkout paths, lightning fast shopping cart experiences, and customized third-party application plug-ins.
              </p>
              <div className="flex items-center gap-1.5 text-red-500 font-mono text-[10px] font-bold">
                <span>Configure integrations</span>
                <span>&rarr;</span>
              </div>
            </div>
          </div>

          {/* Card 3: Enterprise APIs & SDKs */}
          <div className={`p-8 rounded-2xl text-white flex flex-col justify-between hover:scale-[1.02] transition-transform duration-350 shadow-xl shadow-red-950/40 relative overflow-hidden min-h-[38vh] h-full ${
            theme === 'red-black-white' ? 'bg-red-650' : 'bg-red-700'
          }`}>
            <div className="absolute right-0 top-0 translate-x-5 -translate-y-5 opacity-10">
              <ShieldCheck className="w-56 h-56" />
            </div>
            <div className="space-y-4 relative z-10">
              <div className="inline-flex p-2 bg-red-900/50 border border-red-500 rounded-lg text-white">
                <ShieldCheck className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="font-black text-xl leading-tight">Advanced Cloud Engines</h3>
              <p className="text-xs text-red-100 leading-relaxed">
                Secure, stateful cloud backends designed to synchronize user data across clients without downtime. Integrated with standard multi-factor protocols.
              </p>
            </div>
            <div className="pt-6 relative z-10">
              <button
                onClick={() => {
                  const el = document.getElementById('valuation-gate');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2.5 w-full bg-white text-red-700 hover:bg-red-50 font-extrabold rounded-lg text-xs transition-all cursor-pointer shadow-sm text-center"
              >
                Inquire This Module
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 3: Content Split Section (Optimized for Web Speed) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="space-y-6">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
              Engineered Performance
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-black text-white tracking-tight leading-tight select-all">
              Engineered For Peak Speed &amp; SEO
            </h2>
            <hr className="w-12 border-t-2 border-red-650" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
              Every digital concept has unique market opportunities. Our system architects write high-performance React frontends, optimize Shopify checkout latency, and implement secure cloud APIs. The results are incredibly fast web portals that raise search engine rankings dynamically and increase conversion metrics in real-time.
            </p>
            <div className="pt-4">
              <a
                href="#valuation-gate"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('valuation-gate');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-red-500/35 hover:border-red-500 hover:bg-slate-900/50 text-red-500 font-bold text-xs uppercase tracking-wider transition-all"
              >
                Request Consultation &rarr;
              </a>
            </div>
          </div>

          {/* Right Column Tech Image */}
          <div className="overflow-hidden rounded-3xl border border-slate-900 shadow-xl h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 blur-[0.5px] brightness-[0.7]"
              alt="Systems Architecture Diagram Layout"
            />
          </div>

        </div>
      </div>

      {/* SECTION 4: Gallery Section (Aesthetic Portfolios) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <h2 className="text-3xl font-black text-white tracking-tight">
            Aesthetic Interfaces &amp; Clean Designs
          </h2>
          <hr className="w-12 border-t-2 border-red-650 mx-auto" />
          <p className="text-xs text-slate-400 font-medium">
            A curated database of responsive code structures, bespoke design patterns, and deployed system profiles.
          </p>
        </div>

        {/* 3 Column Image Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="overflow-hidden rounded-2xl border border-slate-900 h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 brightness-75"
              alt="Responsive web interface UI"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-900 h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 brightness-75"
              alt="Sleek laptop development code"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-900 h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 brightness-75"
              alt="Modern digital workstation workspace"
            />
          </div>
        </div>
      </div>

      {/* SECTION 5: Web Platform Speed Auditor Widget */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-2xl border border-slate-900 bg-slate-900/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-red-500" />
              <span>Speed &amp; SEO Auditor</span>
            </h3>
            <p className="text-xs text-slate-400">
              Instantly check compliance ratings, SEO performance scores, and layout speeds of your target modern technology architectures.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <form onSubmit={handleQueryFlora} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter technology or framework (e.g. Next.js, Shopify, Laravel)..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg outline-none border border-slate-800 bg-slate-950 text-slate-200 focus:border-red-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2 bg-red-650 hover:bg-red-600 text-white font-bold rounded-lg text-xs cursor-pointer active:scale-95 transition-all text-center shrink-0"
              >
                Analyze Tech Stack
              </button>
            </form>

            <div className="space-y-3">
              {searching ? (
                <div className="text-center py-4 space-y-2">
                  <div className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs text-slate-500 font-mono">Running Lighthouse diagnostics for &quot;{searchQuery}&quot;...</p>
                </div>
              ) : searchResults ? (
                searchResults.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-900 bg-slate-950/80 text-xs flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-red-300 flex items-center gap-1">
                        {item.zone}
                        {item.verified && <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />}
                      </span>
                      <span className="text-[10px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded font-bold">
                        {item.matchRate}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">Environment Setup:</span> {item.soil}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-300">Framework Recommendations:</span> {item.flora}
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 border border-dashed border-slate-900 rounded-xl text-slate-500">
                  <p className="text-[10px] font-mono">Perform diagnostics to check layout speed and SEO ratings</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: Project Intake Valuation Capture Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6" id="valuation-gate">
        <div className="p-8 rounded-3xl border border-slate-900 bg-slate-900/20 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="font-extrabold text-2xl text-white">
              {t.contactTitle}
            </h3>
            <p className="text-xs text-slate-500 max-w-lg mx-auto">
              Ready to elevate your digital footprint? Log your specifications and our architects will reach out with dynamic blueprints in less than 2 hours.
            </p>
          </div>

          {formSuccess ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-8 rounded-2xl text-center space-y-3 bg-red-950/20 border border-red-900/60"
            >
              <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center mx-auto shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-red-500">Architecture Scheduled Successfully</h4>
              <p className="text-xs text-slate-300">
                Hi! Our chief architect has registered your request. Keep your inbox ready for technical consultation plans!
              </p>
              <button
                onClick={() => setFormSuccess(false)}
                className="text-xs font-mono text-red-500 underline cursor-pointer"
              >
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">{t.contactName} *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Mitchell Ortiz"
                    className="w-full px-3.5 py-2 text-xs rounded-lg outline-none border border-slate-800 bg-slate-950 text-slate-200 focus:border-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">{t.contactEmail} *</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="e.g. client@biz.com"
                    className="w-full px-3.5 py-2 text-xs rounded-lg outline-none border border-slate-800 bg-slate-950 text-slate-200 focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">{t.contactCompany}</label>
                  <input
                    type="text"
                    value={contactCompany}
                    onChange={(e) => setContactCompany(e.target.value)}
                    placeholder="e.g. Acme Corp, Tech SEO target"
                    className="w-full px-3.5 py-2 text-xs rounded-lg outline-none border border-slate-800 bg-slate-950 text-slate-200 focus:border-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-400">{t.contactService}</label>
                  <select
                    value={contactService}
                    onChange={(e) => setContactService(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-lg outline-none border border-slate-800 bg-slate-950 text-slate-300 focus:border-red-500"
                  >
                    <option value="Bespoke React Application Mapping">Bespoke React Application ($199)</option>
                    <option value="Custom E-Commerce Store Optimization">Shopify Store Optimization ($499)</option>
                    <option value="High Security Serverless API Setup">MFA Serverless Architecture ($129)</option>
                    <option value="Custom Custom Consultation Gig">Custom Consultation Gig</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">{t.contactMessage} *</label>
                <textarea
                  required
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tell our architects about your application specifications, target features, and timeline boundaries..."
                  className="w-full px-3.5 py-2 text-xs rounded-lg outline-none border resize-none border-slate-800 bg-slate-950 text-slate-200 focus:border-red-500"
                />
              </div>

              {/* Secure valuation checkpoint alert bar */}
              <div className="p-4 rounded-xl bg-red-950/10 border border-red-900/20 text-[11px] text-red-400 leading-relaxed">
                {t.fiverrRecommend} Your digital proposal is encrypted and routed directly to our secure back-office admin console for real-time orchestration.
              </div>

              <button
                type="submit"
                disabled={formLoading}
                className="w-full py-3 bg-red-650 hover:bg-red-500 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-red-950/20 transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{formLoading ? 'Submitting request...' : t.contactSubmit}</span>
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
