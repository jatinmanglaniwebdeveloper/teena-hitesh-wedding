"use client";
import { motion } from "motion/react";

const rise = { initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } };

export default function Invite() {
  return (
    <section id="invite" className="invite">
      <motion.article className="paper" {...rise}>
        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
        <p className="om" lang="hi">॥ श्री गणेशाय नमः ॥</p>
        <p className="shloka" lang="hi">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
        <span className="rule" />
        <p className="hosts">Mrs. Kajal &amp; Mr. Rajkumar Babani</p>
        <p className="req">request your glorious presence on the auspicious occasion of the <em>Wedding Ceremony</em> of their beloved daughter</p>
        <h2 className="pname">Teena Babani</h2>
        <small className="lineage">Grand D/o Shri Kishanchand Babani &amp; Smt. Mohini Devi</small>
        <span className="with">with</span>
        <h2 className="pname">Hitesh Harplani</h2>
        <small className="lineage">Grand S/o Late Smt. Jasoda &amp; Shri Bhagwan Das Harplani<br />S/o Mrs. Soniya &amp; Mr. Raju Harplani · R/o Jodhpur (Raj.)</small>
      </motion.article>
    </section>
  );
}
