import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { ProjectOverlay } from "./ProjectOverlay";
import type { DimensionContent, Work } from "@/lib/dimensions";

const sizeMap: Record<Work["size"], string> = {
  lg: "md:col-span-8 aspect-[4/3]",
  md: "md:col-span-4 aspect-[3/4]",
  sm: "md:col-span-6 aspect-[16/10]",
};

function WorkCard({
  work,
  index,
  onOpen,
}: {
  work: Work;
  index: number;
  onOpen: (w: Work) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 140, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 140, damping: 20 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(index * 0.04, 0.2) }}
      style={{ perspective: 1200 }}
      className={`group relative ${sizeMap[work.size]}`}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => onOpen(work)}
        data-cursor="hover"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full overflow-hidden clip-portal bg-card noise cursor-pointer"
      >
        <img
          src={work.image}
          alt={work.name}
          loading="eager"
          decoding="async"
          fetchPriority={index < 3 ? "high" : "auto"}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 mix-blend-color" style={{ background: work.tint }} />
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
          <div className="flex items-start justify-between font-mc text-[11px] tracking-[0.25em] text-foreground/65">
            <span>◆ {work.id}</span>
            <span>{work.year}</span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/55">{work.type}</p>
            <h3 className="mt-2 text-2xl md:text-3xl lg:text-[2.4rem] font-medium tracking-[-0.02em] text-foreground leading-tight">
              {work.name}
            </h3>
            <div className="mt-3 font-mc text-[11px] tracking-[0.28em] text-foreground/40">
              X:{work.coords[0]} · Y:{work.coords[1]} · Z:{work.coords[2]}
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            boxShadow: "inset 0 0 0 1px oklch(1 0 0 / 0.08)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            boxShadow:
              "inset 0 0 0 1px color-mix(in oklab, var(--primary) 60%, transparent), 0 0 60px color-mix(in oklab, var(--primary) 50%, transparent) inset",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export function Works({ content }: { content: DimensionContent }) {
  const [active, setActive] = useState<Work | null>(null);
  const w = content.works;

  return (
    <section id="works" className="relative px-6 md:px-12 py-32 md:py-48">
      <div className="grid-pixels absolute inset-0 opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 md:mb-24 flex-wrap gap-6">
          <div>
            <span className="font-mc text-[11px] tracking-[0.42em] text-accent uppercase">
              {w.label}
            </span>
            <h2 className="mt-4 text-[clamp(2.25rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-foreground max-w-2xl">
              {w.title} <span className="text-italic-dim">{w.italic}</span>
              {w.titleEnd}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground text-pretty leading-relaxed">
            {w.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-auto gap-6 md:gap-8">
          {w.items.map((work, i) => (
            <WorkCard key={work.id} work={work} index={i} onOpen={setActive} />
          ))}
        </div>
      </div>

      <ProjectOverlay work={active} onClose={() => setActive(null)} />
    </section>
  );
}
