import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Code2, ExternalLink, Star, GitFork, ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE_PROJECTS, PROFILE } from '../data/resumeData';

interface LiveRepoMeta {
  stargazers_count: number;
  forks_count: number;
}

const LANGUAGE_DOT: Record<string, string> = {
  Python: 'bg-amber-400',
  PowerShell: 'bg-sky-400',
  TypeScript: 'bg-blue-500',
  JavaScript: 'bg-yellow-400',
  'Markdown / AI': 'bg-emerald-400',
};

export function OpenSourceShowcase() {
  const [liveStats, setLiveStats] = useState<Record<string, LiveRepoMeta>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=50`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((repos: Array<{ full_name: string; stargazers_count: number; forks_count: number }>) => {
        if (!Array.isArray(repos)) return;
        const map: Record<string, LiveRepoMeta> = {};
        for (const r of repos) {
          map[r.full_name.toLowerCase()] = {
            stargazers_count: r.stargazers_count ?? 0,
            forks_count: r.forks_count ?? 0,
          };
        }
        setLiveStats(map);
      })
      .catch(() => {
        // Gracefully keep static fallback if offline or rate-limited
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="projects" className="no-print py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <Code2 className="w-3.5 h-3.5" />
              Proof of Engineering
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Open-Source Tools &amp; Automation Portfolio
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Production-grade compliance auditors, cloud as-built diagram generators, Terraform
              security tooling, and AI agent workflows published on GitHub.
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-500 transition-colors shrink-0"
          >
            <span>View all repositories</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {OPEN_SOURCE_PROJECTS.map((project, idx) => {
            const stats = liveStats[project.repo.toLowerCase()];
            return (
              <motion.a
                key={project.name}
                href={`https://github.com/${project.repo}`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl p-6 bg-white/85 dark:bg-slate-900/65 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 hover:border-sky-500/60 dark:hover:border-sky-400/60 transition-all shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-mono font-semibold text-base text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {project.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-500 transition-colors shrink-0 mt-0.5" />
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        LANGUAGE_DOT[project.language] ?? 'bg-slate-400'
                      }`}
                    />
                    {project.language}
                  </span>

                  {stats && (stats.stargazers_count > 0 || stats.forks_count > 0) ? (
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        {stats.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5" />
                        {stats.forks_count}
                      </span>
                    </span>
                  ) : (
                    <span className="text-sky-600 dark:text-sky-400">Public Repo</span>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
