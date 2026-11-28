"use client";
import { createElement } from "react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;
export const burst = (x: number, y: number, n = 24) =>
  window.dispatchEvent(new CustomEvent("wedding:burst", { detail: { x, y, n } }));

/** Rise-in reveal (opacity + transform only: GPU-cheap). word=true animates per word, else per letter. */
export function Split({ text, delay = 0, step = 0.05, inView = false, word = false }: { text: string; delay?: number; step?: number; inView?: boolean; word?: boolean }) {
  const rm = useReducedMotion();
  const to = { opacity: 1, y: 0 };
  const mk = (t: string, i: number) => (
    <motion.span key={i} aria-hidden style={{ display: "inline-block", whiteSpace: "pre" }}
      initial={rm ? false : { opacity: 0, y: "0.5em" }}
      {...(inView ? { whileInView: to, viewport: { once: true, margin: "-60px" } } : { animate: to })}
      transition={{ duration: 0.8, delay: delay + i * step, ease }}>{t}</motion.span>
  );
  const words = text.split(" ");
  if (word) return <span aria-label={text}>{words.map((w, i) => <span key={i}>{mk(w, i)}{i < words.length - 1 ? " " : ""}</span>)}</span>;
  let k = 0;
  return (
    <span aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {Array.from(w).map((c) => mk(c, k++))}
          {wi < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}

/** Section heading: plain words + one script word, revealed on scroll. */
export function Title({ cls, a, b }: { cls: string; a: string; b: string }) {
  return createElement("h2", { className: cls, "aria-label": a + b },
    <Split text={a.trim()} inView word step={0.09} />, " ", <em><Split text={b} inView word delay={0.35} /></em>);
}
