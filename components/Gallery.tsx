"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { photos } from "./data";
import { Title } from "./anim";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef(0);
  const step = (n: number) => setOpen((i) => (i === null ? i : (i + n + photos.length) % photos.length));

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <section id="gallery" className="gallery">
      <p className="kicker">Pre-wedding moments</p>
      <Title cls="h2" a="Little glimpses of " b="us" />
      <div className="masonry">
        {photos.map((p, i) => (
          <motion.figure key={p.src} className="tile" initial={{ opacity: 0, y: 60, scale: 0.92 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.9, delay: (i % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }} whileTap={{ scale: 0.97 }} onClick={() => setOpen(i)}>
            <Image src={`/photos/${p.src}.jpg`} alt={p.alt} width={p.w} height={p.h} sizes="(max-width:900px) 50vw, 33vw" style={{ width: "100%", height: "auto" }} />
            <figcaption>{p.alt}</figcaption>
          </motion.figure>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={photos[open].alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }}>
            <button className="lb-x" aria-label="Close" onClick={() => setOpen(null)}>×</button>
            <button className="lb-n l" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
            <button className="lb-n r" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
            <AnimatePresence mode="wait">
              <motion.div key={open} className="lb-img" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <Image src={`/photos/${photos[open].src}.jpg`} alt={photos[open].alt} fill sizes="100vw" style={{ objectFit: "contain" }} />
              </motion.div>
            </AnimatePresence>
            <p className="lb-cap">{photos[open].alt} · {open + 1}/{photos.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
