import SkillsList from "./SkillsList.jsx";

const intro = [
  "Trabalho em Belo Horizonte, lado a lado com produto e engenharia. Entendo a regra antes de desenhar a tela.",
  "Comecei perto do código, criando sites e landing pages. Por isso desenho pensando em como a tela será construída, com tokens, componentes e documentação.",
  "Uso IA para acelerar pesquisa, prototipação e desenvolvimento. As prioridades e decisões de design continuam comigo."
];

const experiences = [
  {
    title: "UX/UI Designer, Gabuldev",
    period: "Jun 2026 – atual",
    icon: "/assets/content-card/gabuldev.svg",
    iconClass: "simple-experience__icon--gabuldev",
    items: [
      "Transformo requisitos de idealizadores e gerentes de produto em fluxos e interfaces para produtos B2B e SaaS.",
      "Estruturei um design system no Figma com componentes, variantes e tokens para padronizar interfaces entre produtos."
    ]
  },
  {
    title: "UX/UI Designer, Nektahub",
    period: "Jan 2026 – jun 2026",
    icon: "/assets/content-card/nekta.svg",
    iconClass: "simple-experience__icon--nektahub",
    items: [
      "Projetei interfaces e páginas de vendas para infoprodutos, com atenção à hierarquia, à clareza da oferta e à conversão.",
      "Mapeei a jornada da captação à venda para orientar a criação das páginas."
    ]
  },
  {
    title: "Web e UI Designer, Devsi Tecnologia",
    period: "Jan 2025 – set 2025",
    icon: "/assets/content-card/devsi.svg",
    iconClass: "simple-experience__icon--devsi",
    items: [
      "Criei protótipos navegáveis para validar fluxos e interfaces antes do desenvolvimento.",
      "Desenvolvi landing pages responsivas e implementei interfaces em WordPress e Elementor."
    ]
  }
];

const education = [
  {
    title: "Análise e Desenvolvimento de Sistemas, UNINTER",
    period: "2025 – 2027",
    icon: "/assets/content-card/uninter.png",
    iconClass: "simple-experience__icon--uninter"
  },
  {
    title: "UX/UI e Design System, UI Boost",
    period: "em andamento, 2026",
    icon: "/assets/content-card/boost.svg",
    iconClass: "simple-experience__icon--boost"
  },
  {
    title: "UX/UI Design e Front-End, Origamid",
    period: "em andamento, 2025",
    icon: null
  },
  {
    title: "User Experience (UX), FIAP",
    period: "2023",
    icon: "/assets/content-card/fiap.svg",
    iconClass: "simple-experience__icon--fiap"
  }
];

function Logo({ icon, iconClass = "" }) {
  // Keeps the text column aligned when an entry has no logo asset.
  if (!icon) return <span className="about-entry__spacer" aria-hidden="true" />;
  return (
    <span className={`content-card__logo ${iconClass}`.trim()} aria-hidden="true">
      <img src={icon} alt="" />
    </span>
  );
}

export default function AboutPanel() {
  return (
    <div className="about-panel">
      <h2 id="home-about-title" className="home-panel__heading about-panel__title">Sobre</h2>
      <div className="about-panel__intro">
        <p className="about-panel__statement">{intro[0]}</p>
        <div>
          {intro.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <section className="about-block" aria-labelledby="about-experience">
        <h2 id="about-experience" className="home-panel__heading">Experiência</h2>
        <div className="about-block__list">
        {experiences.map((item) => (
          <article className="about-entry" key={item.title}>
            <Logo icon={item.icon} iconClass={item.iconClass} />
            <div className="about-entry__body">
              <h3>{item.title}</h3>
              <p className="about-entry__period">{item.period}</p>
              <ul>
                {item.items.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="about-education">
        <h2 id="about-education" className="home-panel__heading">Formação e cursos</h2>
        <div className="about-block__list">
        {education.map((item) => (
          <article className="about-entry about-entry--compact" key={item.title}>
            <Logo icon={item.icon} iconClass={item.iconClass} />
            <div className="about-entry__body">
              <h3>{item.title}</h3>
              <p className="about-entry__period">{item.period}</p>
            </div>
          </article>
        ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="about-skills">
        <h2 id="about-skills" className="home-panel__heading">Habilidades</h2>
        <SkillsList />
      </section>
    </div>
  );
}
