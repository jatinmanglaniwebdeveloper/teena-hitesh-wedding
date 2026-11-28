"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { burst } from "./anim";

/** Doors-open intro. The tap also unlocks and starts the music. */
export default function Gate() {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = gone ? "" : "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [gone]);

  const enter = () => {
    setOpen(true);
    burst(window.innerWidth / 2, window.innerHeight / 2, 80);
    window.dispatchEvent(new Event("wedding:enter"));
    setTimeout(() => setGone(true), 1700);
  };

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div className="gate" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <motion.div className="door l" animate={{ x: open ? "-101%" : 0 }} transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.15 }} />
          <motion.div className="door r" animate={{ x: open ? "101%" : 0 }} transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.15 }} />
          <motion.div className="plaque" animate={open ? { opacity: 0, scale: 0.9, y: -20 } : { opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="deva" lang="hi">॥ श्री गणेशाय नमः ॥</p>
            <p className="kicker">You are cordially invited</p>
            <h1 className="gate-names" aria-label="Teena weds Hitesh">
              <span>Teena</span><i>weds</i><span>Hitesh</span>
            </h1>
            <p className="gate-date">02 · 12 · 2026 &nbsp;|&nbsp; Jodhpur</p>
            <button className="btn gold" onClick={enter} autoFocus>Open Invitation</button>
            <small className="hint">♪ Tap to enter with music</small>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
