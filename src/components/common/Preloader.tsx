import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const timer = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 250);
      return () => window.clearTimeout(timer);
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        const step = prev < 70 ? 12 : 8;
        return Math.min(100, prev + step);
      });
    }, 55);

    return () => window.clearInterval(interval);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (progress === 100 && !reducedMotion) {
      const doneTimer = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 320);
      return () => window.clearTimeout(doneTimer);
    }
    return undefined;
  }, [progress, onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507] px-6"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ff6b2b]/40 bg-[#0d0d14] shadow-[0_0_40px_rgba(255,107,43,0.28)]">
              <span className="font-mono text-2xl font-bold text-[#ff6b2b]">&lt;/&gt;</span>
            </div>

            <div className="mb-2 font-display text-lg font-semibold tracking-wider text-white">
              CHANDRABHAN
            </div>
            <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-slate-400">
              Initializing 3D Experience
            </p>

            <div className="h-1 w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#ff6b2b] to-[#ffb38a]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-2 font-mono text-xs text-slate-400">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
