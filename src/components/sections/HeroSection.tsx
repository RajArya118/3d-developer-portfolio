import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_CONFIG } from '../../config/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ResumeModal } from '../common/ResumeModal';
import { HeroWorkspace3D } from '../three/HeroWorkspace3D';

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-28"
    >
      {/* Background Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#ff6b2b]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-[360px] w-[360px] rounded-full bg-orange-600/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff6b2b]/35 bg-[#ff6b2b]/10 px-4 py-1.5 text-xs font-medium text-orange-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#ff6b2b]" />
            <span>{PROFILE_CONFIG.education} · {PROFILE_CONFIG.location}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hello, I&apos;m{' '}
            <span className="orange-glow-text">{PROFILE_CONFIG.name}.</span>
          </h1>

          <div className="mt-5 space-y-2">
            <p className="font-display text-xl font-semibold text-slate-100 sm:text-2xl">
              {PROFILE_CONFIG.roleHeadline}
            </p>
            <p className="text-base text-slate-300 sm:text-lg">
              {PROFILE_CONFIG.subHeadline}
            </p>
            <p className="inline-flex items-center gap-2 font-mono text-sm text-[#ff8f59]">
              <span className="h-2 w-2 rounded-full bg-[#ff6b2b] shadow-[0_0_10px_#ff6b2b]" />
              {PROFILE_CONFIG.aiHeadline}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('#projects')}
              className="btn-primary"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" />
            </button>

            {PROFILE_CONFIG.resumeUrl ? (
              <a
                href={PROFILE_CONFIG.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download className="h-4 w-4 text-[#ff6b2b]" />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="btn-secondary"
              >
                <Download className="h-4 w-4 text-[#ff6b2b]" />
                Download Resume
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="btn-secondary"
            >
              <Mail className="h-4 w-4 text-[#ff6b2b]" />
              Contact Me
            </button>
          </div>

          {/* Quick Verified Highlights */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Degree
              </div>
              <div className="mt-1 text-sm font-semibold text-white">BCA Graduate</div>
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Focus
              </div>
              <div className="mt-1 text-sm font-semibold text-white">Full-Stack &amp; AI</div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                University
              </div>
              <div className="mt-1 text-sm font-semibold text-white">IFTM Moradabad</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Workspace */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <HeroWorkspace3D />
        </motion.div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
