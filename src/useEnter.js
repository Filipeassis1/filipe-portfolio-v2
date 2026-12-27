import { useEffect, useRef, useState } from "react";
import { curtainDelay } from "./PageCurtain.jsx";

const matches = (query) => window.matchMedia(query).matches;

// Turns true once, when the element should enter. Opening content plays as soon as the page
// curtain lifts; sections play on scroll. Reduced motion and touch sections start visible.
export default function useEnter({ onLoad = false } = {}) {
  const ref = useRef(null);
  const [state, setState] = useState(() => ({
    entered: matches("(prefers-reduced-motion: reduce)") || (!onLoad && matches("(max-width: 760px), (hover: none)")),
    delay: 0
  }));

  useEffect(() => {
    if (state.entered) return undefined;
    const enter = () => setState({ entered: true, delay: curtainDelay() });
    if (onLoad) {
      const frame = requestAnimationFrame(enter);
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      enter();
    }, { rootMargin: "0px 0px -10% 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [onLoad, state.entered]);

  return [ref, { "data-entered": state.entered, style: { "--enter-delay": `${state.delay}s` } }];
}
