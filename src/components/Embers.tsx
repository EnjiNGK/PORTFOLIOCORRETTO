import { useMemo } from "react";

interface EmbersProps {
  count?: number;
  className?: string;
}

export function Embers({ count = 30, className = "" }: EmbersProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        delay: Math.random() * 12,
        duration: 10 + Math.random() * 10,
        kind: Math.random() > 0.5 ? "primary" : "accent",
        drift: -20 + Math.random() * 40,
      })),
    [count],
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.kind === "primary" ? "var(--primary-glow)" : "var(--accent)",
            boxShadow: `0 0 8px ${
              p.kind === "primary" ? "var(--primary-glow)" : "var(--accent)"
            }`,
            animation: `ember-rise ${p.duration}s linear ${p.delay}s infinite`,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}
