import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Work } from "@/lib/dimensions";

interface Props {
  work: Work | null;
  onClose: () => void;
}

export function ProjectOverlay({ work, onClose }: Props) {
  const [zoomed, setZoomed] = useState(false);

  // Reset zoom only when the active project changes
  useEffect(() => {
    setZoomed(false);
  }, [work?.id]);

  useEffect(() => {
    if (!work) return;
    
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("portfolio:overlay", { detail: { open: true } }));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.dispatchEvent(new CustomEvent("portfolio:overlay", { detail: { open: false } }));
      window.removeEventListener("keydown", onKey);
    };
  }, [work, onClose, zoomed]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          data-lenis-prevent
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain touch-pan-y flex items-start justify-center px-4 md:px-8 py-6 md:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.button
            aria-label="Chiudi progetto"
            onClick={onClose}
            className="fixed inset-0 cursor-pointer"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(0.08 0.02 290 / 0.94), oklch(0.04 0.015 290 / 0.98))",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-6xl max-h-none clip-portal"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.14 0.025 295 / 0.96), oklch(0.1 0.02 290 / 0.98))",
              boxShadow:
                "0 0 0 1px color-mix(in oklab, var(--primary) 28%, transparent), 0 24px 60px -16px color-mix(in oklab, var(--primary) 28%, transparent)",
            }}
          >
            <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden group">
              <img
                src={work.image}
                alt={work.name}
                onClick={() => setZoomed(true)}
                data-cursor="hover"
                className="absolute inset-0 h-full w-full object-cover cursor-zoom-in"
              />
              <div className="absolute inset-0 mix-blend-color pointer-events-none" style={{ background: work.tint }} />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => setZoomed(true)}
                  data-cursor="hover"
                  className="font-mc text-[11px] tracking-[0.3em] text-foreground/80 px-3 py-2 border border-foreground/20 hover:border-primary/60 hover:text-foreground transition-colors bg-background/60"
                >
                  INGRANDISCI ⤢
                </button>
                <button
                  onClick={onClose}
                  data-cursor="hover"
                  className="font-mc text-[11px] tracking-[0.3em] text-foreground/80 px-3 py-2 border border-foreground/20 hover:border-primary/60 hover:text-foreground transition-colors bg-background/60"
                >
                  CHIUDI ✕
                </button>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 flex-wrap pointer-events-none">
                <span className="font-mc text-[11px] tracking-[0.42em] text-accent">
                  ◆ {work.id} · {work.type}
                </span>
                <span className="font-mc text-[11px] tracking-[0.3em] text-foreground/60">{work.year}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 px-6 md:px-14 py-12 md:py-16">
              <div className="md:col-span-7">
                <h2 className="text-[clamp(2rem,6vw,4.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-foreground uppercase">
                  {work.name}
                </h2>
                <p className="mt-8 text-base md:text-lg text-foreground/75 max-w-xl text-pretty leading-relaxed">
                  {work.description}
                </p>

                <a
                  href="#contatto"
                  onClick={onClose}
                  data-cursor="hover"
                  className="group relative mt-12 inline-flex items-center gap-4 px-8 py-4 border border-primary/40 bg-background/40 clip-portal text-foreground uppercase tracking-[0.32em] text-xs overflow-hidden"
                >
                  <span className="absolute inset-0 bg-dim-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative">▸ Scrivimi</span>
                  <span className="relative">◆</span>
                </a>
              </div>

              <div className="md:col-span-5 md:pl-8 md:border-l md:border-foreground/10 space-y-6">
                <Meta label="Ruolo" value={work.role} />
                <Meta label="Stack" value={work.stack.join(" · ")} />
                <Meta label="Concept" value={work.concept} />
                <div>
                  <p className="font-mc text-[11px] tracking-[0.35em] text-foreground/40 uppercase">Palette</p>
                  <div className="mt-3 flex gap-2">
                    {work.palette.map((c) => (
                      <span key={c} className="h-7 w-7 rounded-sm ring-1 ring-foreground/10" style={{ background: c }} />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-mc text-[11px] tracking-[0.35em] text-foreground/40 uppercase">Coordinate</p>
                  <div className="mt-3 font-mc text-[11px] tracking-[0.28em] text-foreground/75">
                    X: {work.coords[0]} · Y: {work.coords[1]} · Z: {work.coords[2]}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <AnimatePresence>
            {zoomed && (
              <motion.div
                data-lenis-prevent
                className="fixed inset-0 z-[90] overflow-auto overscroll-contain flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
                style={{ background: "oklch(0.03 0.01 290 / 0.97)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setZoomed(false)}
              >
                <button
                  onClick={(e) => { e.stopPropagation(); setZoomed(false); }}
                  data-cursor="hover"
                  className="fixed top-4 right-4 z-[91] font-mc text-[11px] tracking-[0.3em] text-foreground/90 px-3 py-2 border border-foreground/30 hover:border-primary/60 bg-background/70"
                >
                  CHIUDI ✕
                </button>
                <img
                  src={work.image}
                  alt={work.name}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-none w-auto h-auto md:max-w-[95vw] object-contain select-none"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mc text-[11px] tracking-[0.35em] text-foreground/40 uppercase">{label}</p>
      <p className="mt-2 text-sm text-foreground/85 leading-relaxed">{value}</p>
    </div>
  );
}
