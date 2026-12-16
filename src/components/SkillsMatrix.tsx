import { motion } from 'motion/react';
import { Cloud, Cpu, ShieldCheck, Server, GraduationCap, Layers } from 'lucide-react';
import { SKILL_PILLARS, EDUCATION, type DomainId } from '../data/resumeData';

interface SkillsMatrixProps {
  activeDomain: DomainId;
  onSelectDomain: (domain: DomainId) => void;
}

const PILLAR_ICONS = {
  cloud: Cloud,
  automation: Cpu,
  security: ShieldCheck,
  virtualization: Server,
};

export function SkillsMatrix({ activeDomain, onSelectDomain }: SkillsMatrixProps) {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
            <Layers className="w-3.5 h-3.5" />
            Core Technical Skills
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Enterprise Capability Matrix
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            End-to-end depth across hybrid cloud, automation &amp; AI operations, security
            telemetry, and mission-critical data center infrastructure.
          </p>
        </div>

        {/* 4-Pillar Bento Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {SKILL_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const isHighlighted = activeDomain === 'all' || activeDomain === pillar.id;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() =>
                  onSelectDomain(activeDomain === pillar.id ? 'all' : pillar.id)
                }
                className={`rounded-2xl p-6 border transition-all cursor-pointer print-break-avoid ${
                  isHighlighted
                    ? 'bg-white/85 dark:bg-slate-900/70 border-slate-200/90 dark:border-slate-800 hover:border-sky-500/60 shadow-sm'
                    : 'bg-white/40 dark:bg-slate-900/30 border-slate-200/50 dark:border-slate-800/50 opacity-50 hover:opacity-85 print:opacity-100'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Education Strip */}
        <div className="mt-8 rounded-2xl bg-white/85 dark:bg-slate-900/65 border border-slate-200/90 dark:border-slate-800 p-6 print-break-avoid">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-4">
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800"
              >
                <div className="font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                  {edu.degree}
                </div>
                <div className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                  {edu.institution}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
