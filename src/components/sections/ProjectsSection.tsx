import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  Github,
  Info,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { PROJECTS_DATA } from '../../config/portfolio';
import { ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { TiltCard } from '../common/TiltCard';

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const iconMap = {
    food: UtensilsCrossed,
    commerce: ShoppingBag,
    travel: Compass,
    resume: FileText,
  };
  const Icon = iconMap[project.previewTheme];

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.accentGradient} bg-[#0c0c13] p-4`}
    >
      {/* Subtle Grid Overlay */}
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Mock Browser Top Bar */}
      <div className="relative z-10 flex items-center justify-between rounded-lg border border-white/10 bg-[#08080d]/85 px-3 py-1.5 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff6b2b]" />
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          <span className="h-2 w-2 rounded-full bg-slate-600" />
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          {project.title.toLowerCase().replace(/\s+/g, '-')}.app
        </span>
      </div>

      {/* Center Stylized App Preview */}
      <div className="relative z-10 mt-4 flex items-center gap-4 rounded-xl border border-white/10 bg-[#0d0d16]/90 p-3.5 shadow-xl">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ff6b2b]/40 bg-[#ff6b2b]/15 text-[#ff6b2b]">
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-display text-sm font-bold text-white">
              {project.title}
            </span>
            <span className="rounded bg-[#ff6b2b]/20 px-1.5 py-0.5 font-mono text-[10px] text-[#ff8f59]">
              {project.techStack[0]}
            </span>
          </div>
          <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Work"
          title="Selected"
          highlight="Projects"
          description="Applications built to practice full-stack architecture, interactive interfaces, and structured problem solving."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard className="glass-card glass-card-hover flex h-full flex-col rounded-3xl p-6">
                <ProjectVisualPreview project={project} />

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-[#ff8f59]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#ff6b2b]/50 hover:bg-[#ff6b2b]/15"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : (
                      <span
                        title="Configure VITE_PROJECT_*_GITHUB in environment to link repository"
                        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-500"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repo Configurable
                      </span>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#ff6b2b]/45 bg-[#ff6b2b]/15 px-3.5 py-2 text-xs font-semibold text-orange-200 transition-colors hover:bg-[#ff6b2b] hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <span
                        title="Configure VITE_PROJECT_*_DEMO in environment to link live deployment"
                        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-slate-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Demo Configurable
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#ff8f59] transition-colors hover:bg-[#ff6b2b]/20 hover:text-white"
                    >
                      <Info className="h-3.5 w-3.5" />
                      Details
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#ff8f59]">
                    {selectedProject.subtitle}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-[#ff6b2b]/50 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ProjectVisualPreview project={selectedProject} />

              <p className="mt-6 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#ff8f59]">
                  Implemented Functionality
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b2b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-[#ff8f59]">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#ff6b2b]/30 bg-[#ff6b2b]/10 px-3 py-1 font-mono text-xs text-orange-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                )}
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
