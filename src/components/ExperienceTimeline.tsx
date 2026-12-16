import { motion } from 'motion/react';
import { Briefcase, MapPin, Calendar, Filter, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE, DOMAIN_FILTERS, type DomainId } from '../data/resumeData';

interface ExperienceTimelineProps {
  activeDomain: DomainId;
  onSelectDomain: (domain: DomainId) => void;
}

export function ExperienceTimeline({
  activeDomain,
  onSelectDomain,
}: ExperienceTimelineProps) {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header + Recruiter Lens Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <Briefcase className="w-3.5 h-3.5" />
              Career Track Record
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Professional Experience
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Use the recruiter lens below to spotlight impact for your target role.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 mr-1">
              <Filter className="w-3.5 h-3.5" />
              Lens:
            </span>
            {DOMAIN_FILTERS.map((filter) => {
              const selected = activeDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onSelectDomain(filter.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                    selected
                      ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                      : 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Cards */}
        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-sky-500/60 before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
          {EXPERIENCE.map((job, idx) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative md:pl-12 print-break-avoid"
            >
              {/* Timeline Node Dot */}
              <div
                aria-hidden="true"
                className="no-print hidden md:flex absolute left-2 top-6 w-6 h-6 rounded-full bg-slate-50 dark:bg-[#060B16] border-2 border-sky-500 items-center justify-center shadow"
              >
                <span className="w-2 h-2 rounded-full bg-sky-500" />
              </div>

              <div className="rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {job.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/25">
                        {job.industry}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {job.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col lg:items-end gap-1.5 shrink-0">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-sky-500" />
                      {job.period}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {job.scaleBadge}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="mt-5 space-y-3.5">
                  {job.bullets.map((bullet) => {
                    const matches =
                      activeDomain === 'all' || bullet.domains.includes(activeDomain);

                    return (
                      <li
                        key={bullet.text}
                        className={`flex items-start gap-3 transition-opacity duration-300 ${
                          matches ? 'opacity-100' : 'opacity-30 print:opacity-100'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            matches && activeDomain !== 'all'
                              ? 'text-emerald-500'
                              : 'text-sky-500'
                          }`}
                        />
                        <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                          {bullet.highlight && (
                            <span className="inline-block mr-2 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 align-middle">
                              {bullet.highlight}
                            </span>
                          )}
                          <span>{bullet.text}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
