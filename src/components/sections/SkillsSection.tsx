import { motion } from 'framer-motion';
import { Bot, Code2, Database, Server, Wrench } from 'lucide-react';
import { useState } from 'react';
import { SKILLS_DATA } from '../../config/portfolio';
import { SkillCategory } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { TiltCard } from '../common/TiltCard';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'AI',
];

const CATEGORY_ICON: Record<SkillCategory, typeof Code2> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
  AI: Bot,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &"
          highlight="Technologies"
          description="Technologies I use to build modern web applications, alongside backend and Generative AI capabilities I am actively developing."
        />

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#ff6b2b] text-white shadow-[0_8px_24px_-6px_rgba(255,107,43,0.6)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-[#ff6b2b]/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Animated 3D Skill Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredSkills.map((skill, idx) => {
            const Icon = CATEGORY_ICON[skill.category];
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
              >
                <TiltCard className="glass-card glass-card-hover h-full rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff6b2b]/30 bg-[#ff6b2b]/10 text-[#ff6b2b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      {skill.focusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {skill.description}
                  </p>

                  {/* Animated 5-Segment Focus Indicator (non-percentage) */}
                  <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {skill.category}
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`h-1.5 w-3.5 rounded-full transition-colors ${
                            dot <= skill.levelIndicator
                              ? 'bg-gradient-to-r from-[#ff6b2b] to-[#ffb38a]'
                              : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
