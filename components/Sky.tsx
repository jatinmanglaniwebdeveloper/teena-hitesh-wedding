import type { CSSProperties } from "react";

/** Deterministic PRNG so server and client render identical markup (no hydration mismatch). */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = rng(2612);
const r = (a: number, b: number) => Math.round((a + rand() * (b - a)) * 100) / 100;

const lanterns = Array.from({ length: 12 }, () => ({ l: r(2, 96), s: r(14, 34), d: r(16, 30), delay: r(-30, 0), x: r(-60, 60) }));
const stars = Array.from({ length: 46 }, () => ({ l: r(0, 100), t: r(0, 70), s: r(1, 2.6), d: r(2, 6), delay: r(0, 6) }));

/** Night sky: twinkling gold dust and rising lanterns (pure CSS animation). */
export default function Sky() {
  return (
    <div className="sky" aria-hidden>
      {stars.map((s, i) => (
        <i key={i} className="star" style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.s, height: s.s, animationDuration: `${s.d}s`, animationDelay: `${s.delay}s` }} />
      ))}
      {lanterns.map((n, i) => (
        <i key={i} className="lantern" style={{ left: `${n.l}%`, width: n.s, height: n.s * 1.25, animationDuration: `${n.d}s`, animationDelay: `${n.delay}s`, "--dx": `${n.x}px` } as CSSProperties} />
      ))}
    </div>
  );
}
