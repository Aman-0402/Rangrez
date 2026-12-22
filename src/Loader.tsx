import { useEffect, useState } from "react";
import { PLACE } from "./site";

const KEY = "rangrez-intro";

/** Once per visit, and not with reduced motion. `?intro` forces it. Nothing to download: all of it is drawn. */
function wantsIntro() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (new URLSearchParams(location.search).has("intro")) return true;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

const SKIRT = "M118 148 L142 148 C150 205 188 262 214 322 Q130 346 46 322 C72 262 110 205 118 148 Z";
const CHOLI = "M102 76 Q130 90 158 76 L184 108 L168 118 L156 106 L152 138 L108 138 L104 106 L92 118 L76 108 Z";

/** Opens the site like a boutique rack: a lehenga on a hanger takes three house dyes from the hem up, zari is stitched on, then the name. About 4.6 s. */
export default function Loader() {
  const [open, setOpen] = useState(wantsIntro);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("intro");
    return () => html.classList.remove("intro");
  }, [open]);

  if (!open) return null;
  return (
    <div className="intro-screen fixed inset-0 z-[100] text-white" role="status" aria-label={`Loading ${PLACE.name}`} onAnimationEnd={(e) => e.animationName === "rg-out" && close()}>
      <svg className="rg-dress" viewBox="0 0 260 360" aria-hidden>
        <defs>
          <clipPath id="rg-clip"><path d={CHOLI} /><path d={SKIRT} /></clipPath>
        </defs>
        <g fill="none" stroke="#e0b256" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M130 56 V46 Q130 36 140 36 Q150 34 148 24" />
          <path d="M92 84 L130 56 L168 84" />
        </g>
        <g clipPath="url(#rg-clip)">
          <rect width="260" height="360" fill="#eadfca" />
          <rect className="rg-wash rg-w1" width="260" height="360" fill="#1f4e79" />
          <rect className="rg-wash rg-w2" width="260" height="360" fill="#d98a0b" />
          <rect className="rg-wash rg-w3" width="260" height="360" fill="#a8264f" />
          <g stroke="#e0b256" strokeWidth="3" fill="none">
            <path className="rg-zari" pathLength="1" d="M52 310 Q130 334 208 310" />
            <path className="rg-zari rg-z2" pathLength="1" d="M58 298 Q130 320 202 298" />
            <path className="rg-zari rg-z3" pathLength="1" d="M106 132 H154" />
          </g>
          <g fill="#e0b256">
          <circle className="rg-dot" style={{ "--n": 0 } as React.CSSProperties} cx="130" cy="186" r="4" />
          <circle className="rg-dot" style={{ "--n": 1 } as React.CSSProperties} cx="112" cy="224" r="4" />
          <circle className="rg-dot" style={{ "--n": 2 } as React.CSSProperties} cx="148" cy="224" r="4" />
          <circle className="rg-dot" style={{ "--n": 3 } as React.CSSProperties} cx="94" cy="264" r="4" />
          <circle className="rg-dot" style={{ "--n": 4 } as React.CSSProperties} cx="130" cy="262" r="4" />
          <circle className="rg-dot" style={{ "--n": 5 } as React.CSSProperties} cx="166" cy="264" r="4" />
          <circle className="rg-dot" style={{ "--n": 6 } as React.CSSProperties} cx="130" cy="108" r="4" />
          </g>
        </g>
        <path d={CHOLI} fill="none" stroke="#e0b256" strokeWidth="2.5" />
        <path d={SKIRT} fill="none" stroke="#e0b256" strokeWidth="2.5" />
      </svg>
      <p className="rg-name" aria-hidden>{PLACE.name}</p>
      <p className="rg-tag" aria-hidden>Colours for every occasion</p>
      <button type="button" onClick={close} className="btn absolute right-4 top-4 border-white text-white">Skip</button>
    </div>
  );
}
