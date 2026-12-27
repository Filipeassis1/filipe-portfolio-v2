import CartoonAvatar from "./CartoonAvatar.jsx";
import CopyEmailButton from "./CopyEmailButton.jsx";
import Icon from "./Icon.jsx";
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
        <SplitText>Transformo</SplitText>{" "}
        <span className="hero-chip enter-soft"><CartoonAvatar className="hero-avatar" /></span>{" "}
        <SplitText start={1}>regras de negócio em interfaces claras,</SplitText>{" "}
        <span className="home-hero__quiet">
          <SplitText start={7}>do requisito ao</SplitText>{" "}
          {/* Figma component mark, kept on the same line as the word it labels. */}
          <span className="home-hero__keep">
            <span className="hero-chip hero-chip--mark enter-soft" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l4.6 4.6L12 10.2 7.4 5.6zM12 13.8l4.6 4.6L12 23l-4.6-4.6zM5.6 7.4l4.6 4.6-4.6 4.6L1 12zM18.4 7.4L23 12l-4.6 4.6-4.6-4.6z" /></svg>
            </span>{" "}
            <SplitText start={10}>design</SplitText>
          </span>{" "}
          <SplitText start={11}>system, com um pé no código.</SplitText>
        </span>
      </h1>

      {/* Not animated: this text can be the largest paint on phones. */}
      <div className="home-hero__foot">
        <dl className="home-hero__facts">
          <div><dt>Foco</dt><dd>Produtos B2B e SaaS, UX/UI e design systems</dd></div>
        </dl>
        <div className="home-actions">
          <CopyEmailButton className="home-button home-button--primary" />
          <a className="home-button home-button--ghost" href="/filipe-assis-curriculo.pdf" target="_blank" rel="noopener noreferrer">
            <span>Currículo</span>
            <Icon name="file-text" size={20} className="home-button__icon" />
          </a>
        </div>
      </div>
    </section>
  );
}
