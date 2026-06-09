import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: (node) => node instanceof Element && Boolean(node.closest("[data-lenis-prevent]")),
    });

    const onOverlayToggle = (event: Event) => {
      const isOpen = event instanceof CustomEvent && Boolean(event.detail?.open);
      if (isOpen) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("portfolio:overlay", onOverlayToggle);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("portfolio:overlay", onOverlayToggle);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
