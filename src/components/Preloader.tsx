import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  duration?: number;
  brand: string;
  label?: string;
}

export function Preloader({ duration = 1800, brand, label = "Caricamento dimensione" }: Props) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setDone(true);
      document.body.style.overflow = prev;
    }, duration);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [duration]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background overflow-hidden"
        >
          {/* Soft glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute h-[60vh] w-[60vh] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--primary) 45%, transparent), transparent 65%)",
              filter: "blur(30px)",
            }}
          />

          {/* Particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="absolute bottom-0 rounded-full"
              style={{
                left: `${10 + Math.random() * 80}%`,
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`,
                background: "var(--primary-glow)",
                boxShadow: "0 0 8px var(--primary-glow)",
                animation: `ember-rise ${6 + Math.random() * 4}s linear ${Math.random() * 3}s infinite`,
              }}
            />
          ))}

          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-mc text-2xl md:text-3xl tracking-[0.35em] text-foreground text-glow"
            >
              {brand}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative h-[2px] w-44 md:w-56 overflow-hidden bg-foreground/10"
            >
              <motion.span
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: duration / 1000, ease: [0.6, 0, 0.4, 1] }}
                className="absolute inset-y-0 left-0 w-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--primary-glow), transparent)",
                }}
              />
            </motion.div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-mc text-[11px] tracking-[0.45em] text-foreground/55 uppercase"
            >
              {label}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
