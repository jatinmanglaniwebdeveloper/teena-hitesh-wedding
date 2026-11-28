"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { contact, events } from "./data";
import { Title, burst } from "./anim";
import { addToCalendar } from "./ics";

const wedding = events[events.length - 1];
const text = "You are invited to the wedding of Teena & Hitesh, 2 December 2026, Jodhpur.";

export default function Finale() {
  const [note, setNote] = useState("");
  const share = async () => {
    const url = location.href;
    if (navigator.share) { try { await navigator.share({ title: "Teena & Hitesh", text, url }); } catch {} return; }
    try { await navigator.clipboard.writeText(url); setNote("Link copied ♥"); } catch { setNote("Copy the link from the address bar"); }
  };
  return (
    <section id="finale" className="finale">
      <motion.div className="fin-in" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} onViewportEnter={() => [0, 400, 800].forEach((t, i) => setTimeout(() => burst(innerWidth * (0.2 + i * 0.3), innerHeight * 0.4, 45), t))}>
        <div className="mono" aria-hidden><span>T</span><i>♥</i><span>H</span></div>
        <p className="kicker light">We can&apos;t wait to celebrate with you</p>
        <Title cls="fin-h" a="See you at the " b="wedding" />
        <p className="fin-p">02 December 2026 · 7:00 PM · Jodhpur Resort Garden, Pal Chopansi, Bypass Road, Jodhpur</p>
        <div className="cta-row">
          <button className="btn gold" onClick={() => addToCalendar(wedding.title, wedding.start, wedding.hrs, wedding.loc)}>Add to calendar</button>
          <a className="btn line-l" href={wedding.map} target="_blank" rel="noopener noreferrer">Get directions</a>
          <button className="btn line-l" onClick={share}>Share invitation</button>
          <a className="btn line-l" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        <p className="note" aria-live="polite">{note}</p>
        <div className="contact">
          <p>A cordial invitation from <b>Rajkumar Babani</b></p>
          <p>{contact.address}</p>
          <p>{contact.phones.map(([label, tel]) => <a key={tel} href={`tel:+91${tel}`}>{label}</a>)}</p>
        </div>
      </motion.div>
      <footer>Teena &amp; Hitesh · 02.12.2026</footer>
    </section>
  );
}
