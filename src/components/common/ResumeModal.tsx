import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, GraduationCap, MapPin, Printer, X } from 'lucide-react';
import { PROFILE_CONFIG, PROJECTS_DATA, SKILLS_DATA } from '../../config/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <h3 id="resume-modal-title" className="font-display text-2xl font-bold text-white">
                  {PROFILE_CONFIG.name}
                </h3>
                <p className="mt-1 text-sm text-[#ff8f59]">
                  {PROFILE_CONFIG.careerGoals.join(' · ')}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-[#ff6b2b]" />
                    {PROFILE_CONFIG.education}, {PROFILE_CONFIG.university}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#ff6b2b]" />
                    {PROFILE_CONFIG.location}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-[#ff6b2b]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 text-sm text-slate-300">
              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-[#ff8f59]">
                  Profile Summary
                </h4>
                <p className="leading-relaxed text-slate-300">
                  {PROFILE_CONFIG.aboutParagraphs[0]} {PROFILE_CONFIG.aboutParagraphs[2]}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-[#ff8f59]">
                  Technical Skills
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS_DATA.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-[#ff8f59]">
                  Projects
                </h4>
                <div className="space-y-3">
                  {PROJECTS_DATA.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white">{project.title}</span>
                        <span className="text-xs text-slate-400">{project.subtitle}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              {PROFILE_CONFIG.resumeUrl ? (
                <a
                  href={PROFILE_CONFIG.resumeUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button type="button" onClick={handlePrint} className="btn-primary">
                  <Printer className="h-4 w-4" />
                  Print / Save as PDF
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
