"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Split } from "./anim";

const up = (d: number) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease: [0.16, 1, 0.3, 1] as const } });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  return (
    <section id="home" ref={ref} className="hero">
      <div className="hero-copy">
        <motion.p className="kicker" {...up(0.2)}>The wedding of</motion.p>
        <h1 className="names" aria-label="Teena and Hitesh">
          <span className="n1"><Split text="Teena" delay={0.35} step={0.09} /></span>
          <span className="n2"><em className="amp">&amp;</em><Split text="Hitesh" delay={0.85} step={0.09} /></span>
        </h1>
        <motion.p className="lede" {...up(1.3)}>Two families, two cities, one forever. Join us in celebrating the wedding of <b>Teena Babani</b> &amp; <b>Hitesh Harplani</b>.</motion.p>
        <motion.div className="meta" {...up(1.45)}>
          <span><b>02 Dec 2026</b>Wednesday, 7:00 PM</span>
          <span><b>Jodhpur</b>Resort Garden</span>
        </motion.div>
        <motion.div className="cta-row" {...up(1.6)}>
          <a className="btn" href="#events">View celebrations</a>
          <a className="btn line" href="#gallery">See our photos</a>
        </motion.div>
      </div>

      <div className="hero-art">
        <motion.div className="frame big" style={{ y: y1 }} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}>
          <i className="gold" />
          <div className="ph">
            <Image src="/photos/sunset.jpg" alt="Teena and Hitesh hand in hand at golden hour" fill priority sizes="(max-width:900px) 70vw, 440px" style={{ objectPosition: "50% 55%" }} />
            <i className="shine" />
          </div>
        </motion.div>
        <motion.div className="round" style={{ y: y2 }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 1, type: "spring" }}>
          <Image src="/photos/close.jpg" alt="Forehead to forehead" fill sizes="180px" style={{ objectPosition: "40% 30%" }} />
        </motion.div>
        <svg className="stamp" viewBox="0 0 200 200" aria-hidden>
          <defs><path id="circ" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
          <text><textPath href="#circ">SAVE THE DATE • 02 DECEMBER 2026 • JODHPUR •</textPath></text>
          <text x="100" y="112" textAnchor="middle" className="stamp-c">♥</text>
        </svg>
      </div>
    </section>
  );
}
