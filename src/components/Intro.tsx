import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Cinematic intro played BEFORE the hero.
 * Stages:
 *  0 — total darkness, faint hum (visual cues only)
 *  1 — embers + distant purple glow emerging
 *  2 — abstract portal materialises, camera drifts in
 *  3 — ENTER prompt available; on trigger -> portal explodes
 *  4 — crossing: flash, blur, glitch, chromatic abberation
 *  5 — unmount, release scroll, hero takes over
 */
export function Intro({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);
  const [crossing, setCrossing] = useState(false);
  const [done, setDone] = useState(false);
  const controls = useAnimationControls();
  const driftRef = useRef<HTMLDivElement>(null);

  // Lock scroll while intro is active.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Stage timeline.
  useEffect(() => {
    const timers: number[] = [];
    timers.push(window.setTimeout(() => setStage(1), 600));
    timers.push(window.setTimeout(() => setStage(2), 2200));
    timers.push(window.setTimeout(() => setStage(3), 4800));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Slow continuous camera drift.
  useEffect(() => {
    let raf = 0;
    let t = 0;
    const loop = () => {
      t += 0.0025;
      if (driftRef.current) {
        const x = Math.sin(t) * 8;
        const y = Math.cos(t * 0.7) * 6;
        driftRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Trigger crossing (scroll, click, keypress).
  const triggerCrossing = () => {
    if (crossing || stage < 3) return;
    setCrossing(true);
    // After the crossing animation, release control to the hero.
    window.setTimeout(() => {
      setDone(true);
      onComplete();
    }, 1800);
  };

  useEffect(() => {
    if (stage < 3) return;
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) triggerCrossing();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["Enter", " ", "ArrowDown"].includes(e.key)) triggerCrossing();
    };
    const onTouch = () => triggerCrossing();
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouch);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, crossing]);

  // Floating particles seeded once.
  const particles = useMemo(
    () =>
      Array.from({ length: 70 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        bottom: -10 - Math.random() * 30,
        size: 0.6 + Math.random() * 2.4,
        delay: Math.random() * 10,
        duration: 10 + Math.random() * 14,
        hue: Math.random() > 0.55 ? "nether" : "lava",
        drift: -30 + Math.random() * 60,
      })),
    [],
  );

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] overflow-hidden bg-[oklch(0.04_0.01_290)] cursor-pointer"
          onClick={triggerCrossing}
        >
          {/* Volumetric fog layers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 1 ? 0.6 : 0 }}
            transition={{ duration: 2.4, ease: "easeOut" }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 60%, oklch(0.25 0.15 310 / 0.5), transparent 70%), radial-gradient(ellipse 40% 30% at 30% 80%, oklch(0.3 0.2 40 / 0.18), transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          {/* Drifting camera wrapper */}
          <div ref={driftRef} className="absolute inset-0 will-change-transform">
            {/* Distant portal — abstract, mysterious */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: stage >= 2 ? 1 : stage >= 1 ? 0.35 : 0,
                scale: crossing ? 6 : stage >= 3 ? 1.05 : stage >= 2 ? 1 : 0.6,
              }}
              transition={{
                opacity: { duration: 2.4, ease: "easeOut" },
                scale: crossing
                  ? { duration: 1.4, ease: [0.7, 0, 0.3, 1] }
                  : { duration: 4, ease: [0.16, 1, 0.3, 1] },
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              {/* Outer aura */}
              <div
                className="relative h-[55vh] w-[32vh] animate-pulse-glow"
                style={{
                  background:
                    "radial-gradient(ellipse at center, oklch(0.75 0.32 325 / 0.95) 0%, oklch(0.5 0.28 315 / 0.65) 35%, oklch(0.22 0.18 300 / 0.25) 65%, transparent 80%)",
                  filter: "blur(2px)",
                  borderRadius: "6px",
                }}
              >
                {/* Inner shimmer */}
                <div
                  className="absolute inset-[12%] rounded-[4px] opacity-90"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, oklch(0.92 0.18 320) 0%, oklch(0.62 0.27 320) 50%, transparent 85%)",
                    mixBlendMode: "screen",
                    animation: "flicker 3.5s ease-in-out infinite",
                  }}
                />
                {/* Noise overlay for distortion feel */}
                <div
                  className="absolute inset-0 rounded-[4px] opacity-30 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                  }}
                />
              </div>

              {/* Refraction halo behind */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80vh] w-[60vh] pointer-events-none -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at center, oklch(0.6 0.28 320 / 0.4) 0%, transparent 60%)",
                  filter: "blur(40px)",
                }}
              />
            </motion.div>

            {/* Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {particles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: stage >= 1 ? 1 : 0 }}
                  transition={{ duration: 2, delay: 0.4 + (p.id % 10) * 0.05 }}
                  className="absolute rounded-full"
                  style={{
                    left: `${p.left}%`,
                    bottom: `${p.bottom}%`,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    background:
                      p.hue === "lava"
                        ? "oklch(0.78 0.2 55)"
                        : "oklch(0.78 0.3 325)",
                    boxShadow:
                      p.hue === "lava"
                        ? "0 0 10px oklch(0.78 0.2 55 / 0.9)"
                        : "0 0 12px oklch(0.78 0.3 325 / 0.9)",
                    animation: `ember-rise ${p.duration}s linear ${p.delay}s infinite`,
                    ["--drift" as never]: `${p.drift}px`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Chromatic aberration / scanline overlay */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-screen opacity-20"
            style={{
              background:
                "repeating-linear-gradient(180deg, transparent 0px, transparent 2px, oklch(1 0 0 / 0.04) 3px, transparent 4px)",
            }}
          />

          {/* Cinematic vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 30%, oklch(0.04 0.01 290 / 0.85) 90%)",
            }}
          />

          {/* Grain */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.08] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />

          {/* Top label */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: stage >= 1 && !crossing ? 0.7 : 0, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute top-10 left-0 right-0 flex justify-center pointer-events-none"
          >
            <span className="font-mc text-[10px] tracking-[0.5em] text-primary/80 uppercase">
              ◇ Dimension Sync · Initializing ◇
            </span>
          </motion.div>

          {/* ENTER prompt */}
          <AnimatePresence>
            {stage >= 3 && !crossing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-20 left-0 right-0 flex flex-col items-center gap-4 pointer-events-none"
              >
                <button
                  type="button"
                  onClick={triggerCrossing}
                  className="pointer-events-auto group relative px-10 py-3 font-mc text-sm tracking-[0.4em] uppercase text-foreground border border-foreground/30 hover:border-foreground/80 transition-colors clip-portal backdrop-blur-sm"
                  style={{ background: "oklch(0.62 0.27 320 / 0.08)" }}
                >
                  <span className="relative z-10">Enter the portal</span>
                  <span
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "var(--gradient-portal)", filter: "blur(8px)" }}
                  />
                </button>
                <span className="font-mc text-[10px] tracking-[0.4em] text-foreground/40 uppercase">
                  scroll · click · press enter
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Crossing flash + blur */}
          <AnimatePresence>
            {crossing && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0.85, 1] }}
                  transition={{ duration: 1.6, times: [0, 0.25, 0.5, 1] }}
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at center, oklch(0.95 0.18 320) 0%, oklch(0.7 0.3 325 / 0.9) 25%, oklch(0.3 0.2 310 / 0.6) 60%, transparent 100%)",
                    mixBlendMode: "screen",
                  }}
                />
                {/* Glitch streaks */}
                <motion.div
                  initial={{ opacity: 0, scaleX: 0.6 }}
                  animate={{ opacity: [0, 0.8, 0], scaleX: [0.6, 1.4, 2] }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute left-0 right-0 top-1/2 h-[40vh] -translate-y-1/2 pointer-events-none"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg, transparent 0 8px, oklch(0.9 0.2 320 / 0.4) 8px 10px)",
                    filter: "blur(1px)",
                    mixBlendMode: "screen",
                  }}
                />
                {/* Chromatic shake */}
                <motion.div
                  initial={{ x: 0 }}
                  animate={{ x: [-6, 8, -4, 6, 0] }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow:
                      "inset 0 0 200px oklch(0.7 0.3 325 / 0.6), inset 0 0 80px oklch(0.78 0.2 55 / 0.3)",
                  }}
                />
              </>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
