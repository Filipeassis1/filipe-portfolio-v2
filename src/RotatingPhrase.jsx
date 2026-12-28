import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Icon from "./Icon.jsx";

const HOLD_MS = 3600;

// Figma component mark: each diamond is its own path, so they can split apart and snap back.
function SystemMark() {
  return (
    <svg className="mark-system" viewBox="0 0 24 24" fill="currentColor">
      <path style={{ "--dx": 0, "--dy": -1 }} d="M12 1l4.6 4.6L12 10.2 7.4 5.6z" />
      <path style={{ "--dx": 1, "--dy": 0 }} d="M18.4 7.4L23 12l-4.6 4.6-4.6-4.6z" />
      <path style={{ "--dx": 0, "--dy": 1 }} d="M12 13.8l4.6 4.6L12 23l-4.6-4.6z" />
      <path style={{ "--dx": -1, "--dy": 0 }} d="M5.6 7.4l4.6 4.6-4.6 4.6L1 12z" />
    </svg>
  );
}

// Phosphor "code", split into its three strokes so the brackets can open.
function CodeMark() {
  return (
    <svg className="mark-code" viewBox="0 0 256 256" fill="currentColor">
      <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Z" />
      <path d="M245.12,121.85l-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29Z" />
      <path d="M162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z" />
    </svg>
  );
}

// The mark sits before the word it stands for and never wraps away from it.
const phrases = [
  { before: "do requisito ao", mark: <SystemMark />, word: "design", after: "system." },
  { before: "do requisito ao", mark: <CodeMark />, word: "código." },
  { before: "da", mark: <Icon name="magnifying-glass" className="mark-search" />, word: "pesquisa", after: "ao protótipo." },
  { before: "da pesquisa à", mark: <Icon name="flag" className="mark-flag" />, word: "entrega." }
];

export default function RotatingPhrase() {
  const [{ active, previous }, setTurn] = useState({ active: 0, previous: -1 });
  const ref = useRef(null);
  const paused = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(ref.current);
    const timer = setInterval(() => {
      if (paused.current || !visible || document.hidden) return;
      setTurn((turn) => ({ active: (turn.active + 1) % phrases.length, previous: turn.active }));
    }, HOLD_MS);
    return () => { clearInterval(timer); observer.disconnect(); };
  }, [reduced]);

  return (
    <span className="home-hero__quiet enter-soft">
      {/* Screen readers get one stable sentence; the rotation is visual only. */}
      <span className="visually-hidden">da pesquisa e do requisito ao design system e ao código.</span>
      <span
        className="phrase-stack"
        aria-hidden="true"
        ref={ref}
        onPointerEnter={(event) => { paused.current = event.pointerType === "mouse"; }}
        onPointerLeave={() => { paused.current = false; }}
      >
        {phrases.map(({ before, mark, word, after }, index) => (
          <span
            key={`${before} ${word}`}
            className={`phrase${index === active ? " is-active" : ""}${index === previous ? " is-leaving" : ""}`}
          >
            {before}{" "}
            <span className="home-hero__keep"><span className="hero-chip hero-chip--mark">{mark}</span> {word}</span>
            {after && ` ${after}`}
          </span>
        ))}
      </span>
    </span>
  );
}
