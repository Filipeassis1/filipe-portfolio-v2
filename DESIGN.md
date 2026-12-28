# Portfólio v2: escopo de melhorias

Objetivo: destacar Lana e HubTime, criar a seção Sobre, padronizar a escala visual e dar mais vida ao site sem perder o minimalismo atual. Público assumido: recrutadores e líderes de design.

## Conceito
- Ideia: o portfólio se comporta como um arquivo do Figma; o que você aponta fica selecionado.
- Assinatura: moldura de seleção azul, com 4 alças e a medida real em px, nas capas de Lana e HubTime.
- Verbo de motion: "selecionar e assentar". Entradas curtas, sem quique.
- Referências: Mike Wilcock (prévia do projeto no hover, lista numerada, projetos paralelos separados), G. Colombel, SOTD de 28/10/2026 (transição entre páginas) e Folio N°4.26 (minimalismo). Usamos os princípios, não o visual.

## Limites
- Manter fundo branco, azul `#2f529e`, avatar, assinatura em Grape Nuts, escudo do Cruzeiro, cortina de transição e marquee.
- Sem dependências novas, WebGL, smooth scroll ou cursor customizado.
- Não inventar números, clientes, datas ou resultados. Não alterar imagens nem vídeos.
- Não fazer commit, push ou deploy. Não apagar assets nem CSS antigo.

## 1. Tokens (`styles.css`, em `:root`)
--accent-blue: #2f529e; --text-body: #525252; --text-quiet: #6b6b6b; --ink-strong: #171717;
--type-h1: clamp(32px, 4vw, 40px); --type-h2: clamp(26px, 3vw, 32px); --type-h3: 22px; --type-body-case: 18px (16px até 640px); --type-body: 16px; --type-small: 14px; --type-meta: 13px;
--measure: 720px; --section-space: 96px (64px até 640px); --radius-media: 12px;
--ease-out-strong: cubic-bezier(.23, 1, .32, 1); --ease-in-out-strong: cubic-bezier(.77, 0, .175, 1).
Nenhum texto HTML visível abaixo de 13px. Nenhum texto `#777`, `#8590a2`, `#a3a3a3` ou `#737373` nas páginas ativas.

## 2. Home
Largura de 1200px, igual aos cases. Ordem: hero, Projetos, Sobre, Contato.
- Hero: título de até 46px, preto na ideia principal e cinza no complemento, com o avatar e o símbolo azul de componente dentro da frase. Sem telas de projeto no título.
- Outros projetos usam capa, em duas colunas.
- Sobre: título à esquerda (5/12) e conteúdo à direita (7/12).
- Frase: "UX/UI Designer de produtos B2B e SaaS. Do requisito ao design system, com um pé no código." (16px)
- Botões: "Currículo" (`/filipe-assis-curriculo.pdf`, nova aba; o arquivo é fornecido à parte) e "Copiar e-mail" / "E-mail copiado!". Se o clipboard falhar, abrir `mailto:`.
- Local: "Belo Horizonte, MG". Redes: LinkedIn, Instagram, X.
- Sem abas (28/12/2026): Projetos e Sobre ficam na mesma página, e o menu flutuante leva a `#projetos` e `#sobre`.

### Seção Projetos
"Projetos principais" (h2, 14px): duas capas empilhadas, a capa inteira é link.
- Lana Automotiva, `/assets/lana-v2/cover-process.png` (1200x440): "34% das sessões já vinham da busca, sem nenhum trabalho de SEO. Usei esse dado para redesenhar o site como canal de aquisição local." Tags: Pesquisa · UX/UI · Design System · SEO
- HubTime, `/assets/hubtime-v2/hero-overview.png` (1216x440): "Sistema de gestão para o setor de relógios. Dos requisitos com o PM ao design system documentado no Storybook." Tags: Fluxos · UX/UI · Design System
"Outros projetos" (h2): Naura Couto e Elev Visual com o ContentCard. Depois, a marquee sem `lana-404` e sem `hubtime-order`. Recalcular `--marquee-cycle`, a constante 2244 do JS, o deslocamento de 1134px e a duração, mantendo a velocidade atual (cerca de 36px/s). A palavra "Playground" some da interface.

### Seção Sobre
Texto (16px/1.6):
1. "Sou UX/UI Designer em Belo Horizonte. Transformo regras de negócio em fluxos, protótipos e interfaces, trabalhando junto com produto e engenharia."
2. "Comecei perto do código, criando sites e landing pages. Por isso desenho pensando em como a tela será construída, com tokens, componentes e documentação."
3. "Uso IA para acelerar pesquisa, prototipação e desenvolvimento. As prioridades e decisões de design continuam comigo."

Experiência (h2), nesta ordem, cada uma com lista de 2 itens:
- UX/UI Designer, Gabuldev, "Jun 2026 – atual". "Transformo requisitos de idealizadores e gerentes de produto em fluxos e interfaces para produtos B2B e SaaS." / "Estruturei um design system no Figma com componentes, variantes e tokens para padronizar interfaces entre produtos."
- UX/UI Designer, Nektahub, "Jan 2026 – jun 2026". "Projetei interfaces e páginas de vendas para infoprodutos, com atenção à hierarquia, à clareza da oferta e à conversão." / "Mapeei a jornada da captação à venda para orientar a criação das páginas."
- Web e UI Designer, Devsi Tecnologia, "Jan 2025 – set 2025". "Criei protótipos navegáveis para validar fluxos e interfaces antes do desenvolvimento." / "Desenvolvi landing pages responsivas e implementei interfaces em WordPress e Elementor."

Formação e cursos (h2):
- Análise e Desenvolvimento de Sistemas, UNINTER, 2025 – 2027
- UX/UI e Design System, UI Boost, em andamento, 2026
- UX/UI Design e Front-End, Origamid, em andamento, 2025 (sem ícone: não há asset)
- User Experience (UX), FIAP, 2023

Habilidades (h2), lista de definição:
- Design: UX/UI, design systems, prototipação, fluxos de usuário, handoff, design responsivo
- Ferramentas: Figma, FigJam, Storybook, Notion, ClickUp, PostHog, Clarity, Google Analytics
- Front-end: HTML, CSS, SCSS, JavaScript, Vue, Git, WordPress
- IA: Claude, Codex, ChatGPT, Gemini, Cursor

## 3. Motion
| Onde | Comportamento |
|---|---|
| Capas principais | `SelectionFrame`: opacity 0→1 e scale 1.015→1, 200ms, ease-out-strong; saída 140ms. Contorno 1.5px azul, 4 alças brancas de 7px, etiqueta azul embaixo com "L × A" medidos por ResizeObserver. A imagem escala até 1.02 dentro da máscara, 400ms. A moldura fica fora da máscara. |
| Projetos e Sobre | Só a entrada: opacity e 8px, 220ms |
| ContentCard | O fundo do hover vira `::before` com inset lateral de -16px e opacity. Remover a animação de padding, que causa reflow. No mobile, sem inset negativo |
| Botões | `:active` scale .97, 140ms. O ícone anda 2px no hover |
| Copiar e-mail | Troca de texto com opacity e blur(2px), 180ms, sem mudar a largura do botão |
| Marquee | Pausa no hover e no foco |
| Cases | Barra de progresso de leitura de 2px no topo (`scaleX`), azul. Figuras abaixo da dobra entram com `useRevealScope`; a capa não anima |

Hover só em `@media (hover: hover) and (pointer: fine)`, com equivalente em `:focus-visible`. Em `prefers-reduced-motion`, sem deslocamento nem escala; a moldura aparece direto. Animar só transform, opacity e filter.
Descartado: contadores nos números (atrapalham a leitura), cursor customizado, parallax novo, texto animado letra a letra.

## 4. Cases
- H1, H2, H3, corpo, legendas, raio e espaço entre seções seguem os tokens nas quatro páginas.
- Lana e HubTime: mídia até 1200px; títulos e parágrafos de seção com `max-width: var(--measure)`, alinhados à esquerda. Cards e textos em colunas usam a largura da coluna.
- Elev e Naura: coluna única de 720px, porque a capa da Naura tem só 661px de largura e ficaria borrada em 1200px.
- H1 de Elev e Naura em caixa normal: "Elev Visual", "Naura Couto".
- Comparador da Lana: etiquetas "V1" e "Redesign" nos lados corretos, conferidas na imagem.
- `CaseFooter` nas quatro páginas: "Próximo projeto" com link grande e o botão de copiar e-mail. Ordem: HubTime, Lana, Naura, Elev, HubTime.
- Links externos com `target="_blank"` e `rel="noopener noreferrer"`.

Textos seguros para corrigir:
- Lana: "Google ADS" vira "Google Ads". Na legenda do sitemap, "da página única da v1" vira "das 3 páginas da v1". No bloco V2, manter só "Páginas otimizadas por keyword local, cada uma com contato de WhatsApp específico."
- HubTime: "Do figma ao código" vira "Do Figma ao código"; o H2 "Do design ao código" vira "Um design system que chega ao código". Remover "Atualizações em breve".
- Naura: remover o parágrafo final copiado da Elev ("A Naura Couto foi um exercício...").
- Elev: em Entregáveis, "IA" vira "Arquitetura da informação".

Dependem do Filipe, não alterar:
- Lana: 7 ou 9 sites no benchmark; status real (pausado ou em desenvolvimento).
- HubTime: mês de início; permissão para mostrar a call e o documento de requisitos; 2 ou 3 decisões de design.

## 5. SEO básico
`<meta name="description">` própria em `index.html` e nas quatro páginas de `projects/`, com fatos deste documento ou do case.

## Aceite
- `npm run build` passa; nenhum erro no console nas 5 páginas.
- Sem rolagem horizontal em 390, 768 e 1440px.
- Abas, links e comparador funcionam pelo teclado, com foco visível.
- Com reduced motion, todo o conteúdo aparece.

## Atualização de 26/12/2026: cases em largura cheia

Substitui a coluna de 720px de Naura e Elev descrita acima.

- Os quatro cases usam `src/CaseLayout.jsx` e `src/case.css`: quadro de 1200px, margem fluida de 20 a 48px.
- Seções: título à esquerda (5/12) e texto à direita (7/12, até 720px); uma coluna abaixo de 900px.
- Capas em WebP com versão de 800px para celular, carregadas com prioridade.
- Copy: frases curtas, sem travessão, só fatos visíveis nas telas ou nos sites publicados.

## Atualização de 27/12/2026: imagens, títulos e motion

- Capas: proporção 1200 × 440 no desktop e 3 × 2 no celular, em todos os cases e na home. Raio de mídia: 12px.
- Títulos em Archivo e o restante em Inter. Grape Nuts fica só na assinatura.
- Cada seção tem etiqueta com um ícone próprio do tipo de seção (mapa em `CaseLayout.jsx`).
- Motion: palavras do título sobem, texto entra em foco, capa assenta, menu flutuante após 420px, galeria arrastável e próximo projeto com a moldura. Referência: servuloaires.com.br, só como inspiração.
- Pendente: exportar em 2x do Figma `cd9cfkMDZiZbV17A6txLnC` as imagens que existem só em 1x (todo o HubTime, capas, sitemap v1, comparador e galeria da home).

- Abertura dos cases: título (8/12) e apresentação (4/12) lado a lado, breadcrumb na linha da marca e resumo com Problema, O que fiz e Onde está.
- Lana tem 6 seções (Contexto, Pesquisa, Arquitetura, Design system, Interface, Status). HubTime mostra o processo antes da solução.
- O documento de requisitos e a reunião do HubTime não devem voltar ao site, por decisão do Filipe.

## Atualização de 27/12/2026: fluxo da OS no case do HubTime

- Seções: Desafio, Processo, Fluxo da OS, Diagnóstico, Decisões, Design system, Status.
- `StepViewer` repete o stepper segmentado do produto (azul-marinho feito, dourado atual). `DemoVideo` é o player único dos cases, com botão de pausa.
- Telas capturadas do protótipo em 2x, com dados fictícios. O QR code fica desfocado porque abre o protótipo. O termo do cliente não entra, porque cita o nome da empresa.
- Ícones: só Phosphor regular, via `Icon.jsx`, a mesma família do HubTime. Sem caracteres como seta nem SVG avulso.
- Habilidades (`SkillsList.jsx`): conceitos abrem um popup com o projeto; marcas mostram o logo ao lado do nome. Só vira link o que aparece no case de destino.
- Hierarquia: seção até 40px, título de projeto 22px. Espaço entre seções de 112 a 160px, 88px no celular.

## Atualização de 28/12/2026: contato

- O botão principal do site é "Entrar em contato" (hero, menu e fim dos cases) e leva a `/#contato`. "Copiar e-mail" fica só dentro da seção de contato.
- `ContactSection` fecha a home e substitui o rodapé. O formulário abre o app de e-mail com a mensagem pronta, porque o site não tem backend. Envio direto depende de um serviço de e-mail.
- Contato: título no tamanho padrão de seção, "Copiar e-mail" como link branco e feixes de luz (azul e dourado) em movimento lento.
- Hero: o complemento do título alterna a cada 3,6s entre "do requisito ao design system", "do requisito ao código", "da pesquisa ao protótipo" e "da pesquisa à entrega", cada um com ícone animado (`RotatingPhrase.jsx`). Pausa com o mouse em cima e fica parado com movimento reduzido.
