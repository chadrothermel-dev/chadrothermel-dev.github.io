import { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Mail,
  Phone,
  Copy,
  Check,
  Terminal,
  Printer,
  ArrowDownRight,
  Sparkles,
} from 'lucide-react';
import { PROFILE, EXECUTIVE_METRICS, type DomainId } from '../data/resumeData';
import { GitHubIcon } from './GitHubIcon';
import { trackEvent } from '../utils/analytics';

interface HeroProps {
  onOpenTerminal: () => void;
  onSelectDomain: (domain: DomainId) => void;
}

export function Hero({ onOpenTerminal, onSelectDomain }: HeroProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      trackEvent('copy_contact', `/contact/${field}`);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="top" className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 overflow-hidden">
      {/* Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-sky-500/15 dark:bg-sky-500/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute top-40 right-0 w-[420px] h-[320px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          {/* Availability Pill */}
          <div className="no-print inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            {PROFILE.name}
          </h1>

          <p className="mt-3 text-xl sm:text-2xl font-display font-medium bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 dark:from-sky-400 dark:via-cyan-300 dark:to-emerald-400 bg-clip-text text-transparent">
            {PROFILE.headline} · {PROFILE.subheadline}
          </p>

          {/* Contact & Location Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-sky-500" />
              {PROFILE.location}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-sky-500" />
              <a
                href={PROFILE.emailHref}
                className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.email, 'email')}
                className="no-print p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
                title="Copy email"
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-sky-500" />
              <a
                href={PROFILE.phoneHref}
                className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                {PROFILE.phone}
              </a>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.phone, 'phone')}
                className="no-print p-1 rounded hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
                title="Copy phone number"
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </span>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              <GitHubIcon className="w-4 h-4 text-sky-500" />
              <span>github.com/{PROFILE.githubUsername}</span>
            </a>
          </div>

          {/* Executive Summary */}
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300 max-w-4xl">
            {PROFILE.summary}
          </p>

          {/* Primary Action Bar */}
          <div className="no-print mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Explore Interactive Architecture
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-sm bg-slate-900 dark:bg-slate-900/90 hover:bg-slate-800 text-emerald-400 border border-slate-700/80 hover:border-emerald-500/50 transition-all cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>Launch Engineer CLI</span>
            </button>

            <button
              type="button"
              onClick={() => {
                trackEvent('print_resume', '/print');
                window.print();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm bg-white dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF Resume</span>
            </button>
          </div>
        </motion.div>

        {/* Executive Impact Metrics Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
          className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {EXECUTIVE_METRICS.map((metric) => (
            <button
              key={metric.label}
              type="button"
              onClick={() => {
                onSelectDomain(metric.domain);
                const el = document.getElementById('experience');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group text-left p-4 rounded-2xl bg-white/80 dark:bg-slate-900/65 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 hover:border-sky-500/60 dark:hover:border-sky-400/60 transition-all shadow-sm hover:shadow-md cursor-pointer print-break-avoid"
              title="Click to filter matching experience"
            >
              <div className="font-mono text-lg xl:text-xl font-bold whitespace-nowrap tracking-tight text-slate-900 dark:text-sky-400 group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                {metric.label}
              </div>
              <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                {metric.sublabel}
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
