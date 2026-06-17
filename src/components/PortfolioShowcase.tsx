import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Instagram, 
  Send, 
  Sparkles, 
  QrCode, 
  Eye, 
  ArrowUpRight, 
  CheckCircle2, 
  Laptop, 
  Layers, 
  Smartphone, 
  HelpCircle, 
  FileText, 
  TrendingUp, 
  RotateCw,
  Workflow,
  Sparkle
} from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioShowcaseProps {
  portfolios: PortfolioItem[];
  language: 'en' | 'es' | 'fr';
  theme: string;
}

export default function PortfolioShowcase({ portfolios, language, theme }: PortfolioShowcaseProps) {
  // Always render in English as requested for the Portfolio tab
  const [selectedMockup, setSelectedMockup] = useState<string | null>(null);
  const [showMfaSuccess, setShowMfaSuccess] = useState(false);
  const [spinningText, setSpinningText] = useState("• SMAHWEB APPLICATIONS • CORE SECURITY GATEWAY • QUALITY COMPLIANCE ");

  // Custom countdown timer simulation
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 3, seconds: 49, ms: 0 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.ms > 0) {
          return { ...prev, ms: prev.ms - 1 };
        } else if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1, ms: 9 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59, ms: 9 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59, ms: 9 };
        }
        return { hours: 3, minutes: 3, seconds: 49, ms: 0 }; // Loop/Reset
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="font-sans text-slate-100 bg-[#160202] py-12 px-4 sm:px-6 lg:px-8 space-y-16 selection:bg-red-600 selection:text-white" id="burgundy-portfolio-wrapper">
      
      {/* SECTION 1: MASTER HERO CARD (Exact Image Translation) */}
      <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-r from-[#290707] to-[#1a0404] border border-red-950/60 shadow-2xl relative p-8 md:p-12" id="portfolio-hero-banner">
        
        {/* Absolute faint background text */}
        <div className="absolute top-2 left-6 right-6 opacity-[0.03] select-none pointer-events-none text-center font-black text-[9vw] uppercase tracking-widest text-red-500 font-sans" id="bg-outline-text">
          Portfolio
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Column values: UX UI WEB */}
          <div className="col-span-12 md:col-span-4 space-y-6 text-center md:text-left select-all">
            <div className="space-y-1">
              <span className="block text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-none">
                UX
              </span>
              <span className="block text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-none">
                UI
              </span>
              <span className="block text-4xl md:text-5xl font-black tracking-tight text-red-600 uppercase leading-none">
                WEB
              </span>
            </div>
            
            <hr className="border-red-950 w-full" />

            <div className="space-y-1 font-mono text-[11px] text-red-400">
              <div className="flex items-center justify-center md:justify-start gap-1.5 hover:text-red-300 cursor-pointer">
                <Instagram className="w-3.5 h-3.5" />
                <span>inst: @akkira.ux.ui</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-1.5 hover:text-red-300 cursor-pointer">
                <Send className="w-3.5 h-3.5" />
                <span>tg: @akkiraclub</span>
              </div>
            </div>
          </div>

          {/* Center Column: Portrait Image of Marina */}
          <div className="col-span-12 md:col-span-4 flex justify-center">
            <div className="relative group w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-red-950 shadow-2xl shadow-red-950/50">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-[0.95] contrast-[1.1] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                alt="Marina - Chief UX Designer"
              />
              <div className="absolute inset-0 bg-red-900/10 mix-blend-color" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#160202] via-transparent to-transparent opacity-60" />
            </div>
          </div>

          {/* Right Column values: DESIGNER */}
          <div className="col-span-12 md:col-span-4 text-center md:text-left space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-red-500 font-extrabold uppercase bg-red-950/40 px-2.5 py-1 rounded border border-red-900/45 inline-block">
              AKKIRA &bull; MARINA
            </span>
            <h2 className="text-4.5xl md:text-6xl font-black tracking-tighter text-white uppercase leading-none select-all font-sans">
              DESI<br />GNER
            </h2>
          </div>

        </div>
      </div>

      {/* SECTION 2: ABOUT ME & STAGES OF WORK (Who Am I / Этапы работы) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8" id="about-stages-section">
        
        {/* Left Side: WHO AM I? (кто я?) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#250606] to-[#1c0404] rounded-3xl p-6 sm:p-8 border border-red-950/60 flex flex-col justify-between space-y-6 shadow-xl" id="about-me-card">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 border-b border-red-950 pb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-red-800">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover brightness-95 sepia contrast-110"
                  alt="Cartoon portrait element"
                />
              </div>
              <div>
                <h3 className="font-sans font-black text-lg text-white">Who Am I?</h3>
                <span className="text-[10px] text-slate-400 font-mono">Creative Strategist</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Originally, my creative trajectory was deeply rooted in traditional graphic design and spatial architecture. Thanks to this background, I possess comprehensive expertise to formulate premium:
            </p>

            <ul className="space-y-2 font-sans text-xs text-slate-200">
              <li className="flex items-start gap-2">
                <Sparkle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>Personal business cards, custom portfolios, booklets &amp; digital mockups.</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>Presentation decks, billboards, posters &amp; exhibition spaces templates.</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>Logo identities, cohesive branding guidelines &amp; typography matrices.</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>Premium print layouts, bespoke box covers, and publishing material assets.</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-red-950 text-xs text-slate-400 italic font-sans leading-normal">
            &ldquo;Currently, I am actively expanding high-end web design interfaces, smart responsive UI layouts, and building an author-based personal developer brand online.&rdquo;
          </div>
        </div>

        {/* Right Side: STAGES OF WORK (этапы работы) */}
        <div className="lg:col-span-7 bg-gradient-to-b from-[#1a0404] to-[#250606] rounded-3xl p-6 sm:p-8 border border-red-950/60 space-y-6 shadow-xl" id="stages-work-card">
          <div className="flex items-center justify-between border-b border-red-950 pb-3">
            <div className="flex items-center gap-2">
              <Workflow className="w-5 h-5 text-red-500" />
              <h3 className="font-sans font-black text-base text-white tracking-tight uppercase">
                Workflow Phases
              </h3>
            </div>
            <span className="text-[10px] text-red-400 font-mono font-bold bg-red-950/40 px-2 py-0.5 rounded border border-red-900/30">
              6 Iterative Milestones
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="stages-steps-grid">
            
            {/* Step 1 */}
            <div className="p-4 rounded-2xl bg-[#1d0303] border border-red-950 hover:border-red-900/60 transition-colors space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-red-500 font-bold">STAGE 01</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-red-900" />
              </div>
              <h4 className="font-bold text-xs text-white">Introduction &amp; Discovery</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Initial text consult, understanding core system requirements, and defining layout objectives.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-2xl bg-[#1d0303] border border-red-950 hover:border-red-900/60 transition-colors space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-red-500 font-bold">STAGE 02</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-red-900" />
              </div>
              <h4 className="font-bold text-xs text-white">Strategic Briefing</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Detailed design questionnaire check, references assembly, and architecture target specifications.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-2xl bg-[#1d0303] border border-red-950 hover:border-red-900/60 transition-colors space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-red-500 font-bold">STAGE 03</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-red-900" />
              </div>
              <h4 className="font-bold text-xs text-white">Commercial Proposal</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Drafting final estimation sheets, selecting retainer packages, and mapping milestones.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-4 rounded-2xl bg-[#1d0303] border border-red-950 hover:border-red-900/60 transition-colors space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-red-500 font-bold">STAGE 04</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-red-900" />
              </div>
              <h4 className="font-bold text-xs text-white">Terms Alignment</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Signing formal digital contracts, setting secure escrow pathways, and defining deliverable checks.
              </p>
            </div>

            {/* Step 5 */}
            <div className="p-4 rounded-2xl bg-[#1d0303] border border-red-950 hover:border-red-900/60 transition-colors space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-red-500 font-bold">STAGE 05</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-red-900" />
              </div>
              <h4 className="font-bold text-xs text-white">Visual Engineering</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Creating high-fidelity wireframes, mapping reactive UI code modules, and arranging plant index systems.
              </p>
            </div>

            {/* Step 6 */}
            <div className="p-4 rounded-2xl bg-[#1d0303] border border-red-950 hover:border-red-900/60 transition-colors space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-red-500 font-bold">STAGE 06</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-red-900" />
              </div>
              <h4 className="font-bold text-xs text-white">Completed Handoff</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                Full final presentation verification walk-through, transfer of asset packages, and live code deployment.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* SECTION 3: WEBSITE REBRANDING (ребрендинг сайта) */}
      <div className="max-w-7xl mx-auto space-y-6" id="website-rebranding-section">
        
        <div className="text-center md:text-left space-y-1">
          <span className="text-[10px] font-mono text-red-500 font-extrabold uppercase tracking-widest block">
            FEATURED CASE STUDIES
          </span>
          <h3 className="font-sans font-black text-2xl text-white tracking-tight uppercase">
            Website Rebranding Exhibits
          </h3>
          <hr className="w-16 border-t-2 border-red-650 inline-block" />
        </div>

        {/* 4 Mockup Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="rebrand-mockups-grid">
          
          {/* Rebrand 1: E-Commerce Landscape */}
          <div className="group rounded-2xl overflow-hidden border border-red-950/80 bg-gradient-to-b from-[#2a0606] to-[#120202] hover:border-red-500/40 hover:scale-[1.01] transition-all flex flex-col justify-between">
            <div className="relative overflow-hidden h-40 bg-[#0e0202] border-b border-red-950 flex items-center justify-center p-3">
              <img
                src="https://images.unsplash.com/photo-1558904541-efa8c3a30fc9?auto=format&fit=crop&w=500&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 rounded-lg"
                alt="Verdant floral e-commerce"
              />
              {/* Overlaid UI elements */}
              <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-600 rounded text-[8px] font-bold text-white uppercase font-mono">
                Storefront V2
              </div>
              <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-slate-950/90 rounded text-[8px] font-mono font-bold text-emerald-400">
                ACTIVE
              </div>
            </div>
            
            <div className="p-4 space-y-2">
              <h4 className="font-extrabold text-xs text-white leading-tight">
                Verdant Bloom Lands Store
              </h4>
              <p className="text-[10px] text-slate-400 font-sans leading-normal">
                Redesigned checkouts, dynamic plant inventory filters, and clean product cards yielding 35% conversion spikes.
              </p>
            </div>
            
            <div className="p-3 border-t border-red-950/60 bg-red-950/10 flex justify-between items-center text-[9px] font-mono">
              <span className="text-slate-400">Scope: UX / Frontend</span>
              <span className="text-red-400 font-bold">14 Days Delivery</span>
            </div>
          </div>

          {/* Rebrand 2: Movie/Series Portfolio Site */}
          <div className="group rounded-2xl overflow-hidden border border-red-950/80 bg-gradient-to-b from-[#2a0606] to-[#120202] hover:border-red-500/40 hover:scale-[1.01] transition-all flex flex-col justify-between">
            <div className="relative overflow-hidden h-40 bg-[#0e0202] border-b border-red-950 flex items-center justify-center p-3">
              <img
                src="https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=500&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 rounded-lg"
                alt="The Last of Us Media Hub"
              />
              <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-600 rounded text-[8px] font-bold text-white uppercase font-mono">
                Cinematic UI
              </div>
              <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-slate-950/90 rounded text-[8px] font-mono font-bold text-red-500">
                RED DESIGN
              </div>
            </div>
            
            <div className="p-4 space-y-2">
              <h4 className="font-extrabold text-xs text-white leading-tight">
                Media Hub Cinematic Agency
              </h4>
              <p className="text-[10px] text-slate-400 font-sans leading-normal">
                Scribble titles, immersive ambient media rows, dark crimson headers, and frame animations with optimal response.
              </p>
            </div>
            
            <div className="p-3 border-t border-red-950/60 bg-red-950/10 flex justify-between items-center text-[9px] font-mono">
              <span className="text-slate-400">Scope: Full UI Branding</span>
              <span className="text-red-400 font-bold">8 Days Delivery</span>
            </div>
          </div>

          {/* Rebrand 3: Design Agency Portfolio representation */}
          <div className="group rounded-2xl overflow-hidden border border-red-950/80 bg-gradient-to-b from-[#2a0606] to-[#120202] hover:border-red-500/40 hover:scale-[1.01] transition-all flex flex-col justify-between">
            <div className="relative overflow-hidden h-40 bg-[#0e0202] border-b border-red-950 flex items-center justify-center p-3">
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 rounded-lg"
                alt="Modern agency"
              />
              <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-600 rounded text-[8px] font-bold text-white uppercase font-mono">
                Portals Pro
              </div>
              <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-slate-950/90 rounded text-[8px] font-mono font-bold text-emerald-400">
                Escrow Met
              </div>
            </div>
            
            <div className="p-4 space-y-2">
              <h4 className="font-extrabold text-xs text-white leading-tight">
                Aether Architects Portfolio
              </h4>
              <p className="text-[10px] text-slate-400 font-sans leading-normal">
                Minimalist grid previewer showcasing physical stonework, premium stone patios, custom fountains, and layout calculations.
              </p>
            </div>
            
            <div className="p-3 border-t border-red-950/60 bg-red-950/10 flex justify-between items-center text-[9px] font-mono">
              <span className="text-slate-400">Scope: React Setup</span>
              <span className="text-red-400 font-bold">11 Days Delivery</span>
            </div>
          </div>

          {/* Rebrand 4: Drip irrigation config panel */}
          <div className="group rounded-2xl overflow-hidden border border-red-950/80 bg-gradient-to-b from-[#2a0606] to-[#120202] hover:border-red-500/40 hover:scale-[1.01] transition-all flex flex-col justify-between">
            <div className="relative overflow-hidden h-40 bg-[#0e0202] border-b border-red-950 flex items-center justify-center p-3">
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500 rounded-lg"
                alt="Irrigation tools"
              />
              <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-600 rounded text-[8px] font-bold text-white uppercase font-mono">
                Analytics UI
              </div>
              <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-slate-950/90 rounded text-[8px] font-mono font-bold text-red-500">
                100% SECURE
              </div>
            </div>
            
            <div className="p-4 space-y-2">
              <h4 className="font-extrabold text-xs text-white leading-tight">
                Hydro-Sync Irrigation Dashboard
              </h4>
              <p className="text-[10px] text-slate-400 font-sans leading-normal">
                Real-time moisture monitors, automated watering status valves, and regional maps synchronized sequentially.
              </p>
            </div>
            
            <div className="p-3 border-t border-red-950/60 bg-red-950/10 flex justify-between items-center text-[9px] font-mono">
              <span className="text-slate-400">Scope: API Integration</span>
              <span className="text-red-400 font-bold">5 Days Delivery</span>
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 4: OTHER SELECTED EXHIBITS (другие работы) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8" id="other-works-section">
        
        {/* Left Card: Countdown timer template & Live UI demo component */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#1a0404] to-[#250606] rounded-3xl p-6 sm:p-8 border border-red-950/60 space-y-6 shadow-xl" id="countdown-temp-block">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-red-500 font-bold block uppercase tracking-widest">
              Live Mockup Preview &bull; Widget 3A
            </span>
            <h4 className="font-sans font-black text-base text-white tracking-tight uppercase">
              Micro-Asset Widgets
            </h4>
            <p className="text-[11px] text-slate-400">
              Interactive structural component representing a countdown timer mockup for high-converting sales events:
            </p>
          </div>

          {/* Interactive Countdown Clock exactly as styled in image */}
          <div className="p-6 bg-[#0c0101] rounded-2xl border border-red-950/80 text-center space-y-4">
            <div className="grid grid-cols-4 gap-2 font-mono text-white select-all">
              <div className="bg-[#1c0303] border border-red-950 p-2.5 rounded-xl space-y-1">
                <span className="block text-2xl font-black text-red-500">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="block text-[8px] text-slate-500 uppercase">Hours</span>
              </div>
              <div className="bg-[#1c0303] border border-red-950 p-2.5 rounded-xl space-y-1">
                <span className="block text-2xl font-black text-red-500">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="block text-[8px] text-slate-500 uppercase">Min</span>
              </div>
              <div className="bg-[#1c0303] border border-red-950 p-2.5 rounded-xl space-y-1">
                <span className="block text-2xl font-black text-red-500">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="block text-[8px] text-slate-500 uppercase font-bold text-red-650 animate-pulse">Sec</span>
              </div>
              <div className="bg-[#1c0303] border border-red-950 p-2.5 rounded-xl space-y-1">
                <span className="block text-2xl font-black text-red-400">
                  {timeLeft.ms.toString().padStart(2, '0')}
                </span>
                <span className="block text-[8px] text-slate-500 uppercase">Ms</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono px-1">
              <span>Status: Synchronized</span>
              <span className="text-emerald-400 animate-pulse font-bold">● LIVE DEMO</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-sans italic text-center">
            Tip: Timer loops automatically for continuous previewing.
          </p>
        </div>

        {/* Right Card: Text listings & spinning circular medallion stamp */}
        <div className="lg:col-span-7 bg-[#230505] rounded-3xl p-6 sm:p-8 border border-red-950/60 shadow-xl flex flex-col justify-between relative overflow-hidden" id="listings-medallion-block">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-red-950 pb-3">
              <Layers className="w-5 h-5 text-red-500" />
              <h3 className="font-sans font-black text-base text-white tracking-tight uppercase">
                Other Design Exhibits
              </h3>
            </div>

            <div className="space-y-4" id="listings-exhibits-list">
              
              {/* Exhibit 1 */}
              <div className="p-4 rounded-xl bg-[#140101]/60 border border-red-950 hover:border-red-900/50 transition-all flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">AETHER PORTFOLIO DECK &bull; PDF</span>
                  <h5 className="font-bold text-xs text-white">Interactive Presentations &amp; Proposal Briefs</h5>
                  <p className="text-[10px] text-slate-400">Custom business plans, structured investor decks and spatial outlines.</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[11px] font-mono font-extrabold text-red-500 bg-red-950/50 px-2.5 py-1 rounded border border-red-900/40">
                    2 to 7 Days
                  </span>
                </div>
              </div>

              {/* Exhibit 2 */}
              <div className="p-4 rounded-xl bg-[#140101]/60 border border-red-950 hover:border-red-900/50 transition-all flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">REPRESENTATIVE METRICS &bull; SVG</span>
                  <h5 className="font-bold text-xs text-white">Infographics &amp; Soil Chemistry Vectors</h5>
                  <p className="text-[10px] text-slate-400">Beautifully styled data diagrams, heatmaps and flowchart layouts.</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[11px] font-mono font-extrabold text-red-500 bg-red-950/50 px-2.5 py-1 rounded border border-red-900/40">
                    1 to 3 Days
                  </span>
                </div>
              </div>

              {/* Exhibit 3 */}
              <div className="p-4 rounded-xl bg-[#140101]/60 border border-red-950 hover:border-red-900/50 transition-all flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">SOCIAL MEDIA ASSETS &bull; JPG</span>
                  <h5 className="font-bold text-xs text-white">Insta-grids, Chock Banners &amp; Ad Templates</h5>
                  <p className="text-[10px] text-slate-400">Eye-catching social layouts perfectly aligned with modern aesthetics.</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[11px] font-mono font-extrabold text-red-500 bg-red-950/50 px-2.5 py-1 rounded border border-red-900/40">
                    1 to 3 Days
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Absolute Spinning Medallion Stamp representing "EC PQ" or "DESIGN STUDIO" */}
          <div className="absolute right-6 bottom-6 hidden md:block select-none" id="spinning-stamp-wrap">
            <div className="relative w-28 h-28 flex items-center justify-center">
              
              {/* Spinning text outer SVG ring */}
              <div className="absolute inset-0 animate-spin" style={{ animationDuration: '16s' }}>
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path
                    id="stampPath"
                    d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    fill="none"
                  />
                  <text className="font-mono text-[5.5px] fill-red-500/70 font-bold uppercase tracking-widest">
                    <textPath href="#stampPath" startOffset="0%">
                      • SMAHWEB APPLICATIONS • CORE SECURITY GATEWAY • QUALITY COMPLIANCE
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Center Initials Seal Core */}
              <div className="w-14 h-14 rounded-full bg-[#160202] border-2 border-red-500 flex flex-col items-center justify-center shadow-lg shadow-red-950/50">
                <span className="text-xs font-black tracking-tighter text-white font-mono leading-none">EC</span>
                <span className="text-xs font-black tracking-tighter text-red-500 font-mono leading-none">PQ</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* SECTION 5: COOPERATION CARD (Сотрудничество - Collaboration panel) */}
      <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-[#290707] to-[#1e0404] border border-red-950/60 p-6 sm:p-10 shadow-2xl relative overflow-hidden" id="portfolio-cooperation-card">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Block: Narrative title & invitation */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-red-500 font-extrabold uppercase tracking-widest block">
                BUSINESS PROPOSAL
              </span>
              <h3 className="font-sans font-black text-3xl md:text-4xl text-white tracking-tight leading-none uppercase">
                Cooperative Engagement
              </h3>
              <hr className="w-16 border-t-2 border-red-650" />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans max-w-2xl font-semibold">
              Looking for a bespoke digital setup built from absolute scratch, or a high-value rebranding of your existing business portal? Write to our coordinate office channels. I will orchestrate a responsive software prototype tailored uniquely for your target audience and launch within your milestones!
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById('valuation-gate');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wide cursor-pointer transition-all active:scale-95 shadow-md shadow-red-950/40"
              >
                Inquire Project Setup
              </button>
              <a
                href="mailto:smahweb.it@gmail.com"
                className="px-6 py-3 rounded-lg border border-red-950 bg-[#0e0202] hover:bg-[#1f0404] text-slate-300 font-bold text-xs uppercase cursor-pointer tracking-wide transition-all text-center"
              >
                Direct Office Email
              </a>
            </div>
          </div>

          {/* Right Block: QR Codes, coordinates & Portrait circle exactly as in the image template */}
          <div className="col-span-12 lg:col-span-4 flex flex-col sm:flex-row items-center justify-end gap-6 border-t lg:border-t-0 lg:border-l border-red-950/80 pt-6 lg:pt-0 lg:pl-8">
            
            {/* Visual Vector Checkbox QR code mimics */}
            <div className="flex gap-4 shrink-0" id="mimic-qr-set">
              <div className="p-3 bg-white rounded-xl border border-red-900/40 flex flex-col items-center justify-center space-y-1.5 shadow-md hover:scale-105 transition-transform duration-300">
                <QrCode className="w-14 h-14 text-slate-950" />
                <span className="text-[8px] font-mono font-bold text-slate-900">Instagram QR</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-red-900/40 flex flex-col items-center justify-center space-y-1.5 shadow-md hover:scale-105 transition-transform duration-300">
                <QrCode className="w-14 h-14 text-slate-950" />
                <span className="text-[8px] font-mono font-bold text-slate-900">Telegram QR</span>
              </div>
            </div>

            {/* Red haired close portrait */}
            <div className="flex flex-col items-center text-center shrink-0 space-y-2">
              <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-red-500 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-95 filter contrast-125"
                  alt="Akkira Marina"
                />
                <div className="absolute inset-0 bg-red-900/15 mix-blend-color" />
              </div>
              <div className="font-mono text-[9px]">
                <p className="font-bold text-white uppercase tracking-wider">MARINA</p>
                <p className="text-red-400 font-bold shrink-0">@akkiraclub</p>
              </div>
            </div>

          </div>

        </div>

        {/* Card bottom branding coordinates bar */}
        <hr className="border-red-950/60 my-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-slate-500 gap-2">
          <div className="flex items-center gap-3">
            <span>inst: akkira.ux.ui</span>
            <span>|</span>
            <span>tg channel: akkiraclub</span>
          </div>
          <span className="uppercase text-red-500/80 font-bold tracking-widest text-[#da2c2c]">
            MARINA &bull; PORTFOLIO DEESIGNER
          </span>
        </div>

      </div>

    </div>
  );
}
