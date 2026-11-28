"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; s: number; h: number; g: number };
const HUES = [44, 38, 30, 348];
const MAX = 120;

/** Light-weight sparkles (only on click/tap, no cursor trail): pre-rendered sprites (no shadowBlur), capped count, sleeps when idle. */
export default function Sparkles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!, ctx = c.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const sprites = HUES.map((h) => {
      const o = document.createElement("canvas"); o.width = o.height = 32;
      const g = o.getContext("2d")!, r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      r.addColorStop(0, `hsla(${h},100%,75%,.9)`); r.addColorStop(0.3, `hsla(${h},95%,60%,.35)`); r.addColorStop(1, `hsla(${h},95%,60%,0)`);
      g.fillStyle = r; g.fillRect(0, 0, 32, 32); g.fillStyle = `hsl(${h} 95% 82%)`;
      g.beginPath(); g.moveTo(16, 2); g.lineTo(19, 16); g.lineTo(16, 30); g.lineTo(13, 16); g.closePath();
      g.moveTo(2, 16); g.lineTo(16, 13); g.lineTo(30, 16); g.lineTo(16, 19); g.closePath(); g.fill();
      return o;
    });
    let w = 0, h = 0, raf = 0;
    const ps: P[] = [];
    const fit = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit();
    const add = (x: number, y: number, n: number, big: boolean) => {
      n = Math.min(n, MAX - ps.length);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, v = big ? 1.5 + Math.random() * 4.5 : 0.3 + Math.random() * 0.8;
        ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (big ? 1.8 : 0), life: 0, max: (big ? 55 : 30) + Math.random() * 20,
          s: big ? 1.6 + Math.random() * 2.4 : 1 + Math.random() * 1.4, h: Math.floor(Math.random() * (big ? 4 : 2)), g: big ? 0.08 : 0.02 });
      }
      if (!raf && ps.length) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        if (++p.life > p.max) { ps.splice(i, 1); continue; }
        p.vy += p.g; p.vx *= 0.985; p.x += p.vx; p.y += p.vy;
        ctx.globalAlpha = 1 - p.life / p.max;
        const d = p.s * 7;
        ctx.drawImage(sprites[p.h], p.x - d / 2, p.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
      if (ps.length) raf = requestAnimationFrame(loop); else { raf = 0; ctx.clearRect(0, 0, w, h); }
    };
    const down = (e: PointerEvent) => add(e.clientX, e.clientY, 14, true);
    const custom = (e: Event) => { const d = (e as CustomEvent).detail; add(d.x, d.y, Math.min(d.n, 30), true); };
    addEventListener("resize", fit);
    addEventListener("pointerdown", down, { passive: true }); addEventListener("wedding:burst", custom);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("pointerdown", down); removeEventListener("wedding:burst", custom); };
  }, []);
  return <canvas ref={ref} className="sparkles" aria-hidden />;
}
