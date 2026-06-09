import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Embers } from "./Embers";
import type { DimensionContent } from "@/lib/dimensions";

export function Hero({ content }: { content: DimensionContent }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Solo trasformazioni leggere su GPU: scale + opacity. Niente blur filter (CPU-killer).
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const h = content.hero;
  return (
    <section ref={ref} id="top" className="relative h-screen w-full overflow-hidden">
      <motion.div
        style={{ scale, opacity }}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={h.image}
          alt={`Portale ${content.name}`}
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_92%)] opacity-70" />
      </motion.div>


      <Embers count={18} />

      <motion.div style={{ y: textY, opacity }} className="absolute top-28 left-0 right-0 flex justify-center px-6 text-center">
        <span className="font-mc text-[11px] tracking-[0.42em] uppercase" style={{ color: "color-mix(in oklab, var(--primary-glow) 80%, white)" }}>
          {h.label}
        </span>
      </motion.div>

      <motion.div
        style={{ y: textY, opacity }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <h1 className="animate-reveal text-balance text-[clamp(2.75rem,11vw,11rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-foreground">
          <span className="block">{h.titleA}</span>
          <span className="block">
            <span className="text-italic-dim text-glow">{h.titleItalic}</span>
            {h.titleB}
          </span>
        </h1>

        <p
          className="animate-reveal mt-8 max-w-md text-sm md:text-base text-foreground/70 text-pretty leading-relaxed"
          style={{ animationDelay: "0.4s" }}
        >
          {h.subtitle}
        </p>

        <div
          className="animate-reveal mt-12 flex items-center gap-3 text-[11px] uppercase tracking-[0.38em] text-foreground/55"
          style={{ animationDelay: "0.8s" }}
        >
          <span className="h-px w-12 bg-foreground/30" />
          {h.scrollHint}
          <span className="h-px w-12 bg-foreground/30" />
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-background pointer-events-none" />
    </section>
  );
}
