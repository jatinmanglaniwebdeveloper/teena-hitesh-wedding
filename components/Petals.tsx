import type { CSSProperties } from "react";
const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const r = rng(77);
const petals = Array.from({ length: 14 }, () => ({ l: Math.round(r() * 100), s: 10 + Math.round(r() * 10), d: 16 + Math.round(r() * 14), delay: -Math.round(r() * 30), x: Math.round(r() * 120 - 60) }));

/** Soft marigold petals drifting down behind the content. */
export default function Petals() {
  return (
    <div className="petals" aria-hidden>
      {petals.map((p, i) => <i key={i} style={{ left: `${p.l}%`, width: p.s, height: p.s * 1.4, animationDuration: `${p.d}s`, animationDelay: `${p.delay}s`, "--dx": `${p.x}px` } as CSSProperties} />)}
    </div>
  );
}
