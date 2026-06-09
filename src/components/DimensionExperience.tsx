import { useEffect, useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Transition } from "@/components/Transition";
import { Works } from "@/components/Works";
import { Origin } from "@/components/Origin";
import { Lore } from "@/components/Lore";
import { CTA } from "@/components/CTA";
import { Cursor } from "@/components/Cursor";
import { Preloader } from "@/components/Preloader";
import { DimensionSwitcher } from "@/components/DimensionSwitcher";
import type { DimensionContent } from "@/lib/dimensions";

/**
 * Shared dimension experience. Sets the [data-dim] attribute on <html>
 * for theme overrides and renders all sections from the passed content.
 */
export function DimensionExperience({ content }: { content: DimensionContent }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-dim", content.id);
    return () => {
      document.documentElement.removeAttribute("data-dim");
    };
  }, [content.id]);

  return (
    <>
      <Preloader brand={content.brand} duration={1800} />
      <SmoothScroll />
      <Cursor />
      <Nav content={content} />
      <DimensionSwitcher current={content.id} />
      <main
        className="relative bg-background text-foreground"
        onAnimationStart={() => setReady(true)}
        data-ready={ready}
      >
        <Hero content={content} />
        <Transition content={content} />
        <Works content={content} />
        <Origin content={content} />
        <Lore content={content} />
        <CTA content={content} />
      </main>
    </>
  );
}
