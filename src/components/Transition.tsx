import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { DimensionContent } from "@/lib/dimensions";

export function Transition({ content }: { content: DimensionContent }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 1.3, 2.6]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 1, 1, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  const t = content.transition;
  return (
    <section
      ref={ref}
      className="relative h-[80vh] w-full overflow-hidden bg-background flex items-center justify-center"
    >
      <motion.div
        style={{ scale, opacity, rotate }}
        className="absolute h-[70vh] w-[40vh] rounded-[4px] bg-portal animate-pulse-glow"
      />
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6">
        <span className="font-mc text-[11px] tracking-[0.42em] text-accent uppercase">
          {t.label}
        </span>
        <h2 className="mt-6 text-balance text-[clamp(1.75rem,5vw,3.5rem)] font-light leading-tight tracking-tight text-foreground/90 max-w-3xl">
          {t.line} <br />
          <span className="text-italic-dim text-glow">{t.italic}</span>
        </h2>
      </motion.div>
    </section>
  );
}
