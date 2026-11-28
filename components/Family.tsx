"use client";
import { motion } from "motion/react";
import { family } from "./data";
import { Title } from "./anim";

export default function Family() {
  return (
    <section id="family" className="family">
      <p className="kicker">With love &amp; blessings</p>
      <Title cls="h2" a="Our " b="family" />
      <div className="fam-grid">
        {family.map((f, i) => (
          <motion.div key={f.title} className="fam" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: i * 0.12 }}>
            <h3>{f.title}</h3>
            {f.names.map((n) => <p key={n}>{n}</p>)}
          </motion.div>
        ))}
      </div>
      <p className="kids">Desire of children: <b>Manshu &amp; Daksh</b><br /><span>“Please join us with unlimited fun &amp; enjoyment at our Bua wedding.”</span></p>
    </section>
  );
}
