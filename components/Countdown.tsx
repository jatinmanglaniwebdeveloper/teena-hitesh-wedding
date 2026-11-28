"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { WEDDING_DATE } from "./data";

const Digit = ({ c }: { c: string }) => <span className="dg">{c}</span>;

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(WEDDING_DATE).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const s = left === null ? 0 : Math.floor(left / 1000);
  const units: [number, string][] = [[Math.floor(s / 86400), "Days"], [Math.floor((s % 86400) / 3600), "Hours"], [Math.floor((s % 3600) / 60), "Minutes"], [s % 60, "Seconds"]];
  return (
    <section id="countdown" className="band">
      <motion.p className="kicker light" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Counting down to the wedding ceremony</motion.p>
      {left === 0 ? <p className="done">The celebration has begun ♥</p> : (
        <div className="clock">
          {units.map(([v, l], i) => (
            <motion.div key={l} className="cu" initial={{ opacity: 0, y: 40, scale: 0.85 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}>
              <b aria-label={`${v} ${l}`}>{String(v).padStart(2, "0").split("").map((c, k) => <Digit key={`${k}${c}`} c={c} />)}</b><small>{l}</small>
              {i < 3 && <i>:</i>}
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
