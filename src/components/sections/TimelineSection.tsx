import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { TIMELINE_DATA } from '../../config/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeader } from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        opacity: 0,
        y: 32,
        duration: 0.65,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="education" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="Education &"
          highlight="Learning Journey"
          description="Academic foundation in computer applications paired with hands-on full-stack and Generative AI learning."
        />

        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-[#ff6b2b] via-[#ff6b2b]/40 to-transparent sm:left-7"
          />

          <div className="space-y-8">
            {TIMELINE_DATA.map((entry) => {
              const Icon = entry.type === 'education' ? GraduationCap : BookOpen;
              return (
                <div
                  key={entry.id}
                  className="timeline-card relative pl-14 sm:pl-20"
                >
                  {/* Node Marker */}
                  <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff6b2b]/50 bg-[#101018] text-[#ff6b2b] shadow-[0_0_24px_rgba(255,107,43,0.35)] sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#ff6b2b]/30 bg-[#ff6b2b]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#ff8f59]">
                        {entry.statusLabel}
                      </span>
                      {entry.location && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-[#ff6b2b]" />
                          {entry.location}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-orange-200/90">
                      {entry.institutionOrFocus}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {entry.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
