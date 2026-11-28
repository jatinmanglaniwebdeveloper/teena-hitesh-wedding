"use client";
import { useEffect, useState } from "react";
import { useScroll, useSpring, motion } from "motion/react";

const links = [["home", "Home"], ["couple", "Couple"], ["events", "Events"], ["gallery", "Photos"], ["family", "Family"]];

export default function Dock() {
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <nav className="dock" aria-label="Sections">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>)}
      </nav>
    </>
  );
}
