import { useEffect, useState } from "react";
import ContactButton from "./ContactButton.jsx";

const SHOW_AFTER = 420;

// Floating bar: appears after the page header leaves. On phones it steps aside while reading down.
export default function SiteNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    // Opening a link such as /#sobre lands below the hero before this listener exists.
    setVisible(last > SHOW_AFTER);
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6 && y > SHOW_AFTER) return;
      const readingDown = y > last && window.matchMedia("(max-width: 760px)").matches;
      setVisible(y > SHOW_AFTER && !readingDown);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`site-nav${visible ? " is-visible" : ""}`} aria-label="Navegação principal" inert={!visible}>
      <a className="site-nav__link" href="/#projetos">Projetos</a>
      <a className="site-nav__link" href="/#sobre">Sobre</a>
      <ContactButton />
    </nav>
  );
}
