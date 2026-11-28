"use client";
import Image from "next/image";
import { motion } from "motion/react";

const E = [0.16, 1, 0.3, 1] as const;
const vw = { once: true, margin: "-80px" };
const rise = (d = 0, x = 0) => ({ initial: { opacity: 0, y: 40, x }, whileInView: { opacity: 1, y: 0, x: 0 }, viewport: vw, transition: { duration: 1.1, delay: d, ease: E } });

export default function Couple() {
  return (
    <section id="couple" className="couple">
      <motion.p className="deva" lang="hi" {...rise()}>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</motion.p>
      <motion.p className="kicker" {...rise(0.05)}>Mrs. Kajal &amp; Mr. Rajkumar Babani request your glorious presence on the auspicious occasion of the wedding ceremony of their beloved daughter</motion.p>
      <div className="duo">
        <motion.div className="person" {...rise(0.1, -70)}>
          <h2 className="pn">Teena Babani</h2>
          <span className="tag">The Bride · Agra</span>
          <p>Daughter of Mrs. Kajal &amp; Mr. Rajkumar Babani</p>
          <small>Granddaughter of Shri Kishanchand Babani &amp; Smt. Mohini Devi</small>
        </motion.div>
        <motion.div className="portrait" initial={{ opacity: 0, scale: 0.55, rotate: -25 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={vw} transition={{ duration: 1.3, delay: 0.2, ease: E }}>
          <div className="ring"><Image src="/photos/arch1.jpg" alt="Teena and Hitesh under a carved arch" fill sizes="260px" style={{ objectPosition: "50% 45%" }} /></div>
          <motion.span className="heart" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={vw} transition={{ type: "spring", delay: 1, stiffness: 260, damping: 12 }}>♥</motion.span>
        </motion.div>
        <motion.div className="person" {...rise(0.3, 70)}>
          <h2 className="pn">Hitesh Harplani</h2>
          <span className="tag">The Groom · Jodhpur</span>
          <p>Son of Mrs. Soniya &amp; Mr. Raju Harplani</p>
          <small>Grandson of Late Smt. Jasoda &amp; Shri Bhagwan Das Harplani</small>
        </motion.div>
      </div>
    </section>
  );
}
