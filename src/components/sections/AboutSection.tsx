import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, Layers, MapPin, Sparkles } from 'lucide-react';
import { PROFILE_CONFIG } from '../../config/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { TiltCard } from '../common/TiltCard';

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Crafting Digital Products with"
          highlight="Code & Curiosity"
          description="Combining modern frontend craftsmanship, full-stack fundamentals, and Generative AI exploration."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Animated 3D Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <TiltCard className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ff6b2b]/45 bg-gradient-to-br from-[#ff6b2b]/25 to-[#12121b] font-display text-2xl font-bold text-white shadow-[0_0_25px_rgba(255,107,43,0.3)]">
                    C
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {PROFILE_CONFIG.name}
                    </h3>
                    <p className="text-xs font-medium text-[#ff8f59]">
                      Full-Stack &amp; GenAI Developer
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                  Open to Roles
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3.5">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6b2b]" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Education
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {PROFILE_CONFIG.education}
                    </div>
                    <div className="text-xs text-slate-400">{PROFILE_CONFIG.university}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6b2b]" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {PROFILE_CONFIG.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-3.5">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#ff6b2b]" />
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Career Focus
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {PROFILE_CONFIG.careerGoals.map((goal) => (
                        <span
                          key={goal}
                          className="rounded-md border border-[#ff6b2b]/25 bg-[#ff6b2b]/10 px-2 py-0.5 text-xs text-orange-200"
                        >
                          {goal}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE_CONFIG.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              <div className="glass-card rounded-2xl p-4">
                <Code2 className="mb-2.5 h-6 w-6 text-[#ff6b2b]" />
                <h4 className="font-display text-sm font-semibold text-white">
                  Modern Frontend
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Interactive UIs with React, TypeScript, Tailwind CSS, and Three.js.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <Layers className="mb-2.5 h-6 w-6 text-[#ff6b2b]" />
                <h4 className="font-display text-sm font-semibold text-white">
                  Backend Learning
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Building REST APIs and data models with Node.js, Express, and MongoDB.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <Cpu className="mb-2.5 h-6 w-6 text-[#ff6b2b]" />
                <h4 className="font-display text-sm font-semibold text-white">
                  Generative AI
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Exploring AI Agents, prompt engineering, and intelligent web workflows.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
