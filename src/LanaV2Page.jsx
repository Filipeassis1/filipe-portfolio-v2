import { useState } from "react";
import { useRevealScope } from "./Reveal.jsx";
import { CaseCover, CaseHead, CaseMeta, CaseNotes, CaseOpening, CaseSummary } from "./CaseLayout.jsx";
import Icon from "./Icon.jsx";
import DemoVideo from "./DemoVideo.jsx";
import CaseFooter from "./CaseFooter.jsx";
import ReadingProgress from "./ReadingProgress.jsx";
import "./LanaV2Page.css";

const asset = (name) => `/assets/lana-v2/${name}`;
const previewUrl = "https://lana-institucional-v2.vercel.app/";

function Picture({ name, alt, width = 1200, height, eager = false, className = "" }) {
  return <img className={className} src={asset(`${name}.webp`)} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
function Showcase({ name, alt, height, caption, eager = false }) {
  return <figure className="lana-v2__showcase"><Picture {...{ name, alt, height, eager }} />{caption && <figcaption>{caption}</figcaption>}</figure>;
}
function Comparison() {
  const [position, setPosition] = useState(50);
  return <figure className="lana-v2__comparison" style={{ "--comparison-position": `${position}%` }} aria-label="Comparação entre a primeira versão e o redesign da página de pneus">
    <span className="lana-v2__compare-label lana-v2__compare-label--left" aria-hidden="true">Redesign</span>
    <span className="lana-v2__compare-label lana-v2__compare-label--right" aria-hidden="true">V1</span>
    <Picture name="compare-original" alt="Primeira versão da página de pneus da Lana" height={787} />
    <Picture name="compare-redesign" alt="Redesign da página de pneus com título local e contato contextual" height={787} className="lana-v2__comparison-after" />
    <div className="lana-v2__comparison-divider" aria-hidden="true"><span>‹<i />›</span></div>
    <input type="range" min="0" max="100" value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Comparar versões da página de pneus" aria-valuetext={`${position}% do redesign visível`} />
  </figure>;
}
export default function LanaV2Page({ header }) {
  // Static figures reveal on scroll; the cover (first section) stays put.
  const reveal = useRevealScope(".lana-v2__content > section:not(.case-opening) figure, .next-case__cover");
  return <main className="lana-v2 case-page" aria-labelledby="lana-v2-title"><ReadingProgress /><article className="case-shell" ref={reveal}>
    {header}
    <div className="lana-v2__content case-content">
      <CaseOpening
        id="lana-v2-title"
        title="De um site para anúncios a um canal de aquisição local."
        lead="A Lana Automotiva já era encontrada na busca sem nenhum trabalho de SEO. Usei esse dado para redesenhar o site em torno do que as pessoas de Itabira procuram."
      >
        <CaseCover src="/assets/lana-v2/cover-process.webp" alt="Redesign da Lana Automotiva, com a página inicial em um monitor sobre fundo azul" width={1200} height={440} />
        <CaseMeta
          items={[
            ["Papel", "Estratégia e UX/UI"],
            ["Cliente", "Lana Automotiva, Itabira-MG"],
            ["Frentes", "Performance, SEO e GEO"],
            ["Período", "Desde maio de 2026"]
          ]}
          link={{ term: "Redesign", href: previewUrl, label: "Ver preview" }}
        />
        <CaseSummary
          items={[
            ["Problema", "O site servia só aos anúncios. Quem vinha da busca caía em uma página que não respondia à sua dúvida."],
            ["O que fiz", "Pesquisa com dados e 9 sites, nova arquitetura, design system e um preview navegável."],
            ["Onde está", "Pausado no momento, com preview no ar. O impacto ainda não foi medido."]
          ]}
        />
      </CaseOpening>

      <section className="case-section" aria-labelledby="lana-v2-context">
        <CaseHead id="lana-v2-context" label="Contexto" title="O tráfego já existia. Faltava recebê-lo bem.">
          <p>A Lana é autopeças e centro automotivo desde 1991 e atende motoristas e frotas. A primeira versão do site nasceu para sustentar campanhas de Google Ads.</p>
          <p>Os dados mostraram outra oportunidade. Um terço das sessões vinha da busca orgânica, mas quem procurava troca de óleo caía na mesma página de quem procurava pneus.</p>
        </CaseHead>
        <div className="lana-v2__data-row"><figure className="lana-v2__analytics"><div><Picture name="analytics" alt="Relatório de aquisição do Google Analytics: 219 sessões de busca orgânica" /></div></figure><aside className="lana-v2__insight"><strong>34%</strong><p>219 das 651 sessões vieram da busca orgânica. A demanda local já existia antes de qualquer estratégia.</p></aside></div>
        <div className="lana-v2__baseline">
          <dl className="lana-v2__metrics"><div><dd>530</dd><dt>usuários únicos</dt></div><div><dd>219</dd><dt>sessões orgânicas</dt></div><div><dd>3.000+</dd><dt>eventos registrados</dt></div></dl>
          <p className="lana-v2__note">Primeira versão do site. Google Analytics, 25 de junho a 22 de setembro.</p>
        </div>
      </section>

      <section className="case-section" aria-labelledby="lana-v2-research">
        <CaseHead id="lana-v2-research" label="Pesquisa" title="Entender a busca antes de desenhar">
          <p>Cruzei os dados do site com tráfego pago, palavras-chave locais e um benchmark de 9 sites do setor. Skills no Claude e o Firecrawl fizeram a coleta. Eu defini os critérios e li os resultados.</p>
        </CaseHead>
        <figure className="lana-v2__research"><Picture className="lana-v2__skills-first" name="research-skills" alt="Skills personalizadas para diagnóstico e benchmarking" /><Picture className="lana-v2__skills-second" name="research-skills" alt="" /><Picture className="lana-v2__matrix" name="research-matrix" alt="Matriz de prioridade: buscas orgânicas versus pagas" /></figure>
        <CaseNotes items={[
          ["O que a IA fez", "Extraiu dos 9 sites os botões de contato, os depoimentos e a estrutura das páginas, e montou a primeira lista de palavras-chave locais."],
          ["O que eu decidi", "Quais lacunas atacar primeiro, a regra de uma página por serviço e a permanência do WhatsApp com mensagem pronta, que já funcionava."]
        ]} />
        <div className="lana-v2__section lana-v2__finding">
          <h3>A lacuna que virou página: frotas</h3>
          <p>No comparativo, os concorrentes de Itabira não tinham uma área para empresas. A Lana já atendia frotas, mas o site não dizia. Por isso esse público ganhou página, palavras-chave e contato próprios.</p>
        </div>
        <figure className="lana-v2__results-figure">
          <div className="lana-v2__results"><DemoVideo src={asset("research-demo-web.mp4")} poster={asset("research-poster.webp")} label="demonstração da pesquisa e priorização" className="lana-v2__research-video" /><div className="lana-v2__results-image"><Picture name="research-results" alt="Comparativo de recursos entre o site da Lana e quatro concorrentes, com as lacunas em vermelho" width={2114} height={1240} /></div></div>
          <figcaption>Pesquisa e comparativo de recursos. As prioridades combinam impacto no negócio e esforço de correção.</figcaption>
        </figure>
      </section>

      <section className="case-section" aria-labelledby="lana-v2-architecture">
        <CaseHead id="lana-v2-architecture" label="Arquitetura" title="Uma página para cada busca">
          <p>A primeira versão tinha 3 páginas. O redesign prevê mais de 30: cada serviço, categoria de peça e tipo de pneu tem a sua, com uma palavra-chave local e uma mensagem de WhatsApp sobre aquele assunto.</p>
        </CaseHead>
        <Showcase name="sitemap-v1" alt="Sitemap da primeira versão: Home, Serviços e Pneus" height={188} caption="Antes: três páginas para todos os públicos." />
        <figure className="lana-v2__showcase"><img src={asset("sitemap-v2.svg")} alt="Sitemap do redesign: conexões da Home para Serviços, Peças e acessórios, Pneus e páginas institucionais" width="1200" height="562" loading="lazy" /><figcaption>Depois: mapa simplificado, organizado por serviço, categoria e intenção de busca.</figcaption></figure>
      </section>

      <section className="case-section" aria-labelledby="lana-v2-foundations">
        <CaseHead id="lana-v2-foundations" label="Design system" title="Um sistema para mais de 30 páginas">
          <p>Com tantas páginas, desenhar uma por uma não fazia sentido. Organizei variáveis e componentes no Figma e montei templates: o de serviço é feito uma vez e muda só o conteúdo e a palavra-chave.</p>
        </CaseHead>
        <div className="lana-v2__foundations"><Picture name="foundations-tokens" alt="Variáveis de cor e escala tipográfica documentadas no Figma" width={592} height={400} /><Picture name="foundations-components" alt="Componentes e templates desktop e mobile da Lana" width={592} height={400} /></div>
      </section>

      <section className="case-section" aria-labelledby="lana-v2-interface">
        <CaseHead id="lana-v2-interface" label="Interface" title="Cada página termina em uma conversa">
          <p>Autopeças e serviços ficaram separados, e cidade, endereço e horário estão sempre à vista. O WhatsApp é o caminho principal e já abre com o assunto da página.</p>
        </CaseHead>
        <div className="lana-v2__interfaces"><Picture name="interface-screens" alt="Composição das telas desktop e mobile do redesign" width={600} height={560} /><Picture name="interface-phone" alt="Redesign da Lana apresentado em um celular" width={568} height={560} /></div>
        <figure className="lana-v2__showcase"><div className="lana-v2__video-stage"><DemoVideo src={asset("pneus-lana-web.mp4")} poster={asset("preview-site.webp")} label="demonstração da página de pneus" /></div><figcaption>Página de pneus: produto, marca e cidade no título, e perguntas frequentes no fim.</figcaption></figure>
        <div className="lana-v2__compare-block"><Comparison /><p className="lana-v2__note">Arraste para comparar a primeira versão com o redesign.</p></div>
        <figure className="lana-v2__mobile">
          <div className="lana-v2__mobile-grid">
            <div className="lana-v2__mobile-card lana-v2__mobile-card--interface" role="img" aria-label="Versão mobile da Lana com navegação, página de pneus e contato por WhatsApp">
              <Picture name="mobile-interface" alt="" width={688} height={480} />
            </div>
            <div className="lana-v2__mobile-card lana-v2__mobile-card--phone" role="img" aria-label="Mockup da página mobile da Lana em um celular segurado por uma mão">
              <Picture name="mobile-phone" alt="" width={480} height={480} />
            </div>
          </div>
          <figcaption>No celular, o contato fica ao alcance do polegar.</figcaption>
        </figure>
        <div className="lana-v2__section lana-v2__finding">
          <h3>Conteúdo para o Google e para as IAs</h3>
          <p>Cada vez mais gente pergunta a um assistente de IA onde resolver o carro. O conteúdo foi escrito para ser encontrado, entendido e citado.</p>
          <CaseNotes items={[["Perguntas reais", "Cada página responde às dúvidas que apareceram na pesquisa."], ["Dados iguais", "Endereço, horário e cidade não mudam de uma página para outra."], ["Prova verificável", "Avaliações do Google, Rede Ancora e marcas de pneus no lugar de depoimentos genéricos."]]} />
        </div>
      </section>

      <section className="case-section" aria-labelledby="lana-v2-status">
        <CaseHead id="lana-v2-status" label="Status" title="O que está pronto e o que falta medir">
          <p>Construí o preview com Claude e Codex, a partir dos tokens e componentes do Figma. A documentação cobre histórias de usuário, estrutura das páginas e mensagens de WhatsApp para quem continuar o projeto.</p>
          <ul className="case-links">
            <li><a href={previewUrl} target="_blank" rel="noopener noreferrer">Ver preview<Icon name="arrow-up-right" /></a></li>
            <li><a href="https://lanaautomotiva.com.br" target="_blank" rel="noopener noreferrer">Ver site atual<Icon name="arrow-up-right" /></a></li>
          </ul>
          <p>Olhar os dados antes de desenhar mudou o escopo: o que seria um redesign visual virou uma estratégia de aquisição.</p>
          <p>O projeto está pausado no momento. Faltam as telas de serviços e blog e a publicação no domínio da Lana. Quando estiver no ar, vou acompanhar três hipóteses:</p>
          <ul className="lana-v2__hypotheses">
            <li>A busca orgânica passa dos 34% da primeira versão.</li>
            <li>A página de pneus converte mais cliques pagos em pedidos de orçamento.</li>
            <li>As palavras-chave prioritárias chegam ao top 10 local em 2 meses.</li>
          </ul>
        </CaseHead>
      </section>
    </div>
    <CaseFooter current="lana" />
  </article></main>;
}
