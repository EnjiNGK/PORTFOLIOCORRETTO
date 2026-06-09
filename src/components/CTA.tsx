import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { Embers } from "./Embers";
import type { DimensionContent } from "@/lib/dimensions";

export function CTA({ content }: { content: DimensionContent }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 150, damping: 15 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 15 });

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const c = content.cta;
  return (
    <section id="contatto" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(70vh,520px)] aspect-[3/4] rounded-[6px] bg-portal animate-pulse-glow"
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vh,720px)] aspect-square rounded-full opacity-50"
        style={{
          background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 40%, transparent), transparent 60%)",
          filter: "blur(20px)",
        }}
        aria-hidden
      />

      <Embers count={22} />

      <div className="relative z-10 text-center max-w-3xl">
        <span className="font-mc text-[10px] tracking-[0.42em] text-accent uppercase">
          {c.label}
        </span>
        <h2 className="mt-5 text-balance text-[clamp(1.75rem,4.6vw,3.5rem)] font-light leading-[1.05] tracking-[-0.03em] text-foreground">
          {c.titleA} <span className="text-italic-dim text-glow">{c.italic}</span>?
        </h2>

        <motion.a
          ref={ref}
          href={`mailto:${c.email}`}
          onMouseMove={onMove}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => {
            setHover(false);
            mx.set(0);
            my.set(0);
          }}
          style={{ x, y }}
          data-cursor="hover"
          className="relative mt-10 inline-flex items-center gap-3 px-7 md:px-9 py-3.5 md:py-4 bg-background/30 backdrop-blur-sm clip-portal text-foreground uppercase tracking-[0.28em] text-[11px] md:text-xs overflow-hidden group"
        >
          <span className="absolute inset-0 bg-dim-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/30 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
          <span className="relative">{c.button}</span>
          <span className={`relative text-base transition-transform duration-500 ${hover ? "translate-x-1.5" : ""}`}>◆</span>
          <span
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{ boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--primary) 45%, transparent)" }}
          />
        </motion.a>


        <p className="mt-7 font-mc text-[10px] tracking-[0.32em] text-foreground/50 uppercase">
          {c.email} · {c.availability}
        </p>

        <p className="mt-14 italic text-balance text-[clamp(0.95rem,1.6vw,1.25rem)] font-light text-foreground/65 max-w-xl mx-auto leading-relaxed">
          {c.quote}
        </p>

      </div>
    </section>
  );
}
