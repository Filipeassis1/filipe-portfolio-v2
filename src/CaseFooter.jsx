import CopyEmailButton from "./CopyEmailButton.jsx";
import SelectionFrame from "./SelectionFrame.jsx";
import Icon from "./Icon.jsx";
import { CaseLabel, coverProps } from "./CaseLayout.jsx";
import { cases } from "./caseData.js";

export default function CaseFooter({ current }) {
  const next = cases[(cases.findIndex((item) => item.id === current) + 1) % cases.length];

  return (
    <footer className="case-end">
      <a className="next-case" href={next.href}>
        <span className="next-case__copy">
          <CaseLabel>Próximo projeto</CaseLabel>
          <span className="next-case__title">{next.title} <Icon name="arrow-right" size={28} className="next-case__arrow" /></span>
          <span className="next-case__tags">{next.tags}</span>
        </span>
        <span className="next-case__cover">
          <span className="next-case__media">
            <img {...coverProps(next.cover, next.width, next.height, 50)} fetchPriority="auto" loading="lazy" alt="" width={next.width} height={next.height} />
          </span>
          <SelectionFrame />
        </span>
      </a>
      <div className="case-contact">
        <p>Tem um produto com regras difíceis de explicar? Vamos conversar.</p>
        <div className="case-contact__actions">
          <CopyEmailButton />
          <a className="home-button home-button--ghost" href="https://www.linkedin.com/in/filipe-assis-2040741a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
