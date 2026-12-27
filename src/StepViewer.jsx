import { useRef, useState } from "react";
import Icon from "./Icon.jsx";

// Tabs drawn as a segmented stepper. Every panel stays in the layout, so switching never moves the page.
export default function StepViewer({ id, label, steps }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const last = steps.length - 1;

  function onKeyDown(event) {
    const next = { ArrowRight: Math.min(last, active + 1), ArrowLeft: Math.max(0, active - 1), Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next].focus();
  }

  return (
    <div className="step-viewer">
      <div className="step-viewer__tabs" role="tablist" aria-label={label} style={{ "--steps": steps.length }} onKeyDown={onKeyDown}>
        {steps.map((step, index) => (
          <button
            key={step.name}
            ref={(node) => { tabs.current[index] = node; }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            className={`step-viewer__tab${index < active ? " is-done" : ""}`}
            onClick={() => setActive(index)}
          >
            {`${index + 1}. ${step.name}`}
          </button>
        ))}
      </div>
      <figure className="step-viewer__stage">
        {steps.map((step, index) => (
          <img
            key={step.name}
            className={index === active ? "is-active" : undefined}
            src={step.src}
            srcSet={`${step.src.replace(".webp", "-1280.webp")} 1280w, ${step.src} 2560w`}
            sizes="(max-width: 1296px) 92vw, 1200px"
            alt={step.alt}
            aria-hidden={index !== active}
            width={2560}
            height={1472}
            loading="lazy"
            decoding="async"
          />
        ))}
      </figure>
      <div className="step-viewer__footer">
        <div className="step-viewer__copy">
          {steps.map((step, index) => (
            <div
              key={step.name}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              className={`step-viewer__panel${index === active ? " is-active" : ""}`}
            >
              <h3>{`${index + 1}. ${step.title}`}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
        <div className="step-viewer__nav">
          <button type="button" aria-label="Etapa anterior" disabled={active === 0} onClick={() => setActive(active - 1)}><Icon name="arrow-left" size={18} /></button>
          <button type="button" aria-label="Próxima etapa" disabled={active === last} onClick={() => setActive(active + 1)}><Icon name="arrow-right" size={18} /></button>
        </div>
      </div>
    </div>
  );
}
