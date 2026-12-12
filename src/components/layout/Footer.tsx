import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE_CONFIG } from '../../config/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050507]/90 py-10 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold text-white">
            {PROFILE_CONFIG.name}
            <span className="text-[#ff6b2b]">.</span>
          </div>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-400 sm:justify-start">
            <MapPin className="h-3.5 w-3.5 text-[#ff6b2b]" />
            {PROFILE_CONFIG.location} · {PROFILE_CONFIG.university}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {PROFILE_CONFIG.social.github && (
            <a
              href={PROFILE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-[#ff6b2b]/50 hover:text-[#ff6b2b]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {PROFILE_CONFIG.social.linkedin && (
            <a
              href={PROFILE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-[#ff6b2b]/50 hover:text-[#ff6b2b]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {PROFILE_CONFIG.social.email && (
            <a
              href={`mailto:${PROFILE_CONFIG.social.email}`}
              aria-label="Email Chandrabhan"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-[#ff6b2b]/50 hover:text-[#ff6b2b]"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="text-xs text-slate-500">
          &copy; {currentYear} {PROFILE_CONFIG.name}. Built with React, TypeScript &amp; Three.js.
        </p>
      </div>
    </footer>
  );
}
