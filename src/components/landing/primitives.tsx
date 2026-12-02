import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, delay = 0, className, as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-2 rounded-md border px-3 py-1 text-xs font-medium",
      dark ? "border-brand/40 bg-brand/15 text-brand-sky" : "border-border bg-background text-foreground shadow-card",
    )}>
      {children}
    </span>
  );
}

export function IconTile({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={cn(
      "animate-icon flex size-12 shrink-0 items-center justify-center rounded-xl border",
      dark ? "border-brand-sky/30 bg-brand/20 text-brand-sky" : "border-brand/20 bg-linear-to-br from-brand/10 to-brand-sky/15 text-brand",
    )}>
      {children}
    </div>
  );
}

/* Deterministic network of nodes and lines, like the reference hero. */
function prng(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const rand = prng(42);
const NODES = Array.from({ length: 46 }, () => ({ x: rand() * 1200, y: rand() * 700 }));
const LINKS: [number, number][] = [];
NODES.forEach((a, i) => NODES.forEach((b, j) => {
  if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 170) LINKS.push([i, j]);
}));

export function NetworkBackground({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <g stroke="currentColor" strokeWidth="0.8" opacity="0.35">
        {LINKS.map(([i, j], k) => {
          const a = NODES[i]!, b = NODES[j]!;
          return <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={k % 5 === 0 ? "animate-dash" : undefined} />;
        })}
      </g>
      <g fill="currentColor">
        {NODES.map((n, k) => (
          <circle key={k} cx={n.x} cy={n.y} r={k % 4 === 0 ? 2.6 : 1.6} className="animate-node" style={{ animationDelay: `${(k % 7) * 0.4}s` }} />
        ))}
      </g>
    </svg>
  );
}
