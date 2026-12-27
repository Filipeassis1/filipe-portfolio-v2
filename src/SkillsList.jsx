import { useEffect, useRef, useState } from "react";
import { cases } from "./caseData.js";
import Icon from "./Icon.jsx";

// Concepts open a project card. Brands show their logo beside the name.
// Either one is a link only when the case section shows it in use.
const skills = [
  ["Design", [
    { name: "UX/UI", icon: "browser", project: "hubtime", section: "hubtime-v2-flow", note: "O fluxo de criação da ordem de serviço, em cinco etapas." },
    { name: "design systems", icon: "swatches", project: "hubtime", section: "hubtime-v2-design-code", note: "As mesmas peças e os mesmos nomes no Figma e no front-end." },
    { name: "prototipação", icon: "cursor-click", project: "lana", section: "lana-v2-status", note: "Um preview navegável, feito a partir dos componentes do Figma." },
    { name: "fluxos de usuário", icon: "flow-arrow", project: "hubtime", section: "hubtime-v2-process", note: "Caminhos, exceções e quem pode fazer o quê, definidos com o time." },
    { name: "handoff", icon: "handshake", project: "hubtime", section: "hubtime-v2-design-code", note: "Design e desenvolvimento consultam o mesmo Storybook." },
    { name: "design responsivo", icon: "devices", project: "lana", section: "lana-v2-interface", note: "No celular, o contato fica ao alcance do polegar." }
  ]],
  ["Ferramentas", [
    { name: "Figma", logo: "figma", project: "elev", section: "foundations-title" },
    { name: "FigJam", logo: "figma" },
    { name: "Storybook", logo: "storybook", project: "hubtime", section: "hubtime-v2-design-code" },
    { name: "Notion", logo: "notion" },
    { name: "ClickUp", logo: "clickup" },
    { name: "PostHog", logo: "posthog" },
    { name: "Clarity", logo: "clarity" },
    { name: "Google Analytics", logo: "google-analytics", project: "lana", section: "lana-v2-context" }
  ]],
  ["Front-end", [
    { name: "HTML", logo: "html", project: "elev", section: "foundations-title" },
    { name: "CSS", logo: "css", project: "elev", section: "foundations-title" },
    { name: "SCSS", logo: "sass" },
    { name: "JavaScript", logo: "javascript" },
    { name: "Vue", logo: "vue" },
    { name: "Git", logo: "git" },
    { name: "WordPress", logo: "wordpress" }
  ]],
  ["IA", [
    { name: "Claude", logo: "claude", project: "hubtime", section: "hubtime-v2-design-code" },
    { name: "Codex", logo: "codex", project: "lana", section: "lana-v2-status" },
    { name: "ChatGPT", logo: "chatgpt" },
    { name: "Gemini", logo: "gemini" },
    { name: "Cursor", logo: "cursor" }
  ]]
];

const OPEN_DELAY = 90;
const CLOSE_DELAY = 140;
const EDGE = 16;
const CARD = { width: 288, height: 300 };

// Opens room for the logo by sliding the rest of the line. Transforms never rewrap the text.
function setExpanded(item, expanded) {
  item.classList.toggle("is-expanded", expanded);
  for (let next = item.nextElementSibling; next; next = next.nextElementSibling) {
    next.classList.toggle("is-pushed", expanded && next.offsetTop === item.offsetTop);
  }
}

function Brand({ skill }) {
  const project = cases.find((item) => item.id === skill.project);
  const content = (
    <>
      <span className="skill-link__name">{skill.name}</span>
      {project && <span className="visually-hidden">, ver no projeto {project.title}</span>}
      <img className="skill-brand__logo" src={`/assets/brands/${skill.logo}.svg`} alt="" width="20" height="20" />
    </>
  );
  return project
    ? <a className="skill-brand skill-brand--link" href={`${project.href}#${skill.section}`}>{content}</a>
    : <span className="skill-brand">{content}</span>;
}

// The card lives inside the link, so moving onto it keeps the hover and clicking it follows the link.
function SkillLink({ skill, open, onOpen, onClose }) {
  const ref = useRef(null);
  const [place, setPlace] = useState({ shift: 0, below: false });
  const project = cases.find((item) => item.id === skill.project);

  function show(delay) {
    const box = ref.current.getBoundingClientRect();
    const left = box.left + box.width / 2 - CARD.width / 2;
    const max = document.documentElement.clientWidth - CARD.width - EDGE;
    setPlace({ shift: Math.min(Math.max(left, EDGE), max) - left, below: box.top < CARD.height + EDGE });
    onOpen(skill.name, delay);
  }

  return (
    <a
      ref={ref}
      className="skill-link"
      href={`${project.href}#${skill.section}`}
      data-open={open}
      data-below={place.below}
      style={{ "--shift": `${place.shift}px` }}
      onPointerEnter={(event) => event.pointerType === "mouse" && show(true)}
      onPointerLeave={() => onClose(CLOSE_DELAY)}
      onFocus={(event) => {
        if (!event.currentTarget.matches(":focus-visible")) return;
        // Scroll first, so the card is placed from the final position.
        event.currentTarget.scrollIntoView({ block: "center", behavior: "instant" });
        show(false);
      }}
      onBlur={() => onClose(0)}
    >
      <span className="skill-link__name">{skill.name}</span>
      <span className="visually-hidden">, ver no projeto {project.title}</span>
      <span className="skill-card" aria-hidden="true">
        <span className="skill-card__body">
          <img src={project.cover.replace(".webp", "-800.webp")} alt="" width={project.width} height={project.height} loading="lazy" />
          <span className="skill-card__text">
            <span className="skill-card__skill">
              <Icon name={skill.icon} size={20} />
              {skill.name[0].toUpperCase() + skill.name.slice(1)}
            </span>
            <span className="skill-card__note">{skill.note}</span>
            <span className="skill-card__project">Ver em {project.title}<Icon name="arrow-right" /></span>
          </span>
        </span>
      </span>
    </a>
  );
}

export default function SkillsList() {
  const [active, setActive] = useState(null);
  const timer = useRef(0);

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer.current);
    };
  }, []);

  // Once a card is open, the next one opens at once.
  function open(name, delayed) {
    window.clearTimeout(timer.current);
    if (!delayed || active) setActive(name);
    else timer.current = window.setTimeout(() => setActive(name), OPEN_DELAY);
  }
  function close(delay) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(null), delay);
  }

  return (
    <dl className="about-skills">
      {skills.map(([term, items]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>
            {items.map((skill, index) => {
              const comma = index < items.length - 1 && <span className="skill-item__comma">,</span>;
              if (!skill.logo) {
                return (
                  <span className="skill-item" key={skill.name}>
                    <SkillLink skill={skill} open={active === skill.name} onOpen={open} onClose={close} />{comma}
                  </span>
                );
              }
              return (
                <span
                  className="skill-item"
                  key={skill.name}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setExpanded(event.currentTarget, true)}
                  onPointerLeave={(event) => setExpanded(event.currentTarget, false)}
                  onFocus={(event) => event.target.matches(":focus-visible") && setExpanded(event.currentTarget, true)}
                  onBlur={(event) => setExpanded(event.currentTarget, false)}
                >
                  <Brand skill={skill} />{comma}
                </span>
              );
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
}
