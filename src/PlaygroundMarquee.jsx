import { useEffect, useRef, useState } from "react";
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { RevealItem } from "./Reveal.jsx";

// Figma 481:13272. Each exported screen is a portfolio image, not a live UI.
const screens = [
  { name: "assistant", alt: "Assistente de voz com busca em andamento", width: 208 },
  { name: "grape", alt: "Grape, gestão de mesas", width: 208 },
  { name: "curls", alt: "Loja de cosméticos, cuidados para cachos", width: 508 },
  { name: "payment", alt: "Assistente de compras, pagamento aprovado e acompanhamento da entrega", width: 208 }
];

// One group is 1196px: 1132px of artwork + 4 gaps of 16px (the last gap is the seam).
// Every screen is cropped to the same height; widths keep the 1132px artwork total.
const SCREEN_HEIGHT = 364;
const CYCLE = 1196;
const DRIFT = -36; // px per second
const wrap = (value) => ((value % CYCLE) - CYCLE) % CYCLE;

export default function PlaygroundMarquee() {
  const viewport = useRef(null);
  const [copies, setCopies] = useState(3);
  const [hint, setHint] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();
  const offset = useMotionValue(0);
  const x = useTransform(offset, wrap);
  const live = useRef({ drag: false, paused: false, visible: false, velocity: DRIFT, lastX: 0, lastT: 0 });
  const hintX = useSpring(0, { stiffness: 500, damping: 40 });
  const hintY = useSpring(0, { stiffness: 500, damping: 40 });

  useEffect(() => {
    const node = viewport.current;
    const size = new ResizeObserver(([entry]) => setCopies(Math.ceil(entry.contentRect.width / CYCLE) + 2));
    const seen = new IntersectionObserver(([entry]) => { live.current.visible = entry.isIntersecting; });
    size.observe(node);
    seen.observe(node);
    return () => { size.disconnect(); seen.disconnect(); };
  }, []);

  useAnimationFrame((_, delta) => {
    const s = live.current;
    if (reduced || s.drag || !s.visible) return;
    // A throw decays towards the resting speed: the slow drift, or zero while paused.
    const rest = s.paused ? 0 : DRIFT;
    s.velocity += (rest - s.velocity) * Math.min(1, delta / 350);
    if (Math.abs(s.velocity) > 0.5) offset.set(offset.get() + (s.velocity * Math.min(delta, 50)) / 1000);
  });

  function down(event) {
    if (reduced || event.button !== 0) return;
    viewport.current.setPointerCapture(event.pointerId);
    Object.assign(live.current, { drag: true, velocity: 0, lastX: event.clientX, lastT: performance.now() });
    setDragging(true);
  }
  function move(event) {
    const box = viewport.current.getBoundingClientRect();
    hintX.set(event.clientX - box.left);
    hintY.set(event.clientY - box.top);
    const s = live.current;
    if (!s.drag) return;
    const now = performance.now();
    const dx = event.clientX - s.lastX;
    if (now > s.lastT) s.velocity = s.velocity * 0.6 + ((dx / (now - s.lastT)) * 1000) * 0.4;
    offset.set(offset.get() + dx);
    s.lastX = event.clientX;
    s.lastT = now;
  }
  function up() {
    const s = live.current;
    if (!s.drag) return;
    s.drag = false;
    if (performance.now() - s.lastT > 80) s.velocity = 0;
    s.velocity = Math.max(-2400, Math.min(2400, s.velocity));
    setDragging(false);
  }
  function enter(event) {
    if (event.pointerType !== "mouse") return;
    const box = viewport.current.getBoundingClientRect();
    hintX.jump(event.clientX - box.left);
    hintY.jump(event.clientY - box.top);
    live.current.paused = true;
    setHint(true);
  }
  function leave() {
    live.current.paused = viewport.current.matches(":focus-visible");
    setHint(false);
  }
  function key(event) {
    const step = { ArrowLeft: 224, ArrowRight: -224 }[event.key];
    if (!step || reduced) return;
    event.preventDefault();
    animate(offset, offset.get() + step, { duration: 0.35, ease: [0.23, 1, 0.32, 1] });
  }

  return (
    <RevealItem as="section" className="playground-marquee" aria-label="Telas de outros trabalhos">
      <div
        className={`playground-marquee__viewport${dragging ? " is-dragging" : ""}`}
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="Galeria de telas. Use as setas para navegar."
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onFocus={() => { live.current.paused = viewport.current.matches(":focus-visible"); }}
        onBlur={() => { live.current.paused = false; }}
        onKeyDown={key}
      >
        <motion.div className="playground-marquee__track" style={reduced ? undefined : { x }}>
          {Array.from({ length: copies }, (_, copy) => (
            <div className="playground-marquee__group" key={copy} aria-hidden={copy > 0 ? true : undefined}>
              {screens.map((screen) => (
                <img
                  key={screen.name}
                  src={`/assets/playground-marquee/${screen.name}.webp`}
                  alt={copy === 0 ? screen.alt : ""}
                  width={screen.width}
                  height={SCREEN_HEIGHT}
                  style={{ width: screen.width, height: SCREEN_HEIGHT }}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              ))}
            </div>
          ))}
        </motion.div>
      </div>
      {!reduced && (
        <motion.span className={`drag-hint${hint && !dragging ? " is-visible" : ""}`} style={{ x: hintX, y: hintY }} aria-hidden="true">
          <span>Arraste</span>
        </motion.span>
      )}
    </RevealItem>
  );
}
