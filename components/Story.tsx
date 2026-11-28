"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const text = "Two cities, two families, one beautiful story. From the lanes of Agra to the golden glow of Jodhpur, Teena and Hitesh found their forever. With your blessings, we begin it together.";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.15, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const { scrollYProgress: q } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(q, [0, 1], [120, -160]);
  const yB = useTransform(q, [0, 1], [200, -80]);
  const words = text.split(" ");
  return (
    <section id="story" ref={ref} className="story">
      <motion.figure className="snap s1" style={{ y: yA }}><Image src="/photos/auto.jpg" alt="Teena and Hitesh with a vintage rickshaw" fill sizes="260px" /></motion.figure>
      <motion.figure className="snap s2" style={{ y: yB }}><Image src="/photos/bike2.jpg" alt="Dancing beside the bike" fill sizes="260px" /></motion.figure>
      <p className="eyebrow">Our story</p>
      <p className="story-text">{words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={p} />)}</p>
    </section>
  );
}
