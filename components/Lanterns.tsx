import type { CSSProperties } from "react";

const items = [
  { l: 6, h: 70, s: 54, d: 5.2, o: 0 }, { l: 20, h: 64, s: 40, d: 6.4, o: -1.2 }, { l: 36, h: 52, s: 36, d: 5.8, o: -2.4 },
  { l: 64, h: 52, s: 36, d: 6.1, o: -0.6 }, { l: 80, h: 46, s: 40, d: 5.5, o: -1.8 }, { l: 94, h: 70, s: 54, d: 6.8, o: -3 },
];

/** Hanging jharokha lanterns, inspired by the invitation card. Pure CSS swing. */
export default function Lanterns() {
  return (
    <div className="lanterns" aria-hidden>
      {items.map((n, i) => (
        <div key={i} className="hang" style={{ left: `${n.l}%`, animationDuration: `${n.d}s`, animationDelay: `${n.o}s`, "--s": `${n.s}px` } as CSSProperties}>
          <i className="chain" style={{ height: n.h }} />
          <svg viewBox="0 0 60 92" className="lamp">
            <defs>
              <linearGradient id={`g${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset=".55" stopColor="#f0a93a" /><stop offset="1" stopColor="#b8571c" /></linearGradient>
            </defs>
            <path d="M30 2v10M18 14h24l-4-8H22z" fill="#d9a94f" />
            <path d="M12 22Q30 8 48 22V70Q30 82 12 70Z" fill={`url(#g${i})`} stroke="#f3d58b" strokeWidth="1.5" />
            <path d="M22 28Q30 22 38 28V64Q30 69 22 64Z" fill="none" stroke="#7a2a12" strokeOpacity=".55" strokeWidth="1.4" />
            <path d="M30 24v42M12 46h36" stroke="#7a2a12" strokeOpacity=".3" />
            <path d="M14 74h32l-4 8H18zM30 82v8" fill="#d9a94f" stroke="#d9a94f" strokeWidth="2" />
          </svg>
        </div>
      ))}
    </div>
  );
}
