import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { DimensionId } from "@/lib/dimensions";

interface Props {
  current: DimensionId;
}

const dimensionMeta: Record<
  DimensionId,
  { label: string; tag: string; route: "/" | "/end"; portalA: string; portalB: string; accent: string }
> = {
  nether: {
    label: "Nether",
    tag: "Dimensione del fuoco",
    route: "/",
    portalA: "oklch(0.7 0.3 325)",
    portalB: "oklch(0.35 0.22 315)",
    accent: "oklch(0.7 0.23 40)",
  },
  end: {
    label: "End",
    tag: "Dimensione del vuoto",
    route: "/end",
    portalA: "oklch(0.78 0.18 195)",
    portalB: "oklch(0.4 0.15 200)",
    accent: "oklch(0.88 0.12 95)",
  },
};

export function DimensionSwitcher({ current }: Props) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleSelect = (id: DimensionId) => {
    setOpen(false);
    if (id === current) return;
    navigate({ to: dimensionMeta[id].route });
  };

  const other = current === "nether" ? "end" : "nether";

  return (
    <>
      {/* Fixed portal button — bottom-right */}
      <button
        type="button"
        aria-label="Cambia dimensione"
        onClick={() => setOpen(true)}
        data-cursor="hover"
        className="fixed bottom-5 right-5 md:right-8 z-40 group flex flex-col items-end gap-2"
      >
        <span className="font-mc text-[10px] tracking-[0.35em] text-foreground/50 group-hover:text-foreground transition-colors">
          ◇ DIMENSIONI
        </span>
        <div className="relative h-14 w-12 md:h-16 md:w-14 overflow-hidden clip-portal noise transition-transform duration-500 group-hover:scale-105">
          <div
            className="absolute inset-0 animate-pulse-glow"
            style={{
              background: `radial-gradient(ellipse at center, ${dimensionMeta[other].portalA} 0%, ${dimensionMeta[other].portalB} 55%, transparent 85%)`,
            }}
          />
          {/* mini particles */}
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="absolute bottom-0 rounded-full"
              style={{
                left: `${15 + i * 12}%`,
                width: "1.5px",
                height: "1.5px",
                background: dimensionMeta[other].portalA,
                boxShadow: `0 0 4px ${dimensionMeta[other].portalA}`,
                animation: `ember-rise ${3 + (i % 3)}s linear ${i * 0.4}s infinite`,
              }}
            />
          ))}
          <div className="absolute inset-0 ring-1 ring-inset ring-foreground/15 group-hover:ring-foreground/40 transition-colors" />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="dim-overlay"
            className="fixed inset-0 z-[90] flex items-center justify-center px-6 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              aria-label="Chiudi selettore dimensione"
              onClick={() => setOpen(false)}
              className="absolute inset-0 cursor-pointer"
              style={{
                background:
                  "radial-gradient(ellipse at center, oklch(0.08 0.02 290 / 0.85), oklch(0.05 0.02 290 / 0.97))",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />


            <div className="relative z-10 w-full max-w-5xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.5 }}
                className="text-center mb-12 md:mb-16"
              >
                <span className="font-mc text-[11px] tracking-[0.45em] text-foreground/60 uppercase">
                  ◇ Seleziona dimensione ◇
                </span>
                <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight tracking-[-0.02em] text-foreground">
                  In quale mondo vuoi <span className="italic">entrare</span>?
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                {(Object.keys(dimensionMeta) as DimensionId[]).map((id, i) => {
                  const meta = dimensionMeta[id];
                  const isCurrent = id === current;
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      data-cursor="hover"
                      onClick={() => handleSelect(id)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ y: -4 }}
                      className="group relative aspect-[3/4] overflow-hidden clip-portal text-left"
                      style={{
                        background:
                          "linear-gradient(180deg, oklch(0.1 0.02 290 / 0.5), oklch(0.06 0.02 290 / 0.85))",
                      }}
                    >
                      {/* Portal */}
                      <div
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[55%] h-[55%] w-[55%] rounded-[4px] animate-pulse-glow"
                        style={{
                          background: `radial-gradient(ellipse at center, ${meta.portalA} 0%, ${meta.portalB} 45%, transparent 80%)`,
                        }}
                      />
                      {Array.from({ length: 5 }).map((_, j) => (
                        <span
                          key={j}
                          className="absolute bottom-0 rounded-full"
                          style={{
                            left: `${15 + j * 18}%`,
                            width: "2px",
                            height: "2px",
                            background: meta.portalA,
                            boxShadow: `0 0 5px ${meta.portalA}`,
                            animation: `ember-rise ${6 + j}s linear ${j * 0.6}s infinite`,
                          }}
                        />
                      ))}


                      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                        <div className="flex items-start justify-between font-mc text-[11px] tracking-[0.3em] text-foreground/70">
                          <span>◆ DIM_{id === "nether" ? "-1" : "+1"}</span>
                          {isCurrent && (
                            <span className="px-2 py-0.5 border border-foreground/30 text-foreground/60">
                              ATTIVA
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-mc text-[11px] tracking-[0.4em] uppercase" style={{ color: meta.accent }}>
                            {meta.tag}
                          </p>
                          <h3
                            className="mt-2 text-4xl md:text-5xl font-light tracking-[-0.03em] text-foreground"
                            style={{ textShadow: `0 0 30px ${meta.portalA}` }}
                          >
                            {meta.label}
                          </h3>
                          <div className="mt-5 inline-flex items-center gap-3 font-mc text-[11px] tracking-[0.35em] text-foreground/65 uppercase opacity-70 group-hover:opacity-100 transition-opacity">
                            {isCurrent ? "Sei qui" : "▸ Attraversa"}
                            <span className="transition-transform duration-500 group-hover:translate-x-2">◆</span>
                          </div>
                        </div>
                      </div>

                      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10 group-hover:ring-foreground/50 transition-colors duration-500" />
                    </motion.button>
                  );
                })}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-center mt-10 font-mc text-[11px] tracking-[0.35em] text-foreground/45 uppercase"
              >
                ESC per chiudere
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
