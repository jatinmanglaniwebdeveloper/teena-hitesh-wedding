"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Title } from "./anim";
import { days, events } from "./data";
import { addToCalendar } from "./ics";

export default function Events() {
  const [d, setD] = useState(0);
  useEffect(() => {
    const now = Date.now();
    const i = days.findIndex((x) => new Date(`${x.date}T23:59:59+05:30`).getTime() >= now);
    setD(i === -1 ? days.length - 1 : i);
  }, []);
  const list = events.filter((e) => e.day === d);
  return (
    <section id="events" className="events">
      <p className="kicker">The celebrations</p>
      <Title cls="h2" a="Join us for every " b="moment" />
      <div className="tabs" role="tablist" aria-label="Wedding days">
        {days.map((x, i) => (
          <button key={x.date} role="tab" aria-selected={i === d} className={`tab${i === d ? " on" : ""}`} onClick={() => setD(i)}>
            {i === d && <motion.i layoutId="pill" className="pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <b>{x.num}</b><span>{x.mon} · {x.city}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={d} className="ev-list" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }}>
          <p className="wk">{days[d].wk}, {days[d].num} {days[d].mon} 2026</p>
          {list.map((e, n) => (
            <motion.article key={e.title} className="evc" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 + n * 0.14, ease: [0.16, 1, 0.3, 1] }} whileHover={{ y: -5 }}>
              <div className="evc-time"><b>{e.t}</b><span>{e.ap}</span></div>
              <div className="evc-body">
                <h3>{e.title}</h3>
                <p className="venue">{e.venue}</p>
                <p>{e.note}</p>
                <div className="acts">
                  <a href={e.map} target="_blank" rel="noopener noreferrer">Directions ↗</a>
                  <button onClick={() => addToCalendar(e.title, e.start, e.hrs, e.loc)}>Add to calendar</button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
