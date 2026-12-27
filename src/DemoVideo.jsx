import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

// Muted loop that plays only while visible, with a pause button. Reduced motion starts paused.
export default function DemoVideo({ src, poster, label, className = "" }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const userPaused = useRef(false);
  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let disposed = false;
    // Safari needs the native muted/inline flags before the first play attempt.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    const resume = () => {
      if (disposed || !visible || document.hidden || userPaused.current || motion.matches) return;
      video.play().catch(() => { if (!disposed) setPlaying(false); });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) resume(); else video.pause();
    }, { threshold: 0 });
    const onVisibility = () => { if (document.hidden) video.pause(); else resume(); };
    const onMotionChange = () => { if (motion.matches) video.pause(); else resume(); };
    video.addEventListener("canplay", resume);
    document.addEventListener("visibilitychange", onVisibility);
    // Retry blocked mobile autoplay on the next user gesture; manual pause wins.
    document.addEventListener("pointerup", resume);
    motion.addEventListener("change", onMotionChange);
    observer.observe(video);
    return () => {
      disposed = true;
      observer.disconnect();
      video.removeEventListener("canplay", resume);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("pointerup", resume);
      motion.removeEventListener("change", onMotionChange);
      video.pause();
    };
  }, []);
  function toggle() {
    const video = ref.current;
    if (video.paused) {
      userPaused.current = false;
      video.muted = true;
      video.play().catch(() => setPlaying(false));
    } else { userPaused.current = true; video.pause(); }
  }
  return <div className={`demo-video ${className}`}>
    <video ref={ref} src={src} poster={poster} loop muted playsInline preload="none" aria-label={label} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
    {failed ? <p className="demo-video__error">Vídeo indisponível. <a href={src}>Abrir arquivo</a></p> : <button type="button" className="demo-video__toggle" onClick={toggle} aria-label={`${playing ? "Pausar" : "Reproduzir"} ${label}`} aria-pressed={playing}><Icon name={playing ? "pause" : "play"} size={18} /></button>}
  </div>;
}
