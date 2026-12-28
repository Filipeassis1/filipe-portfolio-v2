import CartoonAvatar from "./CartoonAvatar.jsx";
import ContactButton from "./ContactButton.jsx";
import Icon from "./Icon.jsx";
import RotatingPhrase from "./RotatingPhrase.jsx";
import SplitText from "./SplitText.jsx";
import useEnter from "./useEnter.js";

export default function HomeHero() {
  const [ref, enter] = useEnter({ onLoad: true });
  return (
    <section className="home-hero enter-group" aria-labelledby="home-title" ref={ref} {...enter}>
      <div className="home-hero__bar enter-soft">
        <p className="home-hero__signature">Filipe Assis</p>
        <img className="simple-team-mark" src="/assets/figma-simple-home/cruzeiro.svg" alt="Cruzeiro Esporte Clube" width="40" height="40" />
      </div>

      <p className="home-hero__role enter-soft">Product Designer e UX/UI Designer</p>

      <h1 id="home-title">
        <span className="home-hero__lead">
          <SplitText>Transformo</SplitText>{" "}
          <span className="hero-chip enter-soft"><CartoonAvatar className="hero-avatar" /></span>{" "}
          <SplitText start={1}>regras de negócio em interfaces claras,</SplitText>
        </span>{" "}
        <RotatingPhrase />
      </h1>

      {/* Not animated: this text can be the largest paint on phones. */}
      <div className="home-hero__foot">
        <dl className="home-hero__facts">
          <div><dt>Foco</dt><dd>Produtos B2B e SaaS, UX/UI e design systems</dd></div>
        </dl>
        <div className="home-actions">
          <ContactButton />
          <a className="home-button home-button--ghost" href="/filipe-assis-curriculo.pdf" target="_blank" rel="noopener noreferrer">
            <span>Currículo</span>
            <Icon name="file-text" size={20} className="home-button__icon" />
          </a>
        </div>
      </div>
    </section>
  );
}
