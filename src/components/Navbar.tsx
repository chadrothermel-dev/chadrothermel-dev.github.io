import { useState, useEffect } from 'react';
import { Terminal, Search, Sun, Moon, Printer, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenPalette: (initialTab?: 'search' | 'terminal') => void;
}

const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Capabilities' },
  { href: '#projects', label: 'Open Source' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ darkMode, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#060B16]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-2.5 group focus:outline-none">
          <span className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-slate-900/90 border border-sky-500/40 flex items-center justify-center font-display font-bold text-sm tracking-tight text-sky-400 shadow-inner group-hover:border-sky-400 transition-colors">
            {PROFILE.initials}
          </span>
          <div className="leading-tight">
            <span className="block font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              {PROFILE.name}
            </span>
            <span className="hidden sm:block text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Enterprise Systems Architect
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onOpenPalette('search')}
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800/70 border border-slate-300/70 dark:border-slate-700/80 hover:border-sky-500/60 transition-colors cursor-pointer"
            title="Open Command Palette (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-sky-500" />
            <span>Quick Nav</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-900/90 text-slate-500 dark:text-slate-400 border border-slate-300/60 dark:border-slate-700">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => onOpenPalette('terminal')}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-200/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            title="Open Interactive CLI Terminal"
            aria-label="Open Interactive CLI Terminal"
          >
            <Terminal className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-200/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            title="Print / Save ATS-Friendly PDF Resume"
            aria-label="Print Resume"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle color theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/70 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 dark:bg-[#0B1222]/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette('terminal');
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-mono font-medium bg-slate-900 text-emerald-400 border border-slate-700"
            >
              <Terminal className="w-3.5 h-3.5" />
              Interactive CLI
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.print();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-sky-600 text-white"
            >
              <Printer className="w-3.5 h-3.5" />
              Print PDF
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
