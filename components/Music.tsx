"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Background music.
 * - Agar public/music/wedding.mp3 rakh doge to wahi chalega (loop).
 * - Nahi to peaceful wedding-style music (bansuri melody raag Yaman me + tanpura + pad + chimes) live generate hota hai.
 * Sirf corner wale button click par on/off hota hai.
 */
const FILE = "/music/wedding.mp3";
const SA = 130.81; // C3
const YAMAN = [0, 2, 4, 6, 7, 9, 11];
const hz = (semi: number) => SA * Math.pow(2, semi / 12);

type Engine = { play: () => void; pause: () => void; destroy: () => void };

// raag Yaman phrases: [scale index (0=Sa … 7=Sa', -1=Ni), beats]
const PHRASES: [number, number][][] = [
  [[-1, 1], [1, 1], [2, 2], [1, 1], [2, 1], [3, 1], [4, 3]],
  [[4, 1], [3, 1], [2, 1], [1, 1], [2, 2], [0, 3]],
  [[2, 1], [3, 1], [4, 1], [5, 1], [4, 2], [3, 1], [2, 1], [1, 1], [2, 3]],
  [[4, 1], [5, 1], [6, 1], [7, 3], [6, 1], [5, 1], [4, 2], [2, 3]],
  [[-1, 1], [0, 1], [1, 1], [2, 3], [1, 1], [0, 5]],
];
const semiOf = (i: number) => YAMAN[((i % 7) + 7) % 7] + 12 * Math.floor(i / 7);

function createEngine(): Engine {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC();
  const BEAT = 0.95;

  const master = ctx.createGain();
  master.gain.value = 0;
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 3600;

  // hall-style reverb (generated impulse)
  const len = Math.floor(ctx.sampleRate * 3.2);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  const verb = ctx.createConvolver();
  verb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  tone.connect(master);
  tone.connect(verb);
  verb.connect(wet);
  wet.connect(master);
  master.connect(ctx.destination);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  // tanpura-like pluck
  const pluck = (f: number, when: number, vol: number, dur: number) => {
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const o3 = ctx.createOscillator();
    o1.type = "triangle";
    o2.type = "sine";
    o3.type = "sine";
    o1.frequency.value = f;
    o2.frequency.value = f * 2;
    o3.frequency.value = f * 3;
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();
    g2.gain.value = 0.3;
    g3.gain.value = 0.12;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o1.connect(g);
    o2.connect(g2).connect(g);
    o3.connect(g3).connect(g);
    g.connect(tone);
    [o1, o2, o3].forEach((o) => { o.start(when); o.stop(when + dur + 0.1); });
  };

  // bansuri-like flute: soft attack, vibrato, meend (glide), breath
  const flute = (f: number, prev: number, when: number, dur: number, vol: number) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + 0.2);
    g.gain.setValueAtTime(vol, when + Math.max(0.25, dur - 0.15));
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.45);
    g.connect(tone);

    const lfo = ctx.createOscillator();
    const lg = ctx.createGain();
    lfo.frequency.value = 5.1;
    lg.gain.setValueAtTime(0, when);
    lg.gain.linearRampToValueAtTime(9, when + dur * 0.7);
    lfo.connect(lg);

    const layers: [OscillatorType, number, number][] = [["sine", 1, 1], ["triangle", 1, 0.14], ["sine", 2, 0.07]];
    const oscs = layers.map(([type, mult, amp]) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(prev * mult, when);
      o.frequency.setTargetAtTime(f * mult, when, 0.07);
      const og = ctx.createGain();
      og.gain.value = amp;
      lg.connect(o.detune);
      o.connect(og).connect(g);
      o.start(when);
      o.stop(when + dur + 0.6);
      return o;
    });
    lfo.start(when);
    lfo.stop(when + dur + 0.6);

    const n = ctx.createBufferSource();
    n.buffer = noise;
    n.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = f * 2;
    bp.Q.value = 1.2;
    const ng = ctx.createGain();
    ng.gain.value = 0.12;
    n.connect(bp).connect(ng).connect(g);
    n.start(when);
    n.stop(when + dur + 0.6);
    return oscs;
  };

  // soft temple-bell / chime
  const bell = (f: number, when: number, vol: number) => {
    [[1, 1], [2.01, 0.3], [3.5, 0.12]].forEach(([m, a]) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f * m;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(vol * a, when + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 5);
      o.connect(g).connect(tone);
      o.start(when);
      o.stop(when + 5.1);
    });
  };

  // soft pad: Sa + Pa + Ga, slow breathing
  const padNodes: OscillatorNode[] = [];
  const padGain = ctx.createGain();
  padGain.gain.value = 0.045;
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.06;
  lfoGain.gain.value = 0.02;
  lfo.connect(lfoGain).connect(padGain.gain);
  padGain.connect(tone);
  [0, 7, 16].forEach((s) => {
    [-4, 4].forEach((cents) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = hz(s + 12);
      o.detune.value = cents;
      o.connect(padGain);
      padNodes.push(o);
    });
  });

  let started = false;
  let timers: ReturnType<typeof setTimeout>[] = [];
  let pauseTimer: ReturnType<typeof setTimeout> | undefined;
  let alive = true;

  const start = () => {
    started = true;
    padNodes.forEach((o) => o.start());
    lfo.start();
    const drone = [hz(-5), hz(0), hz(0), hz(-12)];
    let di = 0;
    let dt = ctx.currentTime + 0.2;
    let mt = ctx.currentTime + 5; // flute enters after a short drone intro
    let bt = ctx.currentTime + 8;
    let prevF = hz(12);
    let queue: [number | null, number][] = [];
    let lastPhrase = -1;
    const tick = () => {
      if (!alive) return;
      const horizon = ctx.currentTime + 2.5;
      while (dt < horizon) {
        pluck(drone[di % 4], dt, 0.085, 6);
        dt += di % 4 === 3 ? 2.2 : 1.7;
        di++;
      }
      while (mt < horizon) {
        if (!queue.length) {
          let k = Math.floor(Math.random() * PHRASES.length);
          if (k === lastPhrase) k = (k + 1) % PHRASES.length;
          lastPhrase = k;
          queue = [...PHRASES[k], [null, 2 + Math.floor(Math.random() * 3)]];
        }
        const [idx, beats] = queue.shift()!;
        const d = beats * BEAT;
        if (idx !== null) {
          const f = hz(semiOf(idx) + 12);
          flute(f, prevF, mt, d * 0.97, 0.15);
          prevF = f;
        }
        mt += d;
      }
      while (bt < horizon) {
        bell(hz(semiOf(4 + Math.floor(Math.random() * 5)) + 24), bt, 0.03);
        bt += 6 + Math.random() * 6;
      }
      timers.push(setTimeout(tick, 500));
    };
    tick();
  };

  return {
    play() {
      if (!alive) return;
      if (pauseTimer) clearTimeout(pauseTimer);
      ctx.resume();
      if (!started) start();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 3);
    },
    pause() {
      if (!alive) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      pauseTimer = setTimeout(() => ctx.suspend(), 1100);
    },
    destroy() {
      alive = false;
      timers.forEach(clearTimeout);
      timers = [];
      if (pauseTimer) clearTimeout(pauseTimer);
      ctx.close();
    },
  };
}

const fadeTimers = new WeakMap<HTMLAudioElement, ReturnType<typeof setInterval>>();
function fade(a: HTMLAudioElement, to: number, done?: () => void) {
  clearInterval(fadeTimers.get(a));
  const t = setInterval(() => {
    const d = to - a.volume;
    if (Math.abs(d) < 0.03) { a.volume = to; clearInterval(t); done?.(); }
    else a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(d) * 0.03));
  }, 100);
  fadeTimers.set(a, t);
}

export default function Music() {
  const [on, setOn] = useState(false);
  const engine = useRef<Engine | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const hasFile = useRef(false);
  const userChoice = useRef<"on" | "off" | null>(null);

  const play = () => {
    if (hasFile.current) {
      if (!audio.current) {
        audio.current = new Audio(FILE);
        audio.current.loop = true;
      }
      const a = audio.current;
      a.volume = 0;
      a.play().catch(() => {});
      fade(a, 0.6);
    } else {
      if (!engine.current) engine.current = createEngine();
      engine.current.play();
    }
    setOn(true);
  };
  const pause = () => {
    const a = audio.current;
    if (a) { fade(a, 0, () => a.pause()); }
    engine.current?.pause();
    setOn(false);
  };

  useEffect(() => {
    fetch(FILE, { method: "HEAD" })
      .then((r) => { hasFile.current = r.ok && (r.headers.get("content-type") || "").startsWith("audio"); })
      .catch(() => {});

    return () => {
      audio.current?.pause();
      engine.current?.destroy();
      engine.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const h = () => { if (userChoice.current !== "off") play(); };
    window.addEventListener("wedding:enter", h);
    return () => window.removeEventListener("wedding:enter", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      type="button"
      data-music
      className={`music${on ? " on" : ""}`}
      aria-label={on ? "Music band karo" : "Music chalao"}
      aria-pressed={on}
      onClick={() => {
        if (on) { userChoice.current = "off"; pause(); }
        else { userChoice.current = "on"; play(); }
      }}
    >
      <span className="eq" aria-hidden><i /><i /><i /><i /></span>
      <span className="music-tip">{on ? "Music on" : "Tap for music ♪"}</span>
    </button>
  );
}