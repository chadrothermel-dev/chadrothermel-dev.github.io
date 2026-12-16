import { useState } from 'react';
import { Mail, Phone, Copy, Check, Printer, ArrowUp } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { PROFILE } from '../data/resumeData';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <footer id="contact" className="no-print pt-10 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 border border-slate-800 p-8 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-sky-500/20 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Ready for Your Next Architecture Challenge
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                Let&apos;s build resilient, automated infrastructure together.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                Available for remote or hybrid Principal/Staff Systems Architect, Cloud
                Infrastructure, and AI-Enabled Automation roles across regulated and enterprise
                environments.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Chad
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    {PROFILE.email}
                  </>
                )}
              </button>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="relative mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <span>© {new Date().getFullYear()} {PROFILE.name}</span>
              <span className="hidden sm:inline">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                github.com/{PROFILE.githubUsername}
              </a>
              <span className="hidden sm:inline">·</span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / PDF Resume
              </button>
            </div>

            <a
              href="#top"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
