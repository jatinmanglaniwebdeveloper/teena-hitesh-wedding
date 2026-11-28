"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useMotionValue, AnimatePresence } from "motion/react";

type Petal = { id: number; x: number; y: number; dx: number; dy: number; r: number; c: number };
let uid = 0;

/** Scroll progress bar, cursor glow, and marigold petals bursting on click. */
export default function Effects() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const cx = useSpring(useMotionValue(-200), { stiffness: 140, damping: 22 });
  const cy = useSpring(useMotionValue(-200), { stiffness: 140, damping: 22 });
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const move = (e: PointerEvent) => { cx.set(e.clientX - 150); cy.set(e.clientY - 150); };
    const click = (e: MouseEvent) => {
      const n = (e.target as HTMLElement)?.closest("[data-petals]") ? 36 : 12;
      const born = Array.from({ length: n }, () => {
        const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * (n > 12 ? 320 : 130);
        return { id: uid++, x: e.clientX, y: e.clientY, dx: Math.cos(a) * d, dy: Math.sin(a) * d - 80, r: Math.random() * 540 - 270, c: Math.floor(Math.random() * 3) };
      });
      setPetals((p) => [...p, ...born]);
      setTimeout(() => setPetals((p) => p.filter((x) => !born.includes(x))), 1800);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("click", click);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("click", click); };
  }, [cx, cy]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <motion.div className="cursor-glow" style={{ x: cx, y: cy }} />
      <AnimatePresence>
        {petals.map((p) => (
          <motion.i key={p.id} className={`petal c${p.c}`} style={{ left: p.x, top: p.y }} initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }} animate={{ x: p.dx, y: p.dy + 160, scale: 1, opacity: 0, rotate: p.r }} transition={{ duration: 1.5, ease: "easeOut" }} />
        ))}
      </AnimatePresence>
    </>
  );
}
