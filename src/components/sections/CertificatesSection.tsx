import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { CERTIFICATES_DATA } from '../../config/portfolio';
import { CertificateItem } from '../../types/portfolio';
import { SectionHeader } from '../common/SectionHeader';
import { TiltCard } from '../common/TiltCard';

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Verified"
          highlight="Certificates"
          description="Certificate gallery configured to display only verified certificate files and credentials."
        />

        {CERTIFICATES_DATA.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ff6b2b]/40 bg-[#ff6b2b]/10 text-[#ff6b2b] shadow-[0_0_30px_rgba(255,107,43,0.2)]">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Verified Certificate Vault Ready
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
              No certificate files have been added yet. In keeping with strict authenticity,
              certificates are only rendered here once actual certificate images and verified
              credential details are supplied in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#ff8f59]">
                src/config/portfolio.ts
              </code>
              .
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES_DATA.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard className="glass-card glass-card-hover flex h-full flex-col rounded-3xl p-5">
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12]">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`View ${cert.title} certificate`}
                      className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <span className="inline-flex items-center gap-2 rounded-xl bg-[#ff6b2b] px-4 py-2 text-xs font-semibold text-white shadow-lg">
                        <Eye className="h-4 w-4" />
                        Preview
                      </span>
                    </button>
                  </div>

                  <div className="mt-4 flex-1">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#ff8f59]">
                      <Award className="h-3.5 w-3.5" />
                      <span>{cert.issuer}</span>
                      <span>·</span>
                      <span>{cert.date}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    {cert.description && (
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {cert.description}
                      </p>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Modal Viewer */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="certificate-modal-title"
                    className="font-display text-xl font-bold text-white sm:text-2xl"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#ff8f59]">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate viewer"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-[#ff6b2b]/50 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>

              {selectedCert.credentialUrl && (
                <div className="mt-5 flex justify-end">
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Verify Credential
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
