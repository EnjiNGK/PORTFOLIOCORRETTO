import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { DimensionContent } from "@/lib/dimensions";

export function Lore({ content }: { content: DimensionContent }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const l = content.lore;
  return (
    <section id="architetto" ref={ref} className="relative px-6 md:px-12 py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5 relative">
          <motion.div style={{ y: imgY }} className="relative aspect-[3/4] overflow-hidden clip-portal">
            <img
              src={l.image}
              alt="L'Architetto"
              loading="eager"
              decoding="async"
              width={1536}
              height={1536}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset" style={{ boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--primary) 30%, transparent)" }} />
          </motion.div>
          <span className="absolute -bottom-4 left-6 font-mc text-[11px] tracking-[0.4em] text-accent">
            {l.entityTag}
          </span>
        </div>

        <motion.div style={{ y }} className="md:col-span-7 md:pl-8">
          <span className="font-mc text-[11px] tracking-[0.42em] text-primary uppercase">
            {l.label}
          </span>
          <h2 className="mt-6 text-[clamp(2rem,6vw,4.75rem)] font-light leading-[1.04] tracking-[-0.03em] text-foreground text-balance">
            {l.titleA} <span className="text-italic-dim text-glow">{l.italic}</span>
            {l.titleB}
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 text-sm text-muted-foreground max-w-xl">
            {l.fields.map((f) => (
              <div key={f.label}>
                <p className="font-mc text-[11px] tracking-[0.3em] text-foreground/45">{f.label}</p>
                <p className="mt-2 text-foreground/85 leading-relaxed">{f.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
