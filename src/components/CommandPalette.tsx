import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Terminal,
  X,
  ArrowRight,
  Copy,
  Printer,
  Sun,
  Moon,
  Check,
} from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import {
  PROFILE,
  EXECUTIVE_METRICS,
  SKILL_PILLARS,
  EXPERIENCE,
  OPEN_SOURCE_PROJECTS,
  type DomainId,
} from '../data/resumeData';

interface CommandPaletteProps {
  isOpen: boolean;
  initialTab: 'search' | 'terminal';
  darkMode: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectDomain: (domain: DomainId) => void;
}

interface TerminalEntry {
  command?: string;
  output: string[];
}

const QUICK_COMMANDS = ['whoami', 'metrics', 'stack', 'experience', 'projects', 'contact', 'help'];

export function CommandPalette({
  isOpen,
  initialTab,
  darkMode,
  onClose,
  onToggleTheme,
  onSelectDomain,
}: CommandPaletteProps) {
  const [tab, setTab] = useState<'search' | 'terminal'>(initialTab);
  const [query, setQuery] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      output: [
        'Chad Rothermel — Interactive Architect CLI v2.0',
        'Type "help" or click a quick command below to inspect credentials, metrics, or projects.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 60);
  }, [isOpen, tab]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }

    let output: string[] = [];

    if (cmd === 'help') {
      output = [
        'Available commands:',
        '  whoami      - Executive bio & availability',
        '  metrics     - Verified production & financial impact',
        '  stack       - Core cloud, IaC, AI & security technologies',
        '  experience  - Career timeline summary',
        '  projects    - Public GitHub repositories',
        '  contact     - Direct email, phone & GitHub',
        '  clear       - Clear terminal buffer',
      ];
    } else if (cmd === 'whoami') {
      output = [
        `${PROFILE.name} — ${PROFILE.headline}`,
        `${PROFILE.subheadline}`,
        `Location : ${PROFILE.location}`,
        `Status   : ${PROFILE.availability}`,
      ];
    } else if (cmd === 'metrics') {
      output = EXECUTIVE_METRICS.map(
        (m) => `  [${m.value.padEnd(11)}] ${m.label} — ${m.sublabel}`
      );
    } else if (cmd === 'stack') {
      output = SKILL_PILLARS.map(
        (p) => `  > ${p.title}: ${p.skills.slice(0, 6).join(', ')}...`
      );
    } else if (cmd === 'experience') {
      output = EXPERIENCE.map(
        (e) => `  • ${e.period} | ${e.role} @ ${e.company} (${e.scaleBadge})`
      );
    } else if (cmd === 'projects') {
      output = OPEN_SOURCE_PROJECTS.map(
        (p) => `  • ${p.name} [${p.language}] — https://github.com/${p.repo}`
      );
    } else if (cmd === 'contact') {
      output = [
        `  Email  : ${PROFILE.email}`,
        `  Phone  : ${PROFILE.phone}`,
        `  GitHub : ${PROFILE.githubUrl}`,
      ];
    } else {
      output = [`Command not found: "${raw}". Type "help" for available commands.`];
    }

    setHistory((prev) => [...prev, { command: raw, output }]);
    setCmdInput('');
  };

  const navigateTo = (id: string, domain?: DomainId) => {
    if (domain) onSelectDomain(domain);
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const actions = [
    {
      label: 'Jump to Interactive Architecture Blueprint',
      category: 'Section',
      run: () => navigateTo('architecture'),
    },
    {
      label: 'Jump to Professional Experience',
      category: 'Section',
      run: () => navigateTo('experience', 'all'),
    },
    {
      label: 'Filter Experience: Cloud & Identity (Azure / AWS / M365)',
      category: 'Recruiter Lens',
      run: () => navigateTo('experience', 'cloud'),
    },
    {
      label: 'Filter Experience: AI & IaC Automation (Terraform / PowerShell / AI)',
      category: 'Recruiter Lens',
      run: () => navigateTo('experience', 'automation'),
    },
    {
      label: 'Filter Experience: Security, SIEM & DR (Cribl / Sentinel / Purview)',
      category: 'Recruiter Lens',
      run: () => navigateTo('experience', 'security'),
    },
    {
      label: 'Filter Experience: Virtualization & HCI (Dell Apex / vSphere / VxRail)',
      category: 'Recruiter Lens',
      run: () => navigateTo('experience', 'virtualization'),
    },
    {
      label: 'Jump to Open-Source GitHub Portfolio',
      category: 'Section',
      run: () => navigateTo('projects'),
    },
    {
      label: `Copy Email Address (${PROFILE.email})`,
      category: 'Action',
      icon: copiedToast ? Check : Copy,
      run: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopiedToast(true);
          setTimeout(() => setCopiedToast(false), 1600);
        } catch {
          // ignore
        }
      },
    },
    {
      label: 'Print / Save ATS-Friendly PDF Resume',
      category: 'Action',
      icon: Printer,
      run: () => {
        onClose();
        setTimeout(() => window.print(), 150);
      },
    },
    {
      label: darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      category: 'Theme',
      icon: darkMode ? Sun : Moon,
      run: () => {
        onToggleTheme();
      },
    },
    {
      label: 'Open GitHub Profile in New Tab',
      category: 'External',
      icon: GitHubIcon,
      run: () => {
        window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
  ];

  const filteredActions = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-slate-950/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette and interactive CLI terminal"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700/90 shadow-2xl overflow-hidden"
          >
            {/* Header Tabs */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTab('search')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    tab === 'search'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                  Command Palette
                </button>
                <button
                  type="button"
                  onClick={() => setTab('terminal')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer ${
                    tab === 'terminal'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Interactive CLI
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {tab === 'search' ? (
              <div>
                <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Type a command, domain filter, or section..."
                    className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
                  {filteredActions.map((action) => {
                    const Icon = action.icon ?? ArrowRight;
                    return (
                      <button
                        key={action.label}
                        type="button"
                        onClick={action.run}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-sky-500/10 hover:text-sky-700 dark:hover:text-sky-300 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-sky-500 shrink-0" />
                          <span>{action.label}</span>
                        </span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                          {action.category}
                        </span>
                      </button>
                    );
                  })}
                  {filteredActions.length === 0 && (
                    <div className="py-8 text-center text-sm text-slate-500">
                      No matching actions. Try switching to Interactive CLI!
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-slate-950 text-slate-200 font-mono text-xs">
                {/* Quick command chips */}
                <div className="px-4 py-2.5 border-b border-slate-800 flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-500 mr-1">Quick run:</span>
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-700/80 transition-colors cursor-pointer"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                {/* Output buffer */}
                <div className="h-[280px] overflow-y-auto p-4 space-y-3">
                  {history.map((entry, idx) => (
                    <div key={idx} className="space-y-1">
                      {entry.command && (
                        <div className="flex items-center gap-2">
                          <span className="text-emerald-400">chad@arch:~$</span>
                          <span className="text-white">{entry.command}</span>
                        </div>
                      )}
                      {entry.output.map((line, lineIdx) => (
                        <div key={lineIdx} className="text-slate-300 whitespace-pre-wrap leading-relaxed">
                          {line}
                        </div>
                      ))}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>

                {/* Input bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(cmdInput);
                  }}
                  className="flex items-center gap-2 px-4 py-3 border-t border-slate-800 bg-slate-900/80"
                >
                  <span className="text-emerald-400 shrink-0">chad@arch:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder="Type a command (e.g. metrics, stack, projects)..."
                    className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
