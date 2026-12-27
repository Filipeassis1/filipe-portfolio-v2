import { useLayoutEffect, useRef, useState } from "react";

// Decorative selection frame for a featured cover. Place it as a sibling of the clipped
// image wrapper inside a position: relative parent, so the handles are not cut by overflow.
export default function SelectionFrame() {
  const ref = useRef(null);
  const [label, setLabel] = useState("");

  useLayoutEffect(() => {
    const target = ref.current?.parentElement;
    if (!target) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setLabel(`${Math.round(width)} × ${Math.round(height)}`);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="selection-frame" aria-hidden="true" ref={ref}>
      <span className="selection-frame__handle selection-frame__handle--tl" />
      <span className="selection-frame__handle selection-frame__handle--tr" />
      <span className="selection-frame__handle selection-frame__handle--bl" />
      <span className="selection-frame__handle selection-frame__handle--br" />
      <span className="selection-frame__label">{label}</span>
    </span>
  );
}
