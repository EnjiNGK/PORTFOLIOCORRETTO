import type { DimensionContent } from "@/lib/dimensions";

export function Nav({ content }: { content: DimensionContent }) {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 mix-blend-difference">
        <a href="#top" data-cursor="hover" className="font-mc text-base md:text-lg tracking-[0.25em] text-foreground">
          {content.brand}
        </a>
        <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.28em] text-foreground/80">
          {content.nav.map((l) => (
            <a key={l.href} href={l.href} data-cursor="hover" className="hover:text-foreground/100 transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <span className="font-mc text-[11px] tracking-[0.25em] text-foreground/60 hidden md:block">
          {content.dimensionTag}
        </span>
      </nav>

      {/* Status — stacked bottom-left */}
      <div className="fixed bottom-5 left-5 md:left-8 z-40 hidden sm:flex flex-col gap-1.5 font-mc text-[11px] tracking-[0.25em] text-foreground/55 pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping"
              style={{ background: "oklch(0.75 0.2 145)" }}
            />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "oklch(0.75 0.2 145)" }} />
          </span>
          {content.status[0]}
        </div>
        {content.status.slice(1).map((s) => (
          <div key={s} className="pl-[14px]">{s}</div>
        ))}
        <div className="pl-[14px] text-foreground/35">[ EOF ]</div>
      </div>
    </>
  );
}
