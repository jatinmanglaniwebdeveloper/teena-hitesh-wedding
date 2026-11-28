import Gate from "@/components/Gate";
import Petals from "@/components/Petals";
import Dock from "@/components/Dock";
import Music from "@/components/Music";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Couple from "@/components/Couple";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Family from "@/components/Family";
import Finale from "@/components/Finale";
import Sparkles from "@/components/Sparkles";

const tape = "Teena ♥ Hitesh · 02 December 2026 · Jodhpur · ";

export default function Page() {
  return (
    <main>
      <Gate />
      <Sparkles />
      <Petals />
      <Music />
      <Dock />
      <Hero />
      <div className="ribbon" aria-hidden><div>{tape.repeat(8)}</div></div>
      <Countdown />
      <Couple />
      <Events />
      <Gallery />
      <Family />
      <Finale />
    </main>
  );
}
