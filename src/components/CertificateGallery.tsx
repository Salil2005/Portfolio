import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import type { Certificate } from '../data/profile';
import { ease } from '../lib/animations';

export default function CertificateGallery({ certificates }: { certificates: Certificate[] }) {
  const [active, setActive] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {certificates.map((cert) => (
          <button
            key={cert.title}
            type="button"
            onClick={() => setActive(cert)}
            className="group/cert relative overflow-hidden rounded-xl border border-white/10 bg-charcoal-900/70 text-left transition-all duration-300 hover:border-neon/40"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-950">
              <img
                src={cert.image}
                alt={`${cert.title} — ${cert.issuer}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/cert:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-charcoal-950/50 opacity-0 transition-opacity duration-300 group-hover/cert:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-charcoal-900/90 px-3 py-1.5 font-mono text-[11px] text-white">
                  <Maximize2 size={12} aria-hidden /> View certificate
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">{cert.title}</p>
                <p className="truncate font-mono text-[10px] text-zinc-400">{cert.issuer}</p>
              </div>
              <span className="shrink-0 rounded-md border border-neon/30 bg-neon/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-neon">
                {cert.score}
              </span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal-950/85 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-charcoal-900 p-3 shadow-2xl sm:p-4"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-charcoal-950/90 text-zinc-200 transition-colors hover:border-neon hover:text-neon"
              >
                <X size={16} />
              </button>
              <img
                src={active.image}
                alt={`${active.title} — ${active.issuer}`}
                className="max-h-[78svh] w-full rounded-xl object-contain bg-white"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-sm font-semibold text-white">{active.title}</p>
                  <p className="font-mono text-xs text-zinc-400">{active.issuer}</p>
                </div>
                <span className="rounded-lg border border-neon/30 bg-neon/10 px-2.5 py-1 font-mono text-xs font-semibold text-neon">
                  Score: {active.score}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
