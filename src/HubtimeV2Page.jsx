import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useRevealScope } from "./Reveal.jsx";
import { CaseCover, CaseHead, CaseMeta, CaseNotes, CaseOpening, CaseSummary } from "./CaseLayout.jsx";
import DemoVideo from "./DemoVideo.jsx";
import StepViewer from "./StepViewer.jsx";
import CaseFooter from "./CaseFooter.jsx";
import ReadingProgress from "./ReadingProgress.jsx";
import "./HubtimeV2Page.css";

const ASSET_ROOT = "/assets/hubtime-v2/";

const processSteps = [
  {
    title: "Requisitos",
    description:
      "Listo regras, perfis e dados de cada tela. O que não está claro vira pergunta registrada para o PM.",
    image: "process-requirements.webp",
    alt: "Ilustração de uma lista de requisitos com itens marcados"
  },
  {
    title: "Alinhamento",
    description:
      "Desenho o fluxo com idealizadores e PM: caminhos, exceções e quem pode fazer o quê.",
    image: "process-alignment.webp",
    alt: "Ilustração de um fluxo conectando diferentes participantes"
  },
  {
    title: "Validação",
    description:
      "Reviso primeiro com o negócio, depois com os devs, para confirmar que dá para construir.",
    image: "process-validation.webp",
    alt: "Ilustração de uma lista validada"
  }
];

const osSteps = [
  {
    name: "Cliente",
    title: "Encontrar ou cadastrar o cliente",
    body: "O atendente busca por nome, CPF ou telefone. Se o cliente já existe, os dados entram preenchidos.",
    src: `${ASSET_ROOT}os-cliente.webp`,
    alt: "Tela Cadastro do cliente, etapa 1 de 5, com os dados preenchidos a partir do CPF"
  },
  {
    name: "Relógio",
    title: "Registrar o relógio e o atendimento",
    body: "Garantia, canal de entrada, código, marca e estado de conservação. Se há garantia, o sistema pede o comprovante.",
    src: `${ASSET_ROOT}os-relogio.webp`,
    alt: "Tela Cadastro do relógio, etapa 2 de 5, com atendimento e identificação técnica"
  },
  {
    name: "Diagnóstico",
    title: "Marcar os defeitos no relógio",
    body: "O técnico escolhe a peça no modelo 3D ou na lista. Ela ganha destaque no relógio, e o painel ao lado abre com os sintomas para marcar.",
    src: `${ASSET_ROOT}os-diagnostico.webp`,
    alt: "Tela Diagnósticos, etapa 3 de 5, com o aro em destaque no relógio 3D e o painel lateral aberto, com dois sintomas marcados"
  },
  {
    name: "Orçamento",
    title: "Montar o orçamento",
    body: "Peças e serviços vêm do catálogo, com valor. Prazo e validade ficam na mesma tela do total.",
    src: `${ASSET_ROOT}os-orcamento.webp`,
    alt: "Tela Orçamento e condições, etapa 4 de 5, com uma peça, um serviço e o valor total"
  },
  {
    name: "Aprovação",
    title: "Receber a aprovação do cliente",
    body: "O cliente abre a OS no celular, vê em que etapa ela está e responde ali. Aprovar é a ação principal; falar com o posto é a segunda.",
    src: `${ASSET_ROOT}os-aprovacao.webp`,
    alt: "Tela de acompanhamento no celular do cliente, aguardando a aprovação do termo e do orçamento"
  }
];

function ProductScreen({ name, alt, caption }) {
  return (
    <figure className="case-screen">
      <img
        src={`${ASSET_ROOT}${name}.webp`}
        srcSet={`${ASSET_ROOT}${name}-1280.webp 1280w, ${ASSET_ROOT}${name}.webp 2560w`}
        sizes="(max-width: 640px) 92vw, (max-width: 1296px) 46vw, 584px"
        alt={alt}
        width={2560}
        height={1472}
        loading="lazy"
        decoding="async"
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Showcase({ src, alt, width, height, className = "" }) {
  return (
    <figure className={`hubtime-v2__showcase ${className}`.trim()}>
      <img
        src={`${ASSET_ROOT}${src}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function VideoCard({ src, poster, label }) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    void video.play().catch(() => {});
  }, [prefersReducedMotion]);

  return (
    <figure className="hubtime-v2__video-card" aria-label={label}>
      <img
        className="hubtime-v2__video-poster"
        src={`${ASSET_ROOT}${poster}`}
        alt=""
        width={592}
        height={500}
        loading="lazy"
        decoding="async"
      />
      {!prefersReducedMotion && (
        <video
          ref={videoRef}
          src={`${ASSET_ROOT}${src}`}
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      )}
    </figure>
  );
}

function ProcessCard({ step }) {
  return (
    <article className="hubtime-v2__process-card">
      <Showcase
        src={step.image}
        alt={step.alt}
        width={384}
        height={312}
        className="hubtime-v2__process-visual"
      />
      <div className="hubtime-v2__process-copy">
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
    </article>
  );
}

export default function HubtimeV2Page({ header }) {
  // Static figures reveal on scroll; the cover (opening section) stays put.
  const reveal = useRevealScope(".hubtime-v2__content > section:not(.case-opening) figure, .next-case__cover");
  return (
    <main className="hubtime-v2 case-page" aria-labelledby="hubtime-v2-title">
      <ReadingProgress />
      <article className="case-shell" ref={reveal}>
        {header}

        <div className="hubtime-v2__content case-content">
          <CaseOpening
            id="hubtime-v2-title"
            title="De regras de negócio complexas a interfaces claras."
            lead="O HubTime acompanha ordens de serviço de relógios, do diagnóstico à entrega, entre a administração e os postos parceiros. Cuido do UX/UI, dos requisitos ao design system."
          >
            <CaseCover
              src="/assets/hubtime-v2/hero-overview.webp"
              alt="Dashboard operacional do HubTime sobre uma composição azul com a marca do produto"
              width={1216}
              height={440}
            />
            <CaseMeta
              items={[
                ["Papel", "UX/UI Designer"],
                ["Time", "Idealizadores, PM e devs"],
                ["Período", "Desde setembro de 2026"],
                ["Frentes", "Fluxos, UI e design system"]
              ]}
            />
            <CaseSummary
              items={[
                ["Problema", "Uma ordem de serviço tem muitos status, perfis e exceções para caber em uma tela só."],
                ["O que fiz", "Fluxos com o time, interface dos módulos e um design system que vai do Figma ao Storybook."],
                ["Onde está", "Em desenvolvimento desde setembro de 2026."]
              ]}
            />
          </CaseOpening>

          <section className="case-section" aria-labelledby="hubtime-v2-context">
            <CaseHead id="hubtime-v2-context" label="Desafio" title="Uma ordem de serviço, muitos pontos de vista">
              <p>
                A mesma ordem de serviço (OS) passa por vários status e por perfis diferentes. Cada perfil vê informações próprias e tem ações próprias.
              </p>
              <p>
                O desafio é mostrar a cada pessoa o que ela precisa fazer agora, sem esconder o histórico e sem criar uma tela diferente para cada exceção.
              </p>
            </CaseHead>
            <figure className="hubtime-v2__showcase">
              <img
                src={`${ASSET_ROOT}challenge-modules.webp`}
                alt="Interfaces do HubTime em perspectiva, mostrando catálogo de relógios, conversa de uma ordem de serviço e indicadores do dashboard"
                width={1216}
                height={608}
                loading="lazy"
                decoding="async"
              />
              <figcaption>Catálogo de relógios, conversa da OS e indicadores do dashboard.</figcaption>
            </figure>
          </section>

          <section className="case-section" aria-labelledby="hubtime-v2-process">
            <CaseHead id="hubtime-v2-process" label="Processo" title="Entender a regra antes de desenhar a tela">
              <p>
                Cada módulo começa em uma conversa com os idealizadores e o PM. O ciclo tem três etapas, e cada uma deixa um registro para a próxima.
              </p>
            </CaseHead>
            <div className="hubtime-v2__process">
              {processSteps.map((step) => <ProcessCard key={step.title} step={step} />)}
            </div>
          </section>

          <section className="case-section" aria-labelledby="hubtime-v2-flow">
            <CaseHead id="hubtime-v2-flow" label="Fluxo da OS" title="Do balcão à aprovação em cinco etapas">
              <p>
                Criar a OS é a tarefa central do sistema. Dividi o cadastro em etapas curtas, com um assunto por tela, e o progresso fica sempre à vista.
              </p>
            </CaseHead>
            <StepViewer id="os-flow" label="Etapas da criação da OS" steps={osSteps} />
          </section>

          <section className="case-section" aria-labelledby="hubtime-v2-watch">
            <CaseHead id="hubtime-v2-watch" label="Diagnóstico" title="O defeito é marcado no próprio relógio">
              <p>
                Um relógio tem peças pequenas, com nomes técnicos. Em vez de um formulário em branco, o técnico gira o modelo 3D, abre a vista expandida e escolhe a peça.
              </p>
            </CaseHead>
            <figure className="case-screen">
              <DemoVideo
                src={`${ASSET_ROOT}diagnostico-3d.mp4`}
                poster={`${ASSET_ROOT}diagnostico-3d-poster.webp`}
                label="demonstração do diagnóstico no relógio 3D"
              />
              <figcaption>Girar o relógio, expandir, escolher o aro e registrar dois sintomas.</figcaption>
            </figure>
            <CaseNotes
              items={[
                ["22 peças catalogadas", "Cada peça tem uma lista própria de sintomas. O técnico marca opções e usa o texto livre só para observações."],
                ["Dois caminhos", "Dá para clicar no modelo ou buscar na lista por nome ou código. Quem já conhece a peça não depende do 3D."],
                ["Foco na peça", "Ao selecionar, a câmera se aproxima e o resto do relógio perde destaque. Peças com defeito ficam marcadas na lista."]
              ]}
            />
          </section>

          <section className="case-section" aria-labelledby="hubtime-v2-decisions">
            <CaseHead id="hubtime-v2-decisions" label="Decisões" title="O que mudou no fluxo, e por quê">
              <p>
                As regras da operação definiram a ordem das telas, o que fica visível e o que saiu do caminho.
              </p>
            </CaseHead>
            <div className="case-pair">
              <ProductScreen
                name="os-criada"
                alt="Aviso com o número da OS e o QR code do cliente, sobre a tela de diagnóstico"
                caption="A OS criada, com QR code para o cliente. O código está desfocado aqui."
              />
              <ProductScreen
                name="os-prazos"
                alt="Lista de ordens de serviço filtrada pela faixa vermelha, acima de 25 dias"
                caption="Um clique na faixa vermelha filtra as OS com mais de 25 dias."
              />
            </div>
            <CaseNotes
              columns={3}
              items={[
                ["A OS nasce no balcão", "Ela é criada logo após o cadastro do relógio, antes do diagnóstico. O cliente já sai com o QR code, e o técnico continua depois."],
                ["Sem tela de revisão", "Havia uma etapa só para conferir os dados. Ela saiu para simplificar: a última tela já mostra a OS completa."],
                ["Sair não apaga nada", "Cada etapa salva sozinha. Um cadastro incompleto vira rascunho na lista, e a pessoa continua de onde parou."],
                ["O prazo tem cor", "O prazo legal do reparo é de 30 dias. As faixas vão do azul ao vermelho, que começa em 25 dias, antes de o prazo vencer."],
                ["A conversa fica na OS", "As mensagens com o parceiro ficam ao lado do resumo do serviço, com número, tipo de reparo e dias em aberto."],
                ["O menu segue o trabalho", "Operação, rede, catálogo e gestão. Cada área reúne o que se usa junto, em vez de uma lista única de módulos."]
              ]}
            />
          </section>

          <section className="case-section" aria-labelledby="hubtime-v2-design-code">
            <CaseHead id="hubtime-v2-design-code" label="Design system" title="Um design system que chega ao código">
              <p>
                O escopo muda enquanto o produto é construído. O design system existe para que uma tela nova parta de peças prontas, com os mesmos nomes no Figma e no front-end.
              </p>
            </CaseHead>

            <Showcase
              src="design-system-overview.webp"
              alt="Dashboard do HubTime ao lado das coleções de variáveis e tokens do Design System no Figma"
              width={1216}
              height={567}
            />

            <div className="hubtime-v2__pair">
              <div>
                <Showcase src="tokens.webp" alt="Documentação das cores primitivas e semânticas do HubTime" width={600} height={300} />
                <div className="hubtime-v2__split-copy">
                  <h3>Tokens</h3>
                  <p>
                    Cor, tipografia, espaçamento e raio têm nome e função. Ninguém precisa escolher um azul no olho.
                  </p>
                </div>
              </div>
              <div>
                <Showcase src="components-cards.webp" alt="Variações dos cards de dashboard do HubTime no Figma" width={596} height={400} />
                <div className="hubtime-v2__split-copy">
                  <h3>Componentes</h3>
                  <p>
                    Cada componente nasce com propriedades, variantes e estados definidos. Quando uma tela pede algo novo, a biblioteca cresce junto.
                  </p>
                </div>
              </div>
            </div>

            <div className="hubtime-v2__split-copy">
              <h3>Do Figma ao código</h3>
              <p>
                Escrevi skills no Claude com os tokens, os padrões e os componentes existentes. A IA consulta essa base antes de implementar uma tela, em vez de inventar uma solução nova.
              </p>
            </div>

            <Showcase
              src="code-skills.webp"
              alt="Documentação técnica de componentes e propriedades usada para orientar a implementação"
              width={1216}
              height={567}
            />

            <div className="hubtime-v2__storybook-copy">
              <h3>Storybook</h3>
              <p>
                Os componentes prontos ficam documentados no Storybook, com variantes, estados e regras de uso. Design e desenvolvimento consultam o mesmo lugar.
              </p>
            </div>

            <div className="hubtime-v2__video-grid">
              <VideoCard
                src="storybook.mp4"
                poster="storybook-poster.webp"
                label="Demonstração em vídeo da documentação de um componente do HubTime no Storybook"
              />
              <VideoCard
                src="dashboard.mp4"
                poster="dashboard-poster.webp"
                label="Demonstração em vídeo do dashboard operacional do HubTime"
              />
            </div>
          </section>

          <section className="case-section" aria-labelledby="hubtime-v2-closing">
            <CaseHead id="hubtime-v2-closing" label="Status" title="Onde o projeto está">
              <p>
                O HubTime segue em desenvolvimento, então ainda não há resultado de uso para mostrar. O que já existe é a base: regras documentadas, fluxos revisados com o time e componentes que chegam ao código.
              </p>
            </CaseHead>
          </section>
        </div>
        <CaseFooter current="hubtime" />
      </article>
    </main>
  );
}
