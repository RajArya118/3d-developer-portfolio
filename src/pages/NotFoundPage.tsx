import { motion } from 'framer-motion';
import { ArrowLeft, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b2b]/15 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card relative max-w-lg rounded-3xl p-8 text-center sm:p-12"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ff6b2b]/40 bg-[#ff6b2b]/10 text-[#ff6b2b]">
          <Terminal className="h-8 w-8" />
        </div>

        <div className="font-mono text-sm uppercase tracking-[0.25em] text-[#ff8f59]">
          Error 404
        </div>
        <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
          Route Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          The page you are looking for does not exist or has been moved. Let&apos;s get you back
          to the main portfolio.
        </p>

        <div className="mt-8 flex justify-center">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
