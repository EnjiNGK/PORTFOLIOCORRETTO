import { motion } from "framer-motion";
import type { DimensionContent } from "@/lib/dimensions";

export function Origin({ content }: { content: DimensionContent }) {
  const o = content.origin;
  return (
    <section id="origine" className="relative px-6 md:px-12 py-40 md:py-56 overflow-hidden">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[60vh] w-[60vh] rounded-full opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--primary) 35%, transparent), transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      <div className="relative max-w-4xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-mc text-[11px] tracking-[0.5em] text-accent uppercase"
        >
          {o.label}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="mt-10 text-[clamp(1.75rem,5vw,3.75rem)] font-light leading-[1.15] tracking-[-0.02em] text-foreground/90 text-balance"
        >
          {o.lineA} <br />
          <span className="text-italic-dim text-glow">{o.italic}</span>
        </motion.h2>

        <div className="mt-16 flex items-center justify-center gap-4 font-mc text-[11px] tracking-[0.4em] text-foreground/40">
          <span className="h-px w-16 bg-foreground/20" />
          {o.footer}
          <span className="h-px w-16 bg-foreground/20" />
        </div>
      </div>
    </section>
  );
}
