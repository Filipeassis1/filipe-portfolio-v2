import Icon from "./Icon.jsx";
import SplitText from "./SplitText.jsx";
import useEnter from "./useEnter.js";
import "./case.css";

// Shared building blocks: every case uses the same 1200px frame, opening, section head and facts row.
const labelIcons = {
  "Contexto": "compass",
  "Desafio": "target",
  "Processo": "list-checks",
  "Pesquisa": "magnifying-glass",
  "Arquitetura": "tree-structure",
  "Estrutura": "layout",
  "Fluxo da OS": "flow-arrow",
  "Diagnóstico": "watch",
  "Decisões": "signpost",
  "Interface": "browser",
  "Design system": "swatches",
  "Assets": "images",
  "Publicação": "globe",
  "Aprendizado": "lightbulb",
  "Status": "flag",
  "Problema": "warning-circle",
  "O que fiz": "pen-nib",
  "Onde está": "map-pin",
  "Próximo projeto": "folder-open"
};

export function CaseLabel({ as: Tag = "span", className = "", children }) {
  return <Tag className={`case-label ${className}`.trim()}><Icon name={labelIcons[children]} />{children}</Tag>;
}

// Covers ship an 800px copy for phones. They are cropped to one ratio, so wide artwork is drawn
// larger than its frame: `sizes` accounts for that. `share` is the width of the frame in vw.
export function coverProps(src, width, height, share = 100) {
  const zoom = (ratio) => Math.max(1, width / height / ratio);
  return {
    src,
    srcSet: `${src.replace(".webp", "-800.webp")} 800w, ${src} ${width}w`,
    sizes: `(max-width: 640px) ${Math.round(92 * zoom(1.5))}vw, (max-width: 1296px) ${Math.round(share * 0.92)}vw, ${share * 12}px`,
    fetchPriority: "high"
  };
}

export function CaseCover({ src, alt, width, height }) {
  const [ref, enter] = useEnter({ onLoad: true });
  return (
    <figure className="case-cover" ref={ref} {...enter}>
      <img {...coverProps(src, width, height)} alt={alt} width={width} height={height} />
    </figure>
  );
}

export function CaseOpening({ id, title, lead, children }) {
  const [ref, enter] = useEnter({ onLoad: true });
  return (
    <section className="case-opening" aria-labelledby={id}>
      <div className="case-title enter-group" ref={ref} {...enter}>
        <h1 id={id}><SplitText>{title}</SplitText></h1>
        <p className="enter-soft">{lead}</p>
      </div>
      {children}
    </section>
  );
}

export function CaseHead({ id, label, title, children }) {
  const [ref, enter] = useEnter();
  return (
    <div className="case-head enter-group" ref={ref} {...enter}>
      <div className="case-head__title">
        <CaseLabel as="p" className="enter-soft">{label}</CaseLabel>
        <h2 id={id}><SplitText>{title}</SplitText></h2>
      </div>
      <div className="case-head__text enter-soft">{children}</div>
    </div>
  );
}

export function CaseMeta({ items, link }) {
  return (
    <dl className="case-meta" aria-label="Informações do projeto">
      {items.map(([term, value]) => (
        <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
      ))}
      {link && (
        <div>
          <dt>{link.term}</dt>
          <dd><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<Icon name="arrow-up-right" /></a></dd>
        </div>
      )}
    </dl>
  );
}

export function CaseSummary({ items }) {
  return (
    <dl className="case-summary" aria-label="Resumo do projeto">
      {items.map(([term, value]) => (
        <div key={term}><CaseLabel as="dt">{term}</CaseLabel><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

export function CaseNotes({ items, ordered = false, columns = items.length }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className="case-notes" style={{ "--notes": columns }}>
      {items.map(([title, body]) => (
        <li key={title}><h3>{title}</h3><p>{body}</p></li>
      ))}
    </Tag>
  );
}

export function CaseFigure({ src, alt, width, height, caption }) {
  return (
    <figure className="case-figure">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
