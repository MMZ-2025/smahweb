import { motion } from 'motion/react';
import { Globe, Sun, Moon, ShoppingBag, FolderKanban, TreePine, Eye, Calendar, Terminal, Flower } from 'lucide-react';
import { translations } from '../translations';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: 'en' | 'es' | 'fr';
  setLanguage: (lang: 'en' | 'es' | 'fr') => void;
  theme: string;
  setTheme: (theme: string) => void;
  cartCount: number;
  setCartOpen: (open: boolean) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  theme,
  setTheme,
  cartCount,
  setCartOpen
}: HeaderProps) {
  const t = translations[language];

  const toggleTheme = () => {
    // Hold user permanently in our spectacular custom Red-Black-White theme
    setTheme('red-black-white');
  };

  const menuItems = [
    { id: 'home', label: t.navHome, icon: TreePine },
    { id: 'services', label: t.navServices, icon: ShoppingBag },
    { id: 'portfolio', label: t.navPortfolio, icon: FolderKanban },
    { id: 'blogs', label: t.navBlogs, icon: Eye },
    { id: 'booking', label: t.navBooking, icon: Calendar },
    { id: 'admin', label: t.navAdmin, icon: Terminal }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b transition-colors duration-300 font-sans backdrop-blur-md bg-black/95 border-red-650 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Logo & Headline */}
        <div className="flex items-center gap-3 select-none">
          <svg className="w-11 h-11 shrink-0 filter drop-shadow-[0_2px_8px_rgba(220,38,38,0.45)]" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 60 15 L 90 25 L 90 65 C 90 85, 60 105, 60 105 C 60 105, 30 85, 30 65 L 30 25 Z" stroke="#DC2626" strokeWidth="2.5" fill="black" fillOpacity="0.8" />
            <path d="M 52 42 C 32 30, 24 52, 18 78 C 28 72, 34 62, 38 56 C 28 66, 25 81, 23 86 C 35 76, 40 69, 44 61 C 37 76, 34 91, 32 96 C 44 86, 50 79, 54 66 L 49 51 Z" fill="#DC2626" />
            <path d="M 68 42 C 88 30, 96 52, 102 78 C 92 72, 86 62, 82 56 C 92 66, 95 81, 97 86 C 85 76, 80 69, 76 61 C 83 76, 86 91, 88 96 C 76 86, 70 79, 66 66 L 71 51 Z" fill="#DC2626" />
            <path d="M 54 48 L 60 38 L 66 48 L 60 54 Z" fill="white" />
            <path d="M 58 48 C 55 48, 52 44, 49 48 C 45 52, 47 56, 49 58 Z" fill="#FFF" opacity="0.9" />
          </svg>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black tracking-widest text-white uppercase font-sans">
                SMAH<span className="text-red-650">WEB</span>
              </span>
            </div>
            <span className="block text-[9px] font-mono tracking-wider text-neutral-400 uppercase font-bold">
              {t.subtitle}
            </span>
          </div>
        </div>

        {/* Dynamic Navigation Row */}
        <nav className="flex flex-wrap items-center gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                id={`nav-${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide flex items-center gap-1.5 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-red-650 text-white border border-red-500 shadow-md shadow-red-950'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-red-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Setting Toolbar (Language, Cart, Theme button) */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          {/* Static English indicator badge */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 bg-neutral-950 border border-neutral-900 rounded-lg text-[10px] font-mono text-neutral-400">
            <Globe className="w-3 h-3 text-red-500 animate-spin" style={{ animationDuration: '6s' }} />
            <span>ENGLISH ONLY</span>
          </div>

          <button
            onClick={() => setCartOpen(true)}
            id="header-cart-trigger"
            className="p-2 rounded-lg border border-red-650 bg-black text-white hover:bg-neutral-900 cursor-pointer relative"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-red-500" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold bg-white text-black uppercase">
                {cartCount}
              </span>
            )}
          </button>

          {/* Consultation button */}
          <button
            onClick={() => setActiveTab('booking')}
            id="external-booking-header-btn"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-650 hover:bg-red-600 border border-red-500 text-white shadow-md shadow-red-950 text-xs font-bold transition-all cursor-pointer select-none active:scale-95"
          >
            Inquire Now
          </button>
        </div>
      </div>
    </header>
  );
}
