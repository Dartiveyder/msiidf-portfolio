import type { Lang } from "@/components/Navbar";

export type { Lang };

export type Heading = { title: string; highlight: string };

export type ImpactMetric = {
  value: string;
  label?: string;
  description?: string;
};

export type CaseStudy = {
  /** Optional lead line shown under the H1 on the project's hero. */
  heroSubtitle?: string;
  /** Optional context callout, e.g. clarifying this was one of several works done for a company/product. */
  note?: string;
  role?: string;
  period?: string;
  type?: string;
  skills?: string[];
  problem: string;
  solution: string;
  impact: ImpactMetric[];
  /** Markdown body for the process/development section — headings, paragraphs, images, quotes. */
  body: string;
};

export type Project = {
  slug: string;
  /** "produtos" = UX/product design case studies, "sites" = built websites and landing pages. */
  category: "produtos" | "sites";
  icon: string;
  image?: string;
  /** Overrides the default alt text (project name) for the cover image. */
  imageAlt?: string;
  tools?: string[];
  externalUrl?: string;
  /** Overrides the default "visit site" label for this project's external-link button. */
  externalUrlLabel?: string;
  requestAccess?: boolean;
  /** Overrides the default "/contato" destination for the request-access button. */
  requestAccessHref?: string;
  /** If true, the request-access button prompts for a password, checked server-side against the project's slug via /api/request-access. */
  requestAccessPassword?: boolean;
  /** Overrides the default "Solicitar acesso" label for this project's request-access button. */
  requestAccessLabel?: string;
  /** Extra plain-download buttons on the detail page (no password gate), e.g. multiple source documents. */
  downloads?: { label: string; href: string }[];
  name: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  caseStudy?: CaseStudy;
};

type ProjectMeta = Omit<Project, "name" | "title" | "summary" | "description" | "tags" | "caseStudy" | "externalUrlLabel" | "imageAlt" | "requestAccessLabel" | "downloads">;
type ProjectText = Pick<Project, "name" | "title" | "summary" | "description" | "tags" | "caseStudy" | "externalUrlLabel" | "imageAlt" | "requestAccessLabel" | "downloads">;

const projectsMeta: ProjectMeta[] = [
  {
    slug: "pesquisa-ux-publicidade-emocional",
    category: "produtos",
    icon: "🎓",
    image: "/assets/pesquisa-cover.png",
    tools: ["Google Forms"],
  },
  {
    slug: "flow",
    category: "produtos",
    icon: "/assets/flow-icon.png",
    image: "/assets/flow-screenshot.png",
    tools: ["Figma", "Clarity", "Teams", "ChatGPT"],
    requestAccess: true,
    requestAccessPassword: true,
  },
  {
    slug: "jobfy",
    category: "produtos",
    icon: "/assets/jobfy-icon.png",
    image: "/assets/jobfy-screenshot.png",
    tools: ["Figma", "Clarity", "Teams", "ChatGPT"],
    requestAccess: true,
    requestAccessPassword: true,
  },
  {
    slug: "delivery-de-roupas",
    category: "produtos",
    icon: "/assets/malla-icon.png",
    image: "/assets/delivery-roupas-screenshot.png",
    tools: ["Figma", "Maze"],
    externalUrl: "https://malladelivery.notion.site/Ol-9dddcadd87c041f5b826db06044bc291",
  },
  {
    slug: "nfg",
    category: "produtos",
    icon: "/assets/nfg-icon.png",
    image: "/assets/nfg-hero.png",
    externalUrl: "https://www.behance.net/gallery/198699925/Redesign-NFG-Nota-Fiscal-Gaucha",
  },
  {
    slug: "altiva",
    category: "sites",
    icon: "🏛️",
    image: "/assets/altiva-cover.png",
    tools: ["Claude", "Claude Code", "Next.js", "Vercel"],
    externalUrl: "https://altiva-nine.vercel.app",
  },
  {
    slug: "atelie-cumaru",
    category: "sites",
    icon: "🪵",
    image: "/assets/cumaru-cover.png",
    tools: ["Claude", "Claude Code", "Next.js", "Vercel"],
    externalUrl: "https://atelie-cumaru.vercel.app",
  },
  {
    slug: "ecosun",
    category: "sites",
    icon: "☀️",
    image: "/assets/ecosun-cover.png",
    tools: ["HTML", "CSS", "JavaScript", "Claude Code", "Vercel"],
    externalUrl: "https://ecosun-energia.vercel.app",
  },
  {
    slug: "nicolash",
    category: "sites",
    icon: "💅",
    image: "/assets/nicolash-cover.png",
    tools: ["Claude Code", "Vercel", "HostGator", "cPanel"],
  },
  {
    slug: "msiidf",
    category: "produtos",
    icon: "/assets/msiidf-icon.png",
    image: "/assets/msiidf-cover.png",
    tools: ["Figma"],
    externalUrl: "https://www.behance.net/gallery/159696863/MSIIDF",
  },
  {
    slug: "fighterx",
    category: "sites",
    icon: "/assets/fighterx-icon.png",
    image: "/assets/fighterx-screenshot.png",
    tools: ["Figma", "Framer"],
    externalUrl: "https://numerical-path-424890.framer.app/",
  },
  {
    slug: "universal-streaming",
    category: "sites",
    icon: "/assets/universal-streaming-icon.png",
    image: "/assets/universal-screenshot.png",
    tools: ["Figma", "Framer"],
    externalUrl: "https://universalport.framer.website/",
  },
];

const projectsText: Record<Lang, Record<string, ProjectText>> = {
  pt: {
    flow: {
      name: "Flow",
      title: "Sistema ERP",
      summary: "Sistema ERP voltado para o RH, Folha de pagamento, Ponto, Férias, Saúde e Segurança do Trabalho.",
      description:
        "Sistema ERP voltado para o RH, Folha de pagamento, Ponto, Férias, Saúde e Segurança do Trabalho, melhoria de fluxos e UI de sistema.",
      tags: ["ERP", "RH", "Sistemas complexos"],
      requestAccessLabel: "BAIXAR PROJETO",
      caseStudy: {
        heroSubtitle: "Redesign do módulo de Frequência do FLOW, sistema de gestão de RH e ponto",
        note: "Este case apresenta um dos trabalhos que desenvolvi para o FLOW, sistema de gestão de RH, ponto e folha de pagamento.",
        role: "UX/UI Designer",
        type: "Produto B2B · Sistemas de RH e Ponto",
        skills: ["Pesquisa com usuários", "Auditoria de UI", "Design de interação", "Design system", "Prototipação"],
        problem:
          "O módulo de Frequência do FLOW acumulava problemas de contraste, legibilidade e hierarquia visual: ícones fora de padrão e repetidos, pesos de texto inconsistentes entre botões, componentes muito próximos sem hierarquia clara, alertas grandes demais ocupando espaço de ação, e uma tabela que dominava a tela principal mesmo sendo usada com pouca frequência.\n\nAntes de qualquer decisão de redesign, conduzimos pesquisas qualitativas com clientes usuários do sistema para entender o fluxo de uso real e as dores com a usabilidade atual. As entrevistas revelaram atritos consistentes: correções de ponto feitas dia a dia em vez de em lote, navegação entre múltiplos módulos só para lançar um atestado, ausência de uma calculadora de ponto nativa (dependência de um app externo), impossibilidade de ajustar a escala de vários colaboradores de uma vez, e mensagens de erro que não explicavam causa, impacto ou como corrigir.",
        solution:
          "A partir da auditoria de interface e das entrevistas, priorizamos as dores com maior impacto no dia a dia dos usuários e redesenhamos o módulo de Frequência junto com ajustes na plataforma FLOW como um todo. Padronizamos ícones e cores em toda a plataforma, reorganizamos o header agrupando as opções de conta dentro de configurações, e adicionamos um campo de busca entre módulos.\n\nNo módulo de Frequência, o acesso passou a abrir uma lista de empresa, estabelecimento e contrato — em vez da tabela diretamente — permitindo abrir múltiplos contratos ao mesmo tempo, com breadcrumbs para orientação. Adicionamos filtros e busca de registros, seleção de dias por tipo, confirmação e edição de múltiplas marcações de uma vez, e destaque visual para os dias com marcação programada ou digitada, reduzindo o tempo necessário para encontrar e corrigir inconsistências na tabela.",
        impact: [
          {
            value: "01",
            label: "Correção de ponto em lote",
            description:
              "Seleção, confirmação e edição de múltiplos dias de uma vez, no lugar do lançamento de justificativas dia a dia.",
          },
          {
            value: "02",
            label: "Navegação simplificada",
            description:
              "Breadcrumbs, filtros e abertura de múltiplos contratos reduzem a necessidade de alternar entre módulos para tarefas do dia a dia.",
          },
          {
            value: "03",
            label: "Identidade visual padronizada",
            description:
              "Ícones, cores e pesos de texto unificados em toda a plataforma, substituindo os múltiplos padrões identificados na auditoria de interface.",
          },
        ],
        body: `## Descoberta

Antes de redesenhar qualquer tela, conduzimos pesquisas qualitativas com clientes usuários do sistema, buscando identificar pontos de atrito no fluxo de uso e entender como as informações eram interpretadas no dia a dia.

As entrevistas revelaram dores recorrentes: correções de ponto lançadas dia por dia em vez de em lote, dificuldade em separar faltas justificadas de injustificadas, ausência de uma calculadora de ponto nativa, impossibilidade de ajustar a escala de vários colaboradores de uma vez, e a necessidade de navegar entre múltiplos módulos só para lançar um atestado ou consultar documentos.

> Boa parte das dores não vinha de funcionalidades ausentes, mas da forma como as tarefas do dia a dia estavam distribuídas entre módulos diferentes.

![Insights da pesquisa qualitativa com os principais pontos de atrito relatados pelos usuários](/assets/flow-insights.png)

## Problemas identificados

Em paralelo à pesquisa, uma auditoria de interface mapeou inconsistências visuais que afetavam a clareza do sistema: quatro tipos de ícone distintos em uso, pesos de texto diferentes entre botões, componentes muito próximos sem hierarquia clara, alertas ocupando espaço de ação desproporcional ao seu conteúdo, e uma tabela que dominava a tela principal mesmo sendo consultada com pouca frequência.

![Auditoria de interface apontando sobrecarga visual, alertas grandes e uso ineficiente do espaço de tela](/assets/flow-problemas.png)

Cruzando os achados da pesquisa com a auditoria, priorizamos as dores com maior impacto no uso diário para orientar o redesign, em vez de tentar resolver tudo de uma vez.

## Mudanças na plataforma

Para reduzir a sobrecarga visual identificada na auditoria, padronizamos ícones e cores em toda a plataforma FLOW, usando uma única biblioteca no lugar dos quatro padrões distintos em uso. O header foi reorganizado, agrupando as opções de conta dentro de configurações para diminuir sua carga visual, e um campo de busca entre módulos foi adicionado para reduzir a dependência de navegação manual pelos menus.

![Interface do módulo de Frequência do FLOW](/assets/flow-screenshot.png)

## Mudanças no módulo de Frequência

O acesso ao módulo passou a abrir uma lista de empresa, estabelecimento e contrato, em vez da tabela diretamente — permitindo abrir mais de um contrato ao mesmo tempo, com breadcrumbs para orientar a navegação. Adicionamos um campo de busca de registros e filtros para facilitar a visualização de inconsistências.

Para reduzir o retrabalho relatado nas entrevistas, passou a ser possível selecionar dias por tipo, confirmar e editar múltiplas marcações de uma só vez, no lugar de justificar dia por dia. Dias com marcação programada ou digitada passaram a ter destaque visual, e o peso do texto na tabela foi ajustado para reforçar a hierarquia entre as informações.

## Próximos passos

Como evolução do projeto, os próximos passos envolvem validar as mudanças com testes de usabilidade junto aos clientes entrevistados, acompanhar métricas de uso do módulo redesenhado após o lançamento, e aplicar a mesma padronização visual aos demais módulos do FLOW que ainda não passaram pelo redesign.`,
      },
    },
    jobfy: {
      name: "Jobfy",
      title: "Recrutamento e seleção",
      summary:
        "Criação de currículos com uma experiência guiada por IA, oferecendo templates, e personalização focada em empregabilidade.",
      description:
        "Criação de currículos com uma experiência guiada por IA, oferecendo templates, e personalização focada em empregabilidade. Interface intuitiva e feedback em tempo real garantem adaptação fácil do usuário em todas as etapas.",
      tags: ["Product Design", "IA", "Recrutamento"],
      requestAccessLabel: "BAIXAR PROJETO",
      caseStudy: {
        note:
          "Este case apresenta um dos trabalhos que desenvolvi para a Jobfy durante minha atuação como UX/UI Designer.",
        role: "UX/UI Designer",
        type: "Produto B2C · Recrutamento",
        skills: [
          "Discovery",
          "Análise de dados",
          "Arquitetura da informação",
          "Prototipação",
          "Design system",
        ],
        problem:
          "A jornada de criação de perfil e as etapas de processos seletivos na Jobfy pediam muito tempo e atenção do candidato, o que aumentava o abandono antes da conclusão.",
        solution:
          "Analisei sessões de uso no Microsoft Clarity para mapear pontos de atrito reais, não presumidos. A partir disso, redesenhei a jornada de criação de perfil, reduzindo etapas e reorganizando as informações por prioridade, e reestruturei a arquitetura de informação de criação de vagas e gestão de candidatos. Também documentei componentes, estados de carregamento, sucesso, erro e restrições de acesso, criando uma base mais consistente para o time de desenvolvimento.",
        impact: [
          {
            value: "37%",
            label: "Redução no tempo de criação de perfil",
            description: "Menos etapas e informações priorizadas tornaram o cadastro mais rápido de concluir.",
          },
          {
            value: "+1M",
            label: "Usuários impactados",
            description: "Soluções de recrutamento e seleção usadas por mais de 1 milhão de pessoas.",
          },
          {
            value: "90%",
            label: "Satisfação dos usuários",
            description: "Medida a partir de metodologias centradas no usuário e estudos de comportamento.",
          },
        ],
        body: `## Descoberta

Antes de desenhar qualquer tela, o objetivo era entender onde exatamente os candidatos travavam. Analisei sessões gravadas no Microsoft Clarity, mapeando cliques, tempo parado em cada campo e pontos de saída do fluxo.

Os dados mostraram um padrão claro: a maior parte do abandono acontecia nos primeiros passos do cadastro, antes mesmo do candidato ver algum valor da plataforma.

> Os primeiros minutos definiam se o candidato continuava ou desistia — e era exatamente ali que o fluxo pedia mais esforço.

![Tela do produto Jobfy](/assets/jobfy-screenshot.png)

## Redesenho da jornada

Com os pontos de atrito mapeados, priorizei o que realmente precisava ser preenchido logo no início e adiei campos secundários para depois que o candidato já tivesse visto valor na plataforma. Reorganizei a arquitetura de informação da criação de vagas e da gestão de candidatos para os recrutadores, com hierarquias visuais mais claras entre o que exigia ação imediata e o que era só acompanhamento.

Cada decisão de fluxo foi validada com protótipos navegáveis antes de ir para alta fidelidade, reduzindo retrabalho e alinhando expectativas com o time de produto.

Não foi possível retirar todos os campos ou dividir etapas no cadastro do usuário, pois muitos dos dados solicitados eram obrigatórios para o sistema.

![Mapa de calor do Microsoft Clarity usado para reorganizar o menu lateral por frequência de uso](/assets/jobfy-heatmap.png)

## Design system e handoff

Para reduzir divergências entre o Figma e o que era efetivamente entregue, documentei componentes e todos os seus estados: carregamento, sucesso, erro, ausência de dados e restrições de acesso, junto com especificações de comportamento e regras de interação. Isso deu ao time de desenvolvimento uma referência única, sem depender de decisões implícitas durante a implementação.

![Especificação de componente com estados e regras de interação documentadas](/assets/jobfy-design-system.png)

## Resultados e aprendizados

Com o fluxo de criação de perfil mais enxuto, o tempo necessário para concluir o cadastro caiu 37%. Mais do que o número em si, o processo confirmou algo importante: boa parte dos problemas de abandono não estava na interface em si, mas na ordem e na priorização das informações pedidas, uma lição que passou a orientar outros fluxos da plataforma.`,
      },
    },
    "delivery-de-roupas": {
      name: "App de Delivery de Roupas",
      title: "Case Malla",
      summary: "Case para um app de delivery de roupas, explorando idealização, descoberta, validação e prototipação.",
      description:
        "Case para um app de delivery de roupas, explorando todas as etapas do processo: idealização, descoberta, validação e prototipação. Decisões embasadas em pesquisa, insights de usuários e testes, entregando uma solução validada, escalável e centrada no usuário.",
      tags: ["Discovery", "Prototipação", "Pesquisa"],
      caseStudy: {
        role: "UX Designer",
        type: "Estudo de caso · Fashion delivery",
        skills: ["Design Thinking", "Pesquisa (quali e quanti)", "Mapa de empatia", "Prototipação", "Testes de usabilidade"],
        problem:
          "Pequenos negócios de roupas foram duramente afetados pela pandemia: no primeiro quadrimestre de 2021, 43.736 empresas do varejo de vestuário fecharam e 84% das que continuaram abertas registraram queda no faturamento. Ao mesmo tempo, o consumidor migrava para o digital, mas esbarrava em uma barreira recorrente: o medo da roupa não servir. Entre os entrevistados que compravam roupas online, 60% já haviam desistido de uma compra por esse motivo, e 38% precisaram trocar ou devolver um produto.",
        solution:
          "A partir de entrevistas com consumidores e pequenos lojistas, identificamos uma tendência já usada por marcas de grife: o fashion delivery, ou \"malinha\", em que o cliente experimenta as peças em casa antes de decidir a compra. Desenhamos o Malla, um aplicativo mobile que leva esse serviço para pequenos varejistas de roupas, priorizando funcionalidades com o método MoSCoW e validando o fluxo com wireframes, protótipos de alta fidelidade e testes de usabilidade no Maze.",
        impact: [
          {
            value: "92%",
            label: "Compram roupas pelo celular",
            description: "Entre os entrevistados que compram roupas online, a maioria usa o smartphone — decisivo para a escolha por um app mobile.",
          },
          {
            value: "60%",
            label: "Já desistiram de comprar por medo",
            description: "Consumidores que já deixaram de finalizar uma compra online com medo da roupa não servir.",
          },
          {
            value: "38%",
            label: "Precisaram trocar ou devolver",
            description: "Parcela dos compradores online que precisou solicitar troca ou devolução de uma peça.",
          },
        ],
        body: `## Empatização

O projeto nasceu durante a pandemia, quando pequenos negócios de roupas foram obrigados a fechar as portas ou migrar para o digital sem preparo. Conduzimos uma pesquisa quantitativa com 173 pessoas e uma pesquisa qualitativa para entender o comportamento de quem compra roupas online.

Os dados confirmaram um padrão: o medo de a peça não servir era o principal freio da compra online, e o processo de troca ou devolução era visto como desgastante tanto por quem compra quanto, presumivelmente, por quem vende.

> Marcas que ainda não encontraram novas formas de chegar ao consumidor precisam correr ou ficarão para trás.

## Definição

Organizamos os relatos das entrevistas em um mapa de empatia e consolidamos os padrões em uma persona: a Ana, uma consumidora que passou a comprar roupas online durante a pandemia, mas que tem medo de a peça não servir e desconfia das lojas. Ao mapear a jornada da Ana, ficou claro que o momento mais crítico era entre o recebimento do produto e o pós-compra, exatamente onde a expectativa se rompe.

A partir disso, definimos o objetivo do projeto: aumentar o faturamento dos pequenos negócios de roupas com tecnologia e novas tendências de consumo, garantindo assertividade no momento da escolha para que o consumidor finalize a compra com confiança.

## Ideação

Em vez de partir para um brainstorming aberto, buscamos o que já vinha funcionando no mercado. Encontramos o fashion delivery, ou "malinha", um serviço em que o cliente experimenta peças em casa antes de decidir a compra, já usado por marcas de grife havia alguns anos. O problema: esse tipo de serviço era, até então, quase exclusivo para um público de renda mais alta.

A oportunidade ficou clara: e se a gente democratizasse o acesso ao fashion delivery, formalizando esse serviço em um aplicativo acessível para pequenos varejistas e consumidores de todas as classes? Mapeamos o fluxo atual de solicitação de malinha praticado informalmente por lojistas, priorizamos funcionalidades com o método MoSCoW e desenhamos o fluxo do usuário do app.

## Prototipação

Como 92% das pessoas que compram roupa online no nosso estudo usam o celular para isso, a decisão por um aplicativo mobile foi natural. Partimos de wireframes baseados em benchmarking de apps de moda, e até de aluguel de carro, e evoluímos para uma interface de alta fidelidade, testada com usuários reais na ferramenta Maze.

![Tela do produto Malla](/assets/delivery-roupas-screenshot.png)

Os testes de usabilidade validaram o fluxo principal de solicitação da malinha e trouxeram ajustes finos antes da entrega do protótipo navegável em alta fidelidade.

## Próximos passos

Como próximos passos, mapeamos a necessidade de pesquisar diretamente com os pequenos varejistas, e não só com os consumidores, criar uma versão em que o cliente monte sua própria malinha sem depender de um teste de estilo, e definir como funcionaria a logística de entrega e devolução das peças.`,
      },
    },
    nfg: {
      name: "NFG — Nota Fiscal Gaúcha",
      title: "Redesign Nota Fiscal Gaúcha",
      summary:
        "Redesign focado em acessibilidade, clareza e usabilidade, identificando falhas críticas de contraste e hierarquia visual.",
      description:
        "Redesign focado em acessibilidade, clareza e usabilidade. Identificação de falhas críticas de contraste, legibilidade e hierarquia visual. Melhoria na arquitetura de informação, padrões visuais e áreas de toque pensando em eficiência e inclusão.",
      tags: ["Acessibilidade", "Redesign", "Governo"],
      caseStudy: {
        heroSubtitle: "Uma experiência mais acessível, legível e consistente",
        problem:
          "O NFG — Nota Fiscal Gaúcha apresentava falhas críticas de contraste, hierarquia visual e padronização em suas principais telas. Botões com áreas de toque pequenas, textos com baixo contraste e componentes sem prioridade visual clara dificultavam tarefas simples, como fazer login, resgatar um prêmio ou acompanhar o cálculo de uma recompensa.",
        solution:
          "O redesign concentrou esforços em três frentes: corrigir os problemas de contraste e legibilidade identificados na auditoria, reorganizar a hierarquia de informação das telas com base na importância real de cada elemento, e padronizar componentes, tipografia e cores em um sistema visual único para todo o aplicativo.",
        impact: [
          {
            value: "Mais legibilidade",
            description: "Correção das falhas de contraste e hierarquia visual identificadas na interface anterior, tornando as informações mais fáceis de ler.",
          },
          {
            value: "Menos esforço",
            description: "Áreas de toque maiores e fluxos mais diretos, reduzindo o esforço necessário para completar as tarefas mais comuns do aplicativo.",
          },
          {
            value: "Mais consistência",
            description: "Padronização de componentes, ícones e tipografia em todas as telas, tornando a experiência mais previsível.",
          },
        ],
        body: `## Diagnóstico da experiência

O NFG — Nota Fiscal Gaúcha é o aplicativo do programa de cidadania fiscal do Rio Grande do Sul, que permite consultar notas fiscais, participar de sorteios e resgatar prêmios. O redesign partiu de uma auditoria das principais telas do aplicativo em uso: login, página inicial, Meus Prêmios e Receita Certa, avaliando contraste, hierarquia visual, consistência de padrões e áreas de toque.

## Principais problemas encontrados

Na tela de login, os botões de "Entrar" e "Cadastre-se" tinham uma área de clique menor que 40px, e a opção de recuperar senha ficava praticamente escondida por causa do baixo contraste com o fundo.

![Login antes do redesign](/assets/nfg-login-antes.png)

Na página inicial, os botões da barra de navegação não estavam alinhados, o ícone de perfil seguia um padrão diferente dos demais cards, as margens não eram padronizadas, os ícones usavam uma fonte serifada que prejudicava a leitura, e não havia nenhuma notificação evidente para o usuário.

![Página inicial antes do redesign](/assets/nfg-home.png)

Em Meus Prêmios, o botão de resgate também tinha uma área de clique ruim, todos os componentes da tela tinham o mesmo peso visual mesmo com importâncias diferentes, e a quantidade de notas já pagas não ficava evidente.

![Meus Prêmios antes do redesign](/assets/nfg-meus-premios.png)

Em Receita Certa, o contraste do texto dificultava a leitura, o sorteio ainda a calcular tinha a mesma prioridade visual dos já distribuídos, a data de previsão do cálculo não tinha destaque proporcional à sua importância, e os itens da lista não tinham espaçamento entre si.

![Receita Certa antes do redesign](/assets/nfg-receita-certa.png)

## Redesenho da jornada

Com os problemas mapeados, o foco passou a ser reorganizar cada tela pela importância real da informação para o usuário, em vez de manter a ordem herdada da versão anterior. Isso incluiu reagrupar os cards da página inicial, destacar o que exige ação, como resgatar um prêmio ou acompanhar um cálculo pendente, e simplificar o que é só consulta.

## Hierarquia da informação

Cards foram alinhados ao centro e padronizados em tamanho, margens e espaçamento, para que a leitura da tela não dependesse de adivinhar qual elemento é mais importante. Nas telas de listagem, como Receita Certa, os itens passaram a ter espaçamento e agrupamento visual consistentes entre si.

## Acessibilidade e legibilidade

A tipografia foi trocada para a Inter em todo o aplicativo, substituindo a fonte serifada usada nos ícones da página inicial, priorizando legibilidade em diferentes tamanhos de tela. Também foram ajustados os contrastes de texto que dificultavam a leitura, como o da opção de recuperar senha e das informações da Receita Certa.

![Sistema tipográfico](/assets/nfg-tipografia.png)

## Sistema visual

A paleta de cores existente foi mantida e organizada como referência formal para o time: um azul principal (#005E9B), um laranja de destaque (#E88625), além de neutros (#141414 e #FAFAFA) e um azul secundário (#00A9D5) para estados e realces.

![Paleta de cores](/assets/nfg-paleta-cores.png)

## Componentes e estados

Os botões de ação, como "Entrar" e "Cadastrar", ganharam uma área de toque de 48px, e o botão de recuperar senha passou a ter mais contraste e destaque junto das demais opções da tela. Notificações também passaram a ser sinalizadas de forma visível na navegação.

![Login depois do redesign](/assets/nfg-login-depois.png)

## Resultados e aprendizados

O redesign resultou em telas mais legíveis, com áreas de toque adequadas e um sistema visual consistente entre páginas que antes seguiam padrões diferentes. Ficou claro que boa parte dos problemas de usabilidade do aplicativo não vinha de funcionalidades ausentes, mas da falta de padronização entre telas construídas em momentos diferentes, reforçando a importância de um sistema visual documentado desde o início de um produto.`,
      },
    },
    nicolash: {
      name: "Nicolash",
      title: "Agendamento online com painel administrativo",
      summary:
        "Sistema completo de agendamento online, com painel administrativo e dados criptografados, do design à publicação com Claude Code.",
      description:
        "Construção de ponta a ponta com Claude Code: de um handoff de design a um sistema de agendamento online, painel administrativo mobile-first e criptografia de dados, migrado de Next.js/Vercel para PHP/MySQL na HostGator para reduzir o custo de hospedagem.",
      tags: ["Desenvolvimento full-stack", "Claude Code", "Produto"],
      imageAlt:
        "Mockup de um aplicativo de agendamento online para um estúdio de beleza, com calendário, horários disponíveis e painel administrativo.",
      caseStudy: {
        heroSubtitle:
          "Como um estúdio de beleza foi do zero a um sistema de agendamento online com painel administrativo, construído do início à publicação com Claude Code",
        note: "Este case documenta, de forma didática, uma jornada real de desenvolvimento com Claude Code, do design à publicação. Nome do negócio, cidade e valores foram alterados para preservar a privacidade da cliente.",
        role: "Desenvolvedor full-stack",
        type: "Desenvolvimento web · Produto",
        skills: [
          "Prompt engineering para Claude Code",
          "Arquitetura full-stack",
          "Migração de hospedagem",
          "Segurança e criptografia de dados",
          "UX mobile-first",
        ],
        problem:
          "Um negócio local de estética cresceu pelo Instagram, mas sem controle real de agenda: horários eram marcados por mensagem direta, sem visão de conflitos e sem histórico organizado para a profissional.\n\nO site institucional inicial resolveu a vitrine, mas não resolveu o problema real por trás do pedido, marcar e gerenciar horários de forma confiável, sem depender de troca manual de mensagens.",
        solution:
          "Construí, com Claude Code, o site institucional e, na sequência, um sistema completo de agendamento online com confirmação instantânea, regras de cancelamento e disponibilidade em tempo real, além de um painel administrativo mobile-first para a proprietária gerenciar a agenda, com nome e telefone das clientes protegidos por criptografia e as práticas de dados alinhadas à LGPD.\n\nQuando o custo mensal da hospedagem deixou de fazer sentido para o tamanho do negócio, todo o back-end foi reescrito de Next.js/Node para PHP/MySQL, mantendo exatamente o mesmo contrato de API e publicado via cPanel com Git Version Control, sem a cliente perceber qualquer diferença de uso.",
        impact: [
          {
            value: "100%",
            label: "Paridade de funcionalidades na migração",
            description:
              "Agendamento, painel administrativo e autenticação funcionando de forma idêntica depois de trocar toda a hospedagem e a linguagem do back-end.",
          },
          {
            value: "0",
            label: "Conflitos de horário",
            description:
              "Um lock de concorrência no banco de dados impede que dois agendamentos caiam no mesmo horário, mesmo com dois back-ends diferentes ao longo do projeto.",
          },
          {
            value: "2",
            label: "Arquiteturas completas",
            description:
              "O back-end foi escrito duas vezes com o mesmo contrato de API, uma em Node.js/Postgres (Vercel) e outra em PHP/MySQL (HostGator), sem diferença perceptível para quem usa o site.",
          },
        ],
        body: `## Contexto: um negócio pequeno, uma necessidade real

O ponto de partida foi um pedido comum entre pequenos negócios locais: uma profissional de estética, que neste case chamo de Nicolash, já tinha presença no Instagram, mas não tinha um site. As clientes marcavam horário por mensagem direta, sem visão real de agenda, sem histórico organizado e sem nenhuma forma de a profissional controlar conflitos de horário.

O objetivo inicial era simples: construir um site institucional bonito, responsivo, com os serviços e os preços. Esse objetivo mudou bastante ao longo do projeto, o que é, na prática, o retrato mais honesto de como um projeto real evolui.

## Do Figma ao Claude Code

Antes de qualquer tela ser desenhada, o briefing inicial foi coletado diretamente com a cliente: fotos dos procedimentos e do espaço para usar no site, a tabela de preços de cada serviço, e também as próprias regras que ela já usava informalmente no dia a dia, como política de manutenção de esmalte ou cílios e a política de retirada, ou seja, de cancelamento de horário. Esse material básico foi o que alimentou o design no Figma.

O projeto começou no Figma, reunindo referências de estilo, estrutura de seções e identidade visual a partir desse briefing. Esse material foi levado ao Claude Design, onde a interface foi refinada e preparada como handoff, e então entregue ao Claude Code como ponto de partida para a implementação.

[[EMBED:handoff-flow]]

A partir daí, o processo foi:

1. Reconstrução do handoff como um projeto Next.js real, usando os ativos de imagem fornecidos.
2. Definição da pilha tecnológica: a melhor linguagem, o melhor framework, publicado de forma gratuita. A resposta foi Next.js, justamente por poder ser hospedado na Vercel com deploy automático a cada commit, sem configuração manual de servidor, além do custo zero para validar o produto.
3. Iteração orientada por feedback visual, a partir de prints de tela e observações sobre a interface, tratadas como padrão de design reaproveitável, e não como ajuste pontual.
4. Responsividade mobile como requisito desde a primeira entrega, já que a maior parte do público de um estúdio de beleza local acessa pelo celular.

[[EMBED:process-steps]]

## A virada: de vitrine para sistema de agendamento

Com o site publicado, a virada não veio de um pedido da cliente, e sim de observar o processo que já existia por trás da vitrine: toda cliente final chamava no WhatsApp ou mandava mensagem no Instagram para marcar um horário, e cada marcação exigia conferir manualmente um Google Agenda antes de confirmar qualquer coisa. Acompanhando esse fluxo de perto, ficou claro que ali havia um diferencial em aberto: transformar aquela conferência manual em um sistema de agendamento próprio, onde a própria cliente final escolhe um serviço, vê um calendário com os horários livres, escolhe dia e horário, preenche nome e telefone, e tem a reserva confirmada na hora, sem depender de mensagem. A ideia partiu dessa observação, não de uma solicitação, e na prática resolveu exatamente a dor que já existia nos agendamentos.

[[EMBED:turning-point]]

As regras de negócio vieram todas em linguagem natural, no mesmo estilo de conversa:

[[EMBED:rules-grid]]

Essas regras viraram lógica de disponibilidade no código: grade de horários de 30 em 30 minutos, ocupação do primeiro horário livre de cada intervalo, antecedência mínima de reserva e horizonte máximo de 90 dias à frente, tudo calculado no fuso horário correto, para evitar o clássico bug de horário errado em sistemas de agenda.

Junto com o agendamento veio o pedido de um painel administrativo, pensado mobile-first porque é assim que a proprietária do negócio ia usar no dia a dia: ver a agenda do dia, quantos horários livres, confirmados, concluídos e cancelados, bloquear horários manualmente e também inserir agendamentos feitos por telefone, caso em que o telefone passa a ser opcional, mas o nome continua obrigatório.

## Segurança antes de ir ao ar

Antes de publicar o agendamento em produção, surgiu uma pergunta simples e muito importante: como isso vai para a produção, e como garantir que, se alguém tiver acesso indevido ao banco de dados, os dados das clientes continuem protegidos.

Essa pergunta foi a virada do projeto de "site bonito" para "sistema que guarda dado de cliente real", e mudou a arquitetura:

- nome e telefone das clientes passaram a ser criptografados em repouso no banco de dados, para que, mesmo em caso de acesso indevido, esses dados não fiquem expostos em texto puro;
- o campo de Instagram da cliente final foi removido do formulário, porque menos dado sensível guardado é, por padrão, menos risco;
- o login do painel administrativo passou a usar sessão segura e senha com hash, nunca armazenada em texto puro em lugar nenhum, com limite de tentativas por IP para dificultar ataques de força bruta;
- a coleta de dados foi revisada para ficar alinhada à LGPD, guardando só o necessário para o agendamento funcionar, com uma finalidade clara para nome e telefone;
- a interface seguiu diretrizes de acessibilidade próximas da WCAG, como contraste de cor adequado entre texto e fundo, área de toque mínima nos botões e texto alternativo nas imagens.

Esse tipo de decisão normalmente não aparece em um pedido de cliente, mas é exatamente o tipo de responsabilidade que entra quando um projeto de portfólio vira um sistema usado por pessoas reais.

[[EMBED:timeline]]

## O problema do custo, e por que migrar de hospedagem

Com tudo funcionando, veio a pergunta que praticamente todo pequeno negócio faz, mais cedo ou mais tarde, sobre produto digital: esse custo mensal faz sentido para o tamanho do meu negócio? Na versão em Next.js/Vercel, o custo mensal real passou a pesar mais do que fazia sentido para um negócio desse porte, e isso disparou uma busca ativa por outras possibilidades de hospedagem.

A Vercel é excelente para validar produto rápido, mas o plano adequado para manter banco de dados gerenciado e funções de servidor em produção, fora do nível gratuito, cobra por mês, em dólar. Para um site institucional de um negócio pequeno e local, esse custo recorrente, convertido para reais, deixa de fazer sentido rapidamente.

Entre as alternativas avaliadas, a que fez mais sentido foi a hospedagem compartilhada tradicional, no caso HostGator, com cPanel, PHP e MySQL, por uma fração do custo mensal, já incluindo e-mail profissional e um painel de gestão conhecido por qualquer agência ou freelancer brasileiro. Essa escolha trouxe uma mudança real de arquitetura, não só de provedor: o back-end inteiro, que rodava em Node.js sobre a infraestrutura da Vercel, precisou ser reescrito em PHP, e o banco de dados, de Postgres gerenciado para MySQL via phpMyAdmin, mantendo o mesmo contrato de API para a cliente não perceber nenhuma diferença no uso do site.

Comparando os números oficiais de cada plano de entrada:

[[EMBED:pricing-comparison]]

## Dois caminhos possíveis para publicar com Claude Code

Esse projeto, na prática, virou dois caminhos possíveis para quem quer construir um site com Claude Code até a publicação. Vale comparar os dois diretamente, clicando em cada um:

[[EMBED:path-switcher]]

[[EMBED:migration-diagram]]

Nenhum dos dois caminhos é o certo de forma absoluta. O caminho 1 prioriza velocidade e infraestrutura gerenciada, o caminho 2 prioriza custo e um modelo de hospedagem mais familiar para quem já usa serviços brasileiros tradicionais. A decisão certa depende do estágio e do orçamento do negócio, aqui ela mudou no meio do projeto, porque o negócio real mudou de "vamos validar uma ideia" para "isso já é usado por clientes todos os dias, e precisa custar pouco para se manter".

## Como foi feita a migração, na prática

Para não arriscar o site que já estava em produção, a reescrita para PHP foi feita em paralelo, em um branch e uma worktree separados do projeto principal, sem tocar no que já estava publicado na Vercel. O front-end em Next.js foi configurado para exportação estática, saída puramente em HTML, CSS e JS, sem servidor Node por trás, e cada rota de API foi recriada em PHP, com os mesmos nomes de endpoint e os mesmos formatos de resposta.

Antes de qualquer coisa ir para o servidor real, foi montado um ambiente local, com PHP e MySQL instalados na própria máquina, simulando a hospedagem de produção, para testar todos os fluxos: agendamento criado com sucesso, tentativa de agendar em cima de um horário já ocupado e corretamente bloqueada, login do painel, criação manual de agendamento pela administradora, bloqueio de horário. Tudo validado localmente antes de subir.

### cPanel, Git Version Control e o primeiro deploy

Na prática, o deploy em hospedagem compartilhada usando Git funciona de um jeito parecido com um pipeline de CI/CD simplificado. Passe o mouse ou clique em cada etapa:

[[EMBED:deploy-steps]]

Esse foi um passo a passo guiado em tempo real, com a cliente enviando print de cada tela do cPanel, criação do banco, importação da chave, configuração do Git Version Control, permissões de arquivo, para confirmar, antes de cada clique, que o caminho era o correto. É o tipo de acompanhamento que normalmente falta em tutoriais escritos, porque hospedagem compartilhada tem nome diferente para a mesma coisa em cada provedor, e um clique no lugar errado pode derrubar o site.

Um ponto que pega a maioria de quem passa por isso pela primeira vez: a URL temporária gerada pela hospedagem, antes de apontar um domínio próprio, não migra automaticamente quando o domínio definitivo é configurado. A melhor prática é registrar o domínio antes de configurar qualquer coisa em produção, e não depois.

[[EMBED:impact-diagram]]

## Resultado

Hoje, o fluxo da cliente final é escolher o serviço, ver o calendário com os horários realmente livres, escolher dia e horário, confirmar com nome e telefone, e receber a confirmação na hora, sem trocar mensagem com ninguém antes de garantir o horário. A proprietária acompanha tudo pelo celular, em um painel que mostra a agenda do dia, pode bloquear horários, inserir agendamentos feitos por telefone, e nunca vê o nome e o telefone das clientes em texto puro em lugar nenhum do banco de dados.

E o site inteiro, agendamento, painel administrativo e autenticação inclusos, roda hoje em uma hospedagem compartilhada tradicional, com um custo mensal compatível com o tamanho real do negócio.`,
      },
    },
    ecosun: {
      name: "EcoSun",
      title: "Landing page de energia solar",
      summary: "Página conceitual para uma empresa fictícia de energia solar, com simulador interativo e mapa de obras reais.",
      description:
        "Landing page conceitual para uma empresa fictícia de energia solar, construída inteiramente em HTML, CSS e JavaScript com o Claude Code. Simulador de economia em 4 passos, mapa interativo de obras instaladas e uma narrativa guiada por scroll, do primeiro rascunho ao site publicado em uma única sessão de trabalho.",
      tags: ["Landing Page", "Energia Solar", "Interatividade"],
      imageAlt: "Tela inicial do site da EcoSun com painel solar 3D e contador de geração ao vivo",
      caseStudy: {
        heroSubtitle: "Landing page interativa para uma empresa fictícia de energia solar",
        role: "UI/UX Designer",
        type: "Projeto autoral · Landing page de energia solar",
        skills: ["UI Design", "Clareza de proposta de valor", "Prototipação de alta fidelidade", "Direção de interação com IA"],
        problem:
          "A maioria dos sites de empresas de energia solar é a mesma vitrine genérica: um texto institucional, algumas fotos de placas e um formulário de orçamento. Quem visita a página não sabe se vale a pena para a própria casa antes de falar com alguém, e raramente vê prova concreta de que a empresa já instalou sistemas de verdade.\n\nO desafio autoral era resolver isso com uma página só, sem backend: dar ao visitante uma forma de simular a própria economia antes de qualquer contato, e mostrar obras reais com números reais, mantendo tudo leve e rápido de publicar.",
        solution:
          "A solução foi pensar a tela inicial como resposta rápida a três perguntas: do que se trata o site, o que dá para fazer ali mesmo, e como falar com alguém se for o caso. Um painel solar 3D reage à rolagem da página, com um contador de geração ao vivo subindo em kW, e os dois caminhos mais importantes, simular a própria economia e falar no WhatsApp, ficam visíveis desde o primeiro instante, sem precisar procurar.\n\nNo centro da página fica um simulador de economia em 4 passos (região, tipo de imóvel, faixa de gasto mensal e tipo de telhado), construído para responder uma pergunta de cada vez. A cada resposta, uma maquete isométrica da instalação se atualiza ao vivo, funcionando como um vendedor silencioso que qualifica o interesse antes de qualquer contato humano. Logo abaixo, um mapa interativo do Brasil com seis obras reais (residência, clínica, indústria, propriedade rural) mostra potência instalada e economia mensal de cada caso, reforçando prova social com dado concreto em vez de depoimento genérico.",
        impact: [
          {
            value: "4",
            label: "Passos no simulador",
            description:
              "Região, tipo de imóvel, gasto mensal e tipo de telhado. O visitante estima o próprio sistema antes de falar com qualquer vendedor.",
          },
          {
            value: "2",
            label: "Dias",
            description: "Do primeiro rascunho ao site publicado em produção na Vercel, incluindo toda a iteração visual e de comportamento.",
          },
          {
            value: "6",
            label: "Obras reais no mapa",
            description:
              "De residência a indústria, cada uma com foto, potência instalada em kWp e economia mensal real, em vez de depoimento genérico.",
          },
        ],
        body: `## Contexto

EcoSun é um projeto autoral e conceitual: uma empresa fictícia de energia solar, criada para explorar até onde dá para levar uma landing page só com HTML, CSS e JavaScript, sem framework, sem build e sem backend, e ainda assim entregar uma experiência que pareça um produto, não um folheto.

A referência de tom era o oposto do site institucional genérico do setor: em vez de só explicar o que é energia solar, a página deveria deixar o visitante experimentar a ideia antes de qualquer contato com um vendedor.

## O scroll como narrativa

O objetivo da tela inicial era de UX antes de ser visual: em poucos segundos, sem precisar ler o texto todo, o visitante devia entender que está num site de energia solar, que existe uma forma de simular a própria economia, e que dá para falar direto com alguém pelo WhatsApp. Um painel solar 3D reage à rolagem da página, com um contador de geração ao vivo subindo em kW, e os dois botões principais, simular economia e falar no WhatsApp, ficam sempre visíveis, sem disputar atenção com o resto do conteúdo.

![Tela inicial da EcoSun com painel solar 3D, contador de geração ao vivo e rótulos de captação, conversão, distribuição e economia](/assets/ecosun-cover.png)

## O simulador como vendedor silencioso

O centro da página é um simulador de economia em 4 passos (região, tipo de imóvel, faixa de gasto mensal e tipo de telhado), construído para responder uma pergunta de cada vez, sem formulário longo. A cada resposta, uma maquete isométrica da instalação se atualiza ao vivo: o telhado ganha placas solares, o contador de placas e de kWp sobe, e o nível de sol muda conforme a região escolhida.

![Simulador da EcoSun completo, com a maquete isométrica mostrando 9 placas instaladas no telhado e o resumo do sistema](/assets/ecosun-simulador.png)

Essa maquete reativa é o que transforma o simulador de "formulário de contato" em algo que já entrega valor antes de qualquer conversa: o visitante sai de lá com uma ideia concreta do próprio sistema, não só com a promessa de um retorno por telefone.

## Prova social com dado real, não depoimento genérico

Abaixo do simulador, um mapa interativo do Brasil mostra seis obras instaladas, de residência a indústria, cada uma com foto, potência em kWp e economia mensal real. Clicar num ponto do mapa troca a galeria ao lado, sem recarregar a página.

![Mapa interativo do Brasil com um ponto selecionado em Campinas/SP e a galeria de obras com foto, potência e economia mensal](/assets/ecosun-mapa.png)

A página fecha com depoimentos que também trazem o valor de economia em destaque, uma seção de dúvidas frequentes em formato de acordeão, e um CTA direto para WhatsApp, sempre reforçando o mesmo padrão de prova concreta em vez de afirmação genérica.

## Como o projeto foi construído

Diferente dos outros projetos autorais deste portfólio, a EcoSun não passou por Figma antes do código: todo o design, incluindo a lógica do simulador e a animação da tela inicial, foi resolvido diretamente em HTML, CSS e JavaScript, numa única sessão de trabalho contínua com o Claude Code, ao longo de dois dias, da primeira tela em branco ao site publicado em produção na Vercel.

Essa forma de trabalhar, desenhando direto em código e vendo o resultado ao vivo a cada ajuste, é o que permitiu empacotar seis seções diferentes (tela inicial, simulador, linha do tempo, mapa, depoimentos e FAQ) num único arquivo, sem framework e sem nenhuma dependência de UI além de uma fonte do Google Fonts.

![Versão mobile da tela inicial da EcoSun, com o painel solar e o CTA principal adaptados para tela pequena](/assets/ecosun-mobile.png)

## Próximos passos

Como evolução, caberia validar o simulador com usuários reais para calibrar as faixas de consumo e os textos de feedback, e testar a página num cenário real de tráfego pago, já que hoje ela existe como exercício conceitual de design e direção de interação, não como produto validado em mercado.`,
      },
    },
    "atelie-cumaru": {
      name: "Ateliê Cumaru",
      title: "Ateliê de arquitetura residencial",
      summary: "Ateliê de arquitetura residencial e design de interiores, com sistema de tokens de cor e tipografia definido antes de qualquer linha de código.",
      description:
        "Cumaru é um ateliê de arquitetura residencial e design de interiores. O projeto começou pelos tokens de cor e tipografia, passou por uma etapa de design no canvas do Claude e foi implementado em Next.js e TypeScript pelo Claude Code, com QA de acessibilidade antes de publicar.",
      tags: ["Design System", "Tipografia", "Arquitetura"],
      imageAlt: "Tela inicial do site da Ateliê Cumaru, com a marca CUMARU em tipografia grande e a frase de abertura do site",
      caseStudy: {
        heroSubtitle: "Ateliê de arquitetura residencial e design de interiores",
        role: "UI/UX Designer",
        type: "Design system · Desenvolvimento web",
        skills: ["Design system e tokens", "Tipografia editorial", "Direção de interação com IA", "QA de acessibilidade"],
        problem:
          "Site de ateliê de arquitetura pequeno tem um risco específico: ou fica parecido com portal de imobiliária, com grade de fotos e preço, ou fica barulhento demais, tentando parecer uma agência grande. Nenhum dos dois combina com um ateliê que entrega poucas casas por ano, com tempo para cada detalhe.\n\nO desafio autoral era resolver isso com calma visual de verdade: uma identidade construída a partir de uma paleta curta e nomeada, de uma escala de tipografia editorial, e não de componentes genéricos de template.",
        solution:
          "A solução começou antes de qualquer tela: um sistema de tokens de cor e tipografia, com nomes claros para cada cor e cada tamanho de texto, pensado para se repetir sem variação em oito estudos de caso e cinco páginas diferentes. Esse sistema foi refinado no canvas de design do Claude, onde cada página (início, projetos, projeto, sobre, contato) ganhou sua composição e seu comportamento de rolagem antes de qualquer código de produção.\n\nA implementação final em Next.js e TypeScript seguiu o mesmo sistema de tokens à risca, e passou por uma rodada de QA de acessibilidade e responsividade antes de ir ao ar, corrigindo os pontos em que o design, sozinho, não tinha previsto telas mais baixas ou leitores de tela.",
        impact: [
          {
            value: "12",
            label: "Tokens de cor nomeados",
            description: "Uma paleta curta (fundo, tinta, verde, dourado e variações) aplicada em todo o site, sem nenhuma cor solta fora do sistema.",
          },
          {
            value: "2",
            label: "Achados altos corrigidos",
            description: "O QA de acessibilidade apontou 2 problemas altos de legibilidade antes de publicar; os dois foram corrigidos e retestados.",
          },
          {
            value: "5",
            label: "Rotas publicadas",
            description: "Início, projetos, projeto, sobre e contato, com os oito estudos de caso guardados como dado, não como página solta.",
          },
        ],
        body: `## Contexto

Ateliê Cumaru é um estúdio de arquitetura residencial e design de interiores, fundado em 2014 por duas arquitetas, com poucos projetos por ano e atenção a cada detalhe. O site precisava transmitir esse ritmo mais lento só pela forma como o conteúdo aparece na tela.

## A tela inicial

A primeira tela mostra a marca CUMARU em tipografia grande o bastante para ocupar a largura inteira da página, seguida de uma frase curta de posicionamento e um bloco de contexto (cidade, tipo de atuação). O objetivo era que a primeira impressão já comunicasse escala editorial, não um banner de imobiliária.

![Tela inicial do site da Ateliê Cumaru, com a marca CUMARU em tipografia grande e a frase de abertura do site](/assets/cumaru-cover.png)

## Do Figma aos tokens

Antes de desenhar qualquer página, o sistema de cor e tipografia foi definido como tokens nomeados no Figma, organizados em três camadas que se referenciam em cascata: primitives, semantic e component.

A camada \`primitives\` guarda só o valor cru, sem significado de uso: uma rampa de bege, uma rampa de cinza-esverdeado, uma rampa de verde e uma de dourado, cada uma com dois ou três degraus (por exemplo \`beige/100\`, \`beige/200\`, \`green/700\`, \`green/900\`). Ninguém no site aponta direto para um primitive.

A camada \`semantic\` é a que o site realmente consome: cada variável tem um nome de papel, não de cor, e aponta para um primitive específico. É aqui que moram os tokens nomeados usados em todo o CSS:
- \`bg/page\` e \`bg/surface-alt\`: dois tons de bege claro, para o fundo principal e para painéis internos (como o menu).
- \`bg/surface\`: branco levemente quente, para o fundo dos cartões de projeto.
- \`text/primary\` e \`text/secondary\`: um quase-preto esverdeado para texto principal, e um verde-acinzentado para texto secundário.
- \`text/muted\` e \`text/faint\`: dois tons neutros para texto apagado e estados inativos.
- \`text/brand\`: o dourado de destaque, usado em rótulos e acentos.
- \`action/bg\` e \`action/bg-hover\`: o verde de marca e sua variação mais escura, usada no hover de botões.
- \`stroke/default\` e \`stroke/focus\`: uma linha divisória quase transparente para separar seções sem bordas pesadas, e um dourado mais escuro reservado para contraste de foco e acessibilidade.

A camada \`component\` é a mais fina: só existe onde um componente específico precisava de um nome próprio em vez de reusar o semantic direto, como \`component.button/bg\` (que aponta para \`action/bg\`) ou \`component.field/border-focus\` (que aponta para \`stroke/focus\`). A maioria dos elementos do site, porém, consome o semantic diretamente, sem precisar de um alias de componente.

![Painel de variáveis do Figma com as coleções color.primitives, color.semantic, radius, size.control, space, stroke e typography do projeto Ateliê Cumaru](/assets/cumaru-tokens.svg)

Fora a cor, o arquivo tinha mais seis coleções menores, todas pensadas para caber num site pequeno sem virar um sistema inchado:
- \`radius\`: só dois valores, \`none\` (cantos retos em praticamente toda a interface, de propósito) e \`full\` (círculo perfeito, usado só no seletor de antes-e-depois e nos retratos da equipe).
- \`size.control\`: \`sm\` (44px) e \`md\` (48px), a altura mínima de botões, campos e links, alinhada ao alvo de toque mínimo de acessibilidade.
- \`space\`: uma escala curta de cinco passos (8, 12, 20, 40 e 64px), cobrindo do espaçamento entre ícone e texto até o respiro entre blocos grandes da página.
- \`stroke\`: \`hairline\` (1px, as linhas divisórias) e \`focus\` (2px, o contorno de foco pelo teclado).
- \`typography.font-family\`, \`typography.font-size\`, \`typography.font-weight\` e \`typography.line-height\`: a escala de tipografia em quatro coleções separadas, para poder trocar peso ou entrelinha sem recriar a escala de tamanho inteira.

A escala de tamanho de texto tem oito passos, do maior para o menor: \`giant\` (a marca CUMARU e títulos de abertura), \`h1\`, \`h2\`, \`h3\`, \`lead\` (parágrafos de destaque), \`body\` (texto corrido), \`small\` e \`eyebrow\` (rótulos). Toda a escala usa a fonte Instrument Sans como primária, com Inter Tight como alternativa, em três pesos (regular, médio e negrito) e três alturas de linha (apertada para títulos, confortável para texto corrido).

## Do Claude Design ao Claude Code

Com os tokens definidos, cada página foi desenhada no canvas de design do Claude: início, lista de projetos com filtro e alternância entre galeria e lista, página de projeto com ficha técnica e comparador de antes e depois, sobre e contato. Essa etapa decidiu o comportamento de cada tela (o que anima, o que fica fixo na rolagem, o que muda no celular) antes de qualquer código de produção.

![Página de projetos da Ateliê Cumaru, com filtros por categoria e alternância entre galeria e lista](/assets/cumaru-projetos.png)

A implementação em Next.js e TypeScript pelo Claude Code seguiu os mesmos tokens à risca: uma rota por página, os oito projetos como um arquivo de dados em vez de telas soltas, e os mesmos nomes de cor e tipografia usados consistentemente em cada componente.

![Página de projeto da Ateliê Cumaru, com título, resumo e foto do ambiente interno](/assets/cumaru-projeto-detalhe.png)

![Página Sobre da Ateliê Cumaru, com o texto de posicionamento do ateliê e foto da equipe](/assets/cumaru-sobre.png)

## QA antes de publicar

Antes de ir ao ar, o site passou por uma rodada de QA dedicada: navegação por mouse, roda, toque emulado e teclado, nas cinco rotas e nos oito projetos. O resultado apontou 2 problemas altos de legibilidade (um cabeçalho que cortava conteúdo em telas mais baixas, e uma foto que cobria parte do texto em telas intermediárias), além de pontos médios e baixos de contraste e de área de toque. Os dois altos foram corrigidos e o site foi retestado antes de publicar.

![Versão mobile da tela inicial da Ateliê Cumaru, com a marca e a frase de abertura adaptadas para tela pequena](/assets/cumaru-mobile.png)

## Próximos passos

Como evolução, caberia tratar os pontos médios e baixos já mapeados no QA (contraste de estados inativos, metadados de compartilhamento, metas de estabilidade visual), e substituir os links de blog e redes sociais, hoje decorativos, por conteúdo real.`,
      },
    },
    altiva: {
      name: "ALTIVA",
      title: "Arquitetura e engenharia residencial de alto padrão",
      summary: "Identidade visual de brutalismo de luxo para um escritório de arquitetura e engenharia residencial: fundo quase preto, dourado champanhe e uma linha de luz que atravessa títulos, cartões e fotos.",
      description:
        "ALTIVA é um escritório de arquitetura e engenharia residencial de alto padrão. A identidade visual nasceu de um conceito de brutalismo de luxo, com paleta, tipografia e um motivo gráfico de linha de luz definidos por escrito antes de qualquer tela, 15 telas de design aprovadas, e uma implementação em Next.js e TypeScript fiel a essa referência.",
      tags: ["Direção de Arte", "Design System", "Arquitetura"],
      imageAlt: "Tela inicial do site da ALTIVA, com a foto de uma residência ao entardecer e a frase 'Obras que impõem presença'",
      caseStudy: {
        heroSubtitle: "Identidade visual de brutalismo de luxo para um escritório de arquitetura e engenharia residencial",
        role: "UI/UX Designer",
        type: "Identidade visual · Desenvolvimento web",
        skills: ["Direção de arte", "Design de identidade visual", "Direção de interação com IA", "Responsividade"],
        problem:
          "Um portfólio de arquitetura de alto padrão corre um risco visual específico: ou vira um catálogo genérico de imóveis, claro e asséptico como uma vitrine, ou tenta parecer uma agência de publicidade, cheia de efeitos que competem com as próprias obras. Para a ALTIVA, nenhum dos dois serviria: a identidade precisava impor presença visual própria sem imitar o produto que vende.\n\nO desafio era de direção de arte antes de ser de código: decidir que fundo, que peso de tipografia, que cor de destaque e que elemento gráfico fariam o site parecer tão arquitetado quanto as obras que ele mostra.",
        solution:
          "A solução nasceu de um conceito de brutalismo de luxo: um fundo quase preto (#08090B), não um preto puro, que funciona como a parede escurecida de uma galeria, deixando a fotografia e o dourado serem o real protagonista visual. A tipografia Urbanist aparece em caixa alta nos títulos, num único peso regular e com entrelinha mais aberta, uma leitura editorial, não de banner comercial. JetBrains Mono entra só em rótulos e dados, como contraponto técnico, quase de prancha de engenharia, à tipografia editorial dos títulos.\n\nO dourado champanhe é o único acento de cor usado com intenção, reservado para botões, destaques e para a assinatura visual do site: uma linha de luz horizontal que atravessa o primeiro A do logotipo e se repete como divisória em títulos e cartões ao longo das 5 páginas. Essa linha não é um floreio solto: ela repete, na interface, o mesmo detalhe que aparece fisicamente em quase toda foto de obra usada no site, fitas de LED embutidas sob coberturas em balanço, acendendo a fachada à noite.",
        impact: [
          {
            value: "15",
            label: "Telas de design aprovadas antes do código",
            description: "5 páginas em computador e celular, mais estados como menu, formulário e confirmação, desenhadas e aprovadas antes de qualquer linha de código de produção.",
          },
          {
            value: "12",
            label: "Tokens de cor nomeados na identidade",
            description: "Um fundo quase preto, três tons de superfície, dourado champanhe em duas variações, madeira, LED e um azul de céu, sem nenhuma cor solta fora do sistema.",
          },
          {
            value: "2",
            label: "Rodadas de ajuste, já com o site no ar",
            description: "Redesenho do hero e revisão de toda a página de projetos, cada rodada revista nos mesmos tamanhos de tela antes de ser aceita.",
          },
        ],
        body: `## Contexto

ALTIVA é um escritório de arquitetura e engenharia residencial de alto padrão, com 8 obras no portfólio entre residências, casas de praia, coberturas e um projeto comercial. A identidade visual parte de um conceito batizado de "brutalismo de luxo": a crueza do concreto e das formas retas combinada a um único acento de luxo, o dourado.

## A paleta: galeria escura, não vitrine clara

O fundo do site é um quase-preto (#08090B), não um preto puro: a diferença é sutil, mas evita o vazio visual de um preto absoluto e funciona como a parede escurecida de uma galeria de arte, pensada para não competir com a fotografia das obras. Três tons de superfície, cada um um pouco mais claro que o fundo, criam profundidade de camada sem recorrer a sombras ou gradientes, mantendo a interface plana e sólida.

Uma seção inteira do site inverte essa lógica: fundo quase branco, texto quase preto, usada só na tela inicial, na tabela de área construída, como se fosse uma prancha técnica inserida num catálogo escuro. A escolha reforça, por contraste, que o resto do site é a "sala escura", e a prancha é o raro momento de luz plena.

## Tipografia: duas vozes, dois papéis

Duas famílias convivem no site, cada uma com um papel bem definido. Urbanist assume os títulos e o texto corrido, sempre em caixa alta nos títulos, num único peso regular e com entrelinha mais aberta, que dá respiro editorial a cada linha. JetBrains Mono entra só em rótulos, legendas e dados (áreas, filtros, locais), como contraponto técnico à leitura editorial dos títulos, parecido com a anotação de uma prancha de engenharia.

## O dourado e a linha de luz

O dourado champanhe é usado com parcimônia, reservado para botões, destaques e para a assinatura visual do site: uma linha de luz horizontal que atravessa o primeiro A do logotipo "ALTIVA" e se repete como divisória em títulos e cartões ao longo das 5 páginas.

Essa linha não é um floreio gráfico solto: ela repete, na interface, o mesmo detalhe que aparece fisicamente em quase toda foto de obra usada no site, fitas de LED embutidas sob coberturas em balanço, acendendo a fachada à noite. Madeira e um azul de céu completam a paleta, usados pontualmente nas amostras de material e no comparador de dia e noite.

## A tela inicial: da fachada ao passo a passo

A primeira tela é só uma foto de uma residência ao entardecer, com o interior já aceso, e a frase "Obras que impõem presença.", porque o contraste entre o céu ainda claro e a luz quente da casa repete, na própria fotografia, a ideia que a paleta do site inteiro persegue. Os dois botões (ver projetos, agendar reunião) ficam alinhados numa única linha, para não quebrar a composição horizontal da foto. No rodapé da tela, uma faixa corrida em JetBrains Mono lista as 8 obras do portfólio com local e área construída, o mesmo contraponto técnico que aparece em todo o site.

![Tela inicial da ALTIVA, com a foto de uma residência ao entardecer e a frase "Obras que impõem presença."](/assets/altiva-cover.png)

Rolando a tela inicial, antes de qualquer formulário, o visitante passa pelo comparador Dia e Noite, pelo carrossel de obras em destaque, em cartões com setas, e pela tabela de área construída em m², até chegar numa linha do tempo chamada "Cinco etapas, uma linha": Conversa, Estudo, Projeto executivo, Obra e Entrega. É o passo a passo do processo da ALTIVA, mostrado por inteiro antes da chamada final; a intenção é que quem chega ao botão "Agendar reunião" já saiba o que esperar das próximas semanas, não só do resultado fotografado no resto da tela.

![Seção "Cinco etapas, uma linha" na tela inicial da ALTIVA, com as cinco fases do processo numeradas numa linha do tempo](/assets/altiva-processo.png)

## Dos projetos ao projeto: como navegar o portfólio

A tela de projetos responde três perguntas antes de abrir qualquer obra: quantas existem, quanto já foi construído, e qual tipo de imóvel interessa a quem está vendo. Um placar no topo (obras, área total, área média) recalcula a cada filtro aplicado (Residências, Casas de praia, Coberturas, Comercial), e uma alternância entre galeria e lista mostra a mesma informação em dois formatos, sem recarregar a tela.

![Página de projetos da ALTIVA, com placar recalculado por filtro e alternância entre galeria e lista](/assets/altiva-projetos.png)

Abrir uma obra leva à tela de projeto, que concentra a ficha técnica (local, ano, área, suítes, vagas, prazo) logo na capa, sobre a foto da fachada: as primeiras perguntas de qualquer cliente numa reunião real. Abaixo da capa, 4 capítulos (terreno, conceito, materiais, entrega) e uma planta com abas por pavimento contam a obra em ordem, seguidos das amostras de materiais, do comparador de dia e noite e de uma galeria de fotos.

![Capa da página de projeto da ALTIVA, com a ficha técnica da Residência Âmbar sobre a foto da obra](/assets/altiva-detalhe.png)

Trocar de projeto não exige voltar para a lista: o fim da página de projeto já mostra a próxima obra do portfólio, com foto, nome e um botão "Ver projeto", navegação sequencial, pensada para quem está comparando obras uma a uma sem perder o fio, com o botão "Agendar reunião" sempre visível no menu, mesmo no meio dessa navegação. Nesta demonstração, só a Residência Âmbar tem página própria, então o botão ainda leva a ela.

![Rodapé da página de projeto da ALTIVA, mostrando o card "Próximo projeto · 02 Casa Horizonte" usado para trocar de obra sem voltar à lista](/assets/altiva-proximo-projeto.png)

## Pedir uma reunião: o que aparece e o que é necessário

O botão "Agendar reunião" fica fixo no menu em qualquer tela do site e leva direto ao formulário, sem scroll. O formulário se divide em 4 etapas curtas, com uma barra de progresso no topo deixando claro quanto falta:

1. Tipo de imóvel: residência, casa de praia, cobertura ou comercial;
2. Metragem e cidade;
3. Nome e e-mail;
4. Revisão, para conferir os dados antes de confirmar.

Cada etapa pede só a informação mínima para aquele passo, sem repetir pergunta nem adiantar dado que só importa depois. Ao confirmar, uma tela avisa que é uma demonstração e nenhum dado é enviado de fato, texto necessário porque o site inteiro, empresa, clientes e obras, é um exercício de portfólio, não uma empresa real.

![Etapa 1 de 4 do formulário "Agendar reunião" da ALTIVA, pedindo o tipo de imóvel](/assets/altiva-agendamento.png)

## Como as telas se conectam

O diagrama abaixo resume esse caminho: da tela inicial, já com o resumo do processo, até a confirmação do agendamento, passando pela lista de projetos e pelo detalhe de cada obra, com o botão "Agendar reunião" alcançável a qualquer momento, em qualquer uma dessas telas, sem depender de já ter visto um projeto específico.

![Diagrama do fluxo de telas da ALTIVA: Início, Projetos, Projeto e Agendamento, com o botão "Agendar reunião" acessível a partir de qualquer uma delas, terminando na tela de confirmação](/assets/altiva-fluxo.svg)

## Da identidade à implementação

A identidade completa (paleta, tipografia, logotipo e a estrutura das 5 páginas) foi registrada por escrito antes de qualquer tela, e 15 telas de design foram desenhadas e aprovadas, entre computador e celular, antes de qualquer código de produção. A implementação em Next.js e TypeScript seguiu essa referência visual à risca, com uma rodada de validação de UX e outra de QA de funcionamento antes de publicar, e duas rodadas de ajuste já com o site no ar.

![Versão mobile da tela inicial da ALTIVA, com a foto da residência e os dois botões lado a lado](/assets/altiva-mobile.png)

## Próximos passos

Como evolução, caberia repetir esse mesmo processo de identidade e QA para as 7 obras que ainda não têm uma página de projeto própria, e tratar pontos de acessibilidade já mapeados, como a ausência de uma forma de pausar a faixa corrida na própria tela, que hoje só fica parada com a opção "reduzir movimento" ativada.`,
      },
    },
    msiidf: {
      name: "MSIIDF",
      title: "Case MSIIDF",
      summary: "Identidade visual autoral aplicada a uma experiência conceitual de moda e e-commerce.",
      description: "Identidade visual autoral aplicada a uma experiência conceitual de moda e e-commerce.",
      tags: ["Branding", "UI/UX", "Web Design"],
      imageAlt:
        "Interface conceitual do projeto MSIIDF com identidade visual monocromática, fotografia editorial e apresentação de produtos de moda.",
      externalUrlLabel: "VER NO BEHANCE",
      caseStudy: {
        heroSubtitle: "Identidade visual e experiência digital",
        role: "Brand & UI Designer",
        type: "Projeto autoral • Branding e e-commerce conceitual",
        skills: ["Branding", "Direção de arte", "UI Design", "Web Design", "Prototipação"],
        problem:
          "MSIIDF nasceu da necessidade de reunir identidade pessoal, moda e produto em uma única experiência. O desafio era transformar o nome MSILVA em uma marca reconhecível e fazer com que essa identidade funcionasse além do logotipo, aparecendo também na fotografia, na direção de arte, na navegação e na apresentação dos produtos.\n\nA marca precisava comunicar movimento, transformação e personalidade sem perder legibilidade ou consistência. Ao mesmo tempo, a interface deveria equilibrar a linguagem editorial da moda com elementos conhecidos de uma experiência de e-commerce.",
        solution:
          "A solução foi criar uma identidade visual autoral e aplicá-la em um e-commerce conceitual de moda. O sistema foi construído a partir da estilização das letras do nome MSILVA, combinando símbolos relacionados a tempo, direção, crescimento, continuidade e transformação.\n\nEssa identidade foi aplicada em uma interface predominantemente preta e branca, composta por fotografias editoriais, tipografia geométrica, mensagens de marca e cards de produtos. O resultado conecta expressão pessoal, apresentação de produto e experiência digital dentro de uma mesma linguagem visual.",
        impact: [
          {
            value: "01",
            label: "Marca com significado",
            description:
              "O símbolo transforma as letras do nome MSILVA em uma composição única, associando cada forma a ideias de tempo, movimento, crescimento e continuidade.",
          },
          {
            value: "02",
            label: "Sistema visual consistente",
            description:
              "A combinação entre paleta monocromática, tipografia geométrica e fotografia de alto contraste criou uma linguagem reconhecível em diferentes aplicações.",
          },
          {
            value: "03",
            label: "Experiência integrada",
            description:
              "A interface reuniu identidade de marca, conteúdo editorial e apresentação de produtos em uma experiência digital coesa e navegável.",
          },
        ],
        body: `## Imersão

O projeto começou como uma exploração de identidade pessoal, moda e experiência digital. Em vez de tratar o trabalho apenas como a criação de um logotipo, a intenção era desenvolver um universo completo, capaz de existir em fotografias, produtos e interfaces.

As referências visuais transitavam entre moda editorial, tecnologia, luxo e estética underground. Essa combinação ajudou a definir uma direção de arte marcada por contrastes, áreas escuras, formas geométricas e imagens recortadas.

> A identidade não representa um estado fixo. Ela acompanha as mudanças de tempo, direção, sentimento e movimento.

## Definição

O conceito central da marca foi construído a partir da transformação. Sentimentos, emoções e ações não permanecem estáticos, e a identidade deveria representar essa mudança constante.

A linguagem visual passou a trabalhar com contrastes como luxo e underground, luz e sombra, passado e futuro, estabilidade e volatilidade. Esses conceitos orientaram a construção do símbolo, a escolha das cores, a tipografia e o comportamento da interface.

## Construção do símbolo

O logotipo foi criado por meio da estilização das letras do nome MSILVA. Cada parte recebeu uma interpretação visual relacionada ao conceito da marca.

A letra M foi inspirada em uma ampulheta inclinada. A ampulheta representa o tempo, enquanto sua inclinação sugere que a trajetória não precisa seguir uma ordem convencional.

A letra S utiliza formas semelhantes a setas apontando para cima e para baixo. Essas direções representam a volatilidade dos sentimentos e as mudanças presentes em uma trajetória pessoal.

As letras I e L formam partes de uma seta direcionada para cima, representando crescimento, evolução e a intenção de continuar avançando.

A letra V, combinada com seus elementos internos, cria uma forma semelhante a um botão de reprodução. O símbolo reforça a ideia de continuidade e movimento.

A letra A aparece parcialmente construída. Essa incompletude representa aquilo que ainda está por vir e mostra que a identidade permanece aberta a novas transformações.

![Estudo de construção do logotipo MSIIDF mostrando a estilização das letras do nome MSILVA.](/assets/msiidf-logo-construction.png)

## Sistema visual

A identidade utiliza principalmente preto e branco. O tom #090909 funciona como base da experiência, criando contraste com fotografias, textos, controles e elementos interativos.

A ausência de uma paleta extensa permite que as imagens e os produtos recebam maior destaque. O branco é aplicado nos conteúdos principais, enquanto variações de cinza ajudam a organizar informações secundárias.

A tipografia Aldrich Regular foi escolhida para títulos e elementos de destaque. Sua construção geométrica e tecnológica complementa o desenho do logotipo.

A tipografia Abel foi utilizada em textos de apoio e conteúdos descritivos. Sua estrutura mais leve cria contraste com os títulos e mantém a leitura simples dentro da interface escura.

![Sistema visual do projeto MSIIDF com paleta preta e branca e aplicação das tipografias Aldrich e Abel.](/assets/msiidf-visual-system.png)

![Sistema visual do projeto MSIIDF com paleta preta e branca e aplicação das tipografias Aldrich e Abel.](/assets/msiidf-typography.png)

## Interface

A interface foi desenvolvida com uma estética minimalista, editorial e monocromática. Grandes áreas vazias, fotografias recortadas e informações distribuídas pelas extremidades da tela mantêm a atenção no modelo, na mensagem e no produto.

A experiência apresenta uma navegação principal com as opções Shop, Products e Contact Us. Durante o percurso, o usuário encontra fotografias editoriais, mensagens relacionadas a performance e persistência, categorias de moda e produtos disponíveis para compra.

Os cards de produto apresentam imagem, variações, nome, preço, botão de compra e ação para adicionar aos favoritos. Essa estrutura aproxima a experiência de um e-commerce sem abandonar a linguagem visual de uma publicação editorial.

![Telas da interface MSIIDF com fotografias editoriais, navegação e cards de produtos de moda.](/assets/msiidf-interface.png)

## Prototipação

O protótipo foi desenvolvido no Figma para demonstrar como a identidade poderia funcionar em uma experiência digital. A navegação vertical, os indicadores e as transições entre conteúdo, modelo e produtos reforçam o conceito de movimento presente na marca.

A solução foi estruturada como uma exploração conceitual. O objetivo não era apresentar um produto comercial validado, mas demonstrar como branding, direção de arte e design de interface poderiam ser trabalhados como partes de um mesmo sistema.

![Protótipo do projeto MSIIDF aplicado em um dispositivo, destacando a experiência digital de moda.](/assets/msiidf-interface.png)

## Próximos passos

Como evolução do projeto, os próximos passos seriam validar a navegação com usuários, adaptar todas as telas para diferentes tamanhos de dispositivo e aprofundar os fluxos de catálogo, detalhes do produto, carrinho e finalização da compra.

Também seria importante revisar a acessibilidade da interface, documentar o sistema visual e transformar o protótipo conceitual em uma especificação preparada para desenvolvimento.`,
      },
    },
    fighterx: {
      name: "FighterX",
      title: "Experiência Imersiva",
      summary: "CTAs claros e navegação intuitiva, focada em experiência e personalização com segmentação de personagens.",
      description:
        "CTAs claros e navegação intuitiva, focada em experiência e personalização do usuário com segmentação de personagens. Visual imersivo e responsivo integra comunidade e e-sports, elevando a experiência além do gameplay.",
      tags: ["Games", "E-sports", "UI Visual"],
      imageAlt: "Interface do projeto FighterX com hero de destaque e grade de seleção de personagens.",
      externalUrlLabel: "VER PROTÓTIPO",
      caseStudy: {
        heroSubtitle: "Landing page e experiência visual para um jogo mobile de e-sports",
        role: "UI/UX Designer",
        type: "Projeto autoral · Landing page para jogo mobile",
        skills: ["UI Design", "Design de interação", "Prototipação", "Responsividade"],
        problem:
          "Jogos mobile de e-sports competem por atenção em poucos segundos: a landing page precisa comunicar a proposta do jogo, gerar desejo de download e apresentar o elenco de personagens sem sobrecarregar quem está apenas descobrindo o produto.\n\nO desafio era estruturar uma experiência que funcionasse tanto para o público competitivo, interessado em classes e estilos de jogo, quanto para um público mais casual, atraído pela estética e pelo apelo visual do jogo.",
        solution:
          "A solução foi organizar a página em blocos de intenção clara: um hero com CTA de download em destaque, uma seção de seleção de personagens (soldiers) com nome, classe e uma frase de identidade para cada um, e blocos de apoio com os diferenciais do jogo.\n\nA grade de personagens foi desenhada para funcionar como um catálogo rápido de reconhecer: cada card combina retrato, categoria (Sniper, Assassin, Tank, Support) e uma descrição curta, permitindo explorar o elenco sem sair da página.",
        impact: [
          {
            value: "01",
            label: "Hierarquia de conversão clara",
            description:
              "O CTA de download aparece logo no hero e se repete nos blocos seguintes, mantendo o caminho para a conversão sempre visível.",
          },
          {
            value: "02",
            label: "Catálogo de personagens escaneável",
            description:
              "Cards padronizados com classe e descrição curta facilitam comparar os personagens rapidamente, mesmo em uma primeira visita.",
          },
          {
            value: "03",
            label: "Identidade visual imersiva",
            description:
              "Paleta escura, tipografia de impacto e composições com sensação de movimento reforçam o tom competitivo do jogo em toda a página.",
          },
        ],
        body: `## Contexto

FighterX é um projeto autoral de landing page para um jogo mobile de e-sports, com foco em apresentar o universo do jogo e conduzir o visitante até o download do aplicativo.

A referência de tom era a comunicação de jogos competitivos: mensagens diretas, senso de urgência e uma estética que remete a ação e tecnologia, sem perder a legibilidade das informações.

## Estrutura da página

A página foi dividida em blocos com uma única intenção cada um. O hero apresenta a proposta do jogo e o CTA principal de download. Em seguida, uma seção explica o contexto narrativo do jogo, e outra apresenta a seleção de personagens.

Cada bloco de apoio reforça um diferencial diferente (plataformas disponíveis, comunidade e chamadas repetidas para download), mantendo o caminho de conversão sempre acessível, sem depender de o usuário rolar até o fim da página.

![Interface do projeto FighterX com hero de destaque e grade de seleção de personagens.](/assets/fighterx-screenshot.png)

## Seleção de personagens

A grade de "soldiers" foi pensada como um catálogo rápido de explorar. Cada card combina retrato, nome, classe (Sniper, Assassin, Tank, Support) e uma frase curta de identidade, permitindo comparar personagens sem abrir telas adicionais.

![Grade de seleção de personagens do FighterX com filtros por classe e cards padronizados](/assets/fighterx-soldiers.png)

Essa estrutura repetível facilita adicionar novos personagens no futuro sem alterar a lógica da página, já que cada card segue o mesmo padrão de informação.

## Sistema visual

A paleta escura, combinada com tipografia de alto impacto e composições com sensação de movimento, reforça o tom competitivo do jogo. Elementos de UI como botões e badges usam contraste alto para se destacar sobre o fundo escuro.

![Hero do FighterX na versão mobile, com CTAs e badges de download em alto contraste](/assets/fighterx-hero-mobile.png)

## Próximos passos

Como evolução do projeto, seria importante validar a hierarquia de informação com usuários reais, testar a usabilidade da seleção de personagens em telas menores e revisar o contraste de acessibilidade nas áreas com fundo escuro.

Também valeria a pena documentar o sistema visual e transformar o protótipo conceitual em uma especificação preparada para desenvolvimento.`,
      },
    },
    "universal-streaming": {
      name: "Universal: Streaming Musical",
      title: "Usabilidade e Conversão",
      summary: "Design mobile-first com recomendações inteligentes e planos flexíveis para todos os perfis.",
      description:
        "Design mobile-first com recomendações inteligentes e planos flexíveis para todos os perfis. Plataforma de streaming musical com experiência personalizada, navegação intuitiva e onboarding fluido, com destaque para engajamento e usabilidade sem atritos.",
      tags: ["Streaming", "Mobile-first", "Conversão"],
      imageAlt: "Interface do projeto Universal com hero de destaque, funcionalidades e comparação de planos.",
      externalUrlLabel: "VER PROTÓTIPO",
      caseStudy: {
        heroSubtitle: "Landing page mobile-first para um app de streaming musical",
        role: "UI/UX Designer",
        type: "Projeto autoral · Landing page para app de streaming",
        skills: ["UI Design", "Mobile-first", "Prototipação", "Design de conversão"],
        problem:
          "Apps de streaming musical competem em um mercado com poucas diferenças reais de catálogo entre concorrentes, então a decisão de assinar costuma depender de como a proposta de valor é comunicada e de quão simples é comparar os planos disponíveis.\n\nO desafio era estruturar uma landing page mobile-first capaz de apresentar os recursos do app e guiar o usuário até a escolha de um plano sem gerar fricção ou dúvida sobre o que cada opção inclui.",
        solution:
          "A solução foi priorizar a hierarquia mobile-first, com blocos curtos e objetivos: um hero com a proposta de valor e uma prévia do player, uma seção de funcionalidades organizadas em cards, e uma comparação de planos com preços, recursos incluídos e CTA de teste gratuito em cada opção.\n\nOs planos foram desenhados lado a lado com os mesmos critérios de comparação, destacando o plano recomendado e deixando claro o que muda entre o gratuito, o individual e o familiar.",
        impact: [
          {
            value: "01",
            label: "Comparação de planos objetiva",
            description:
              "Os três planos usam os mesmos critérios de comparação lado a lado, facilitando a decisão sem depender de blocos longos de texto.",
          },
          {
            value: "02",
            label: "Fluxo mobile-first",
            description:
              "Layout pensado primeiro para telas pequenas, com blocos curtos e CTAs sempre visíveis ao longo da rolagem.",
          },
          {
            value: "03",
            label: "Onboarding guiado por recursos",
            description:
              "A seção de funcionalidades antecede os planos, dando contexto de valor antes de pedir a decisão de assinatura.",
          },
        ],
        body: `## Contexto

Universal é um projeto autoral de landing page para um app de streaming musical, com foco em apresentar a proposta de valor do produto e converter visitantes em assinantes de um dos planos.

O ponto de partida foi pensar mobile-first, já que a maior parte do consumo de streaming musical acontece no celular, e a página precisava funcionar bem antes de qualquer adaptação para telas maiores.

## Estrutura mobile-first

A página foi organizada em blocos curtos, pensados primeiro para a tela do celular. O hero apresenta a proposta de valor com uma prévia do player de música, seguido por uma seção com as principais funcionalidades do app organizadas em cards.

Essa ordem (proposta de valor, depois funcionalidades, depois planos) dá contexto ao usuário antes de pedir uma decisão de assinatura, em vez de apresentar preços logo de início.

![Interface do projeto Universal com hero de destaque, funcionalidades e comparação de planos.](/assets/universal-screenshot.png)

![Hero da versão mobile do Universal, com CTAs de download logo abaixo da proposta de valor](/assets/universal-hero-mobile.png)

## Comparação de planos

Os três planos (gratuito, individual e familiar) foram desenhados lado a lado, usando os mesmos critérios de comparação em cada card: recursos incluídos, preço e um CTA de teste grátis. O plano recomendado recebe destaque visual para facilitar a decisão.

![Comparação dos três planos do Universal lado a lado, com o plano recomendado em destaque](/assets/universal-plans.png)

Manter os mesmos critérios em todos os planos evita que o usuário precise ler blocos longos de texto para entender as diferenças entre as opções.

## Sistema visual

A paleta e a tipografia priorizam contraste e legibilidade em telas pequenas, com CTAs de alto contraste sempre visíveis ao longo da rolagem, reforçando o caminho até a assinatura.

## Próximos passos

Como evolução do projeto, seria importante validar a comparação de planos com testes de usabilidade, testar o fluxo de assinatura ponta a ponta e revisar a experiência de onboarding logo após o cadastro.

Também valeria a pena adaptar todas as telas para diferentes tamanhos de dispositivo e documentar o sistema visual como especificação para desenvolvimento.`,
      },
    },
    "pesquisa-ux-publicidade-emocional": {
      name: "Pesquisa Acadêmica",
      title: "Publicidade Emocional e UX em bancos",
      summary:
        "TCC e artigo científico sobre como a publicidade emocional influencia a experiência do usuário em plataformas digitais.",
      description:
        "Trabalho de Conclusão de Curso e artigo científico derivado (Intercom 2026) investigando, com pesquisa quali-quantitativa e 62 respondentes, como a publicidade emocional influencia a experiência do usuário em plataformas digitais, com recomendações práticas de UX/UI como entregável.",
      tags: ["Pesquisa", "UX Research", "Acadêmico"],
      imageAlt: "Ilustração conceitual de um app bancário digital, tema central da pesquisa.",
      downloads: [
        { label: "BAIXAR ARTIGO (INTERCOM)", href: "/assets/pesquisa-artigo-intercom.pdf" },
        { label: "BAIXAR TCC COMPLETO", href: "/assets/pesquisa-tcc.pdf" },
      ],
      caseStudy: {
        heroSubtitle:
          "Pesquisa sobre como a publicidade emocional influencia a experiência do usuário em plataformas digitais",
        note: "Este projeto reúne meu Trabalho de Conclusão de Curso (TCC) e o artigo científico derivado, apresentado no 49º Congresso Brasileiro de Ciências da Comunicação (Intercom, 2026).",
        role: "Pesquisador e Autor",
        type: "Pesquisa acadêmica · UX Research",
        skills: [
          "Pesquisa quali-quantitativa",
          "Design de questionário",
          "Análise de dados",
          "Revisão bibliográfica",
          "Recomendações de UX/UI",
        ],
        problem:
          "Em um mercado digital saturado de aplicativos e plataformas com funcionalidades semelhantes, a diferenciação entre marcas passa a depender cada vez menos de recursos técnicos e cada vez mais da qualidade da experiência oferecida ao usuário. Segundo o IBGE (2025), a internet já alcança 74,9 milhões de domicílios brasileiros, e o acesso a instituições financeiras foi o uso que mais cresceu no último ano, chegando a 71,2% da população, um cenário que torna a experiência em plataformas bancárias digitais um caso especialmente relevante para investigar.\n\nA pesquisa partiu da seguinte pergunta norteadora: como a publicidade emocional pode influenciar a experiência do usuário na interação com plataformas online?",
        solution:
          "Conduzi uma pesquisa quali-quantitativa combinando revisão bibliográfica (Kotler, Cialdini, Norman, Krug, Fessenden, Fogg, entre outros) com um questionário aplicado a 62 respondentes entre 4 e 18 de maio de 2026. Os dados foram cruzados com o referencial teórico para entender como fatores como usabilidade, confiança e identificação com a marca se relacionam com a permanência dos usuários em plataformas digitais.\n\nMais do que descrever o cenário, o trabalho traduziu os achados em recomendações práticas de design de UX/UI, sobre clareza de navegação, consistência visual e coerência entre o discurso emocional da marca e a experiência real de uso, pensadas para orientar decisões de design, não só discutir teoria.",
        impact: [
          {
            value: "93,3%",
            label: "Percepção de marca ligada à UX",
            description:
              "Dos respondentes concordam (total ou parcialmente) que a experiência de uso de um app influencia sua percepção sobre a marca.",
          },
          {
            value: "76,6%",
            label: "Confusão reduz confiança",
            description:
              "Concordam que uma plataforma confusa diminui a confiança na marca, reforçando a usabilidade como base da credibilidade.",
          },
          {
            value: "81,7%",
            label: "Nubank como referência",
            description:
              "Dos respondentes citam o Nubank como a plataforma bancária mais usada, associada a atributos de praticidade e facilidade de uso.",
          },
        ],
        body: `## Contexto e pergunta de pesquisa

O ponto de partida foi observar que, em um cenário digital com cada vez mais aplicativos e plataformas oferecendo funcionalidades parecidas, a escolha e a permanência do usuário deixam de depender só de recursos técnicos. Escolhi o setor bancário digital como caso concreto para investigar isso, já que é um dos segmentos com maior crescimento de uso no Brasil nos últimos anos.

A pesquisa foi guiada pela seguinte pergunta: como a publicidade emocional pode influenciar a experiência do usuário na interação com plataformas online?

## Metodologia

A investigação combinou abordagem qualitativa e quantitativa: revisão bibliográfica sobre publicidade emocional, comportamento do consumidor e UX (Kotler, Cialdini, Norman, Krug, Fessenden, Fogg, Keller, entre outros), além de um questionário semiestruturado aplicado via Google Forms.

O formulário ficou disponível entre 4 e 18 de maio de 2026, divulgado em redes sociais e grupos online, reunindo 62 respondentes. As perguntas foram organizadas em blocos temáticos: perfil do participante, uso de plataformas bancárias digitais e percepção sobre experiência do usuário, publicidade emocional e relacionamento com marcas.

## Resultados da pesquisa de campo

Na questão qualitativa sobre quais palavras os respondentes associavam às suas plataformas bancárias, os termos mais citados foram Nubank, crédito, praticidade, facilidade e taxas, evidenciando que a experiência bancária digital é percebida por um conjunto de fatores, não só pelo aplicativo isoladamente.

![Nuvem de palavras com os termos mais citados pelos respondentes da pesquisa.](/assets/pesquisa-nuvem-palavras.png)

Já nas perguntas fechadas, os dados confirmaram a relação entre usabilidade e percepção de marca: 93,3% dos respondentes concordam (total ou parcialmente) que a experiência de uso de um app influencia sua percepção sobre a marca, e 76,6% concordam que uma plataforma confusa reduz a confiança na marca. Os fatores mais citados para a permanência em uma plataforma foram hábito (72,7%), experiência de uso (69,1%) e confiança (58,2%).

![Gráfico da pesquisa mostrando que 93,3% dos respondentes associam a experiência de uso à percepção da marca.](/assets/pesquisa-grafico-percepcao-marca.png)

## Recomendações de UX/UI

A partir do cruzamento entre teoria e dados, organizei recomendações práticas de design, entre elas: priorizar clareza e simplicidade na navegação, com fluxos previsíveis e nomenclaturas compreensíveis; manter consistência visual e funcional entre telas, para não romper o modelo mental já construído pelo usuário; e considerar os aspectos emocionais da interação, com uma linguagem mais humana e mensagens de erro menos frias, para que o discurso emocional da marca seja coerente com a experiência real de uso.

## Próximos passos

Como evolução da pesquisa, o ideal seria ampliar a amostragem para incluir participantes de diferentes faixas etárias e perfis de escolaridade, já que o público respondente foi majoritariamente jovem. Também valeria a pena aprofundar com uma etapa qualitativa de observação de usabilidade em diferentes plataformas bancárias, complementando os dados já coletados por questionário.`,
      },
    },
  },
  en: {
    flow: {
      name: "Flow",
      title: "ERP System",
      summary: "ERP system for HR, payroll, timekeeping, leave, and workplace health & safety.",
      description:
        "ERP system for HR, payroll, timekeeping, leave, and workplace health & safety, with flow and system UI improvements.",
      tags: ["ERP", "HR", "Complex systems"],
      requestAccessLabel: "DOWNLOAD PROJECT",
      caseStudy: {
        heroSubtitle: "Redesign of FLOW's Timekeeping module, an HR and time-tracking management system",
        note: "This case presents one of the works I developed for FLOW, an HR, timekeeping and payroll management system.",
        role: "UX/UI Designer",
        type: "B2B Product · HR and Timekeeping Systems",
        skills: ["User research", "UI audit", "Interaction design", "Design system", "Prototyping"],
        problem:
          "FLOW's Timekeeping module had accumulated contrast, legibility and visual hierarchy problems: off-standard and repeated icons, inconsistent text weights across buttons, components placed too close together with no clear hierarchy, oversized alerts taking up action space, and a table that dominated the main screen despite being used infrequently.\n\nBefore making any redesign decisions, we ran qualitative research with client users of the system to understand real usage flows and pain points with the current usability. The interviews revealed consistent friction: time corrections made day by day instead of in batch, navigating across multiple modules just to log a medical certificate, no native time calculator (relying on an external app instead), no way to adjust the schedule for several employees at once, and error messages that didn't explain the cause, impact or how to fix it.",
        solution:
          "Based on the interface audit and the interviews, we prioritized the pain points with the biggest impact on daily use and redesigned the Timekeeping module alongside adjustments to the FLOW platform as a whole. We standardized icons and colors across the platform, reorganized the header by grouping account options inside settings, and added a search field across modules.\n\nIn the Timekeeping module, access now opens a list of company, establishment and contract — instead of the table directly — allowing more than one contract to be open at once, with breadcrumbs for orientation. We added record search and filters, day-type selection, and the ability to confirm and edit multiple entries at once, plus visual highlighting for days with a scheduled or manually entered mark, reducing the time needed to find and fix inconsistencies in the table.",
        impact: [
          {
            value: "01",
            label: "Batch time correction",
            description:
              "Selecting, confirming and editing multiple days at once, replacing day-by-day justification entries.",
          },
          {
            value: "02",
            label: "Simplified navigation",
            description:
              "Breadcrumbs, filters and multi-contract views reduce the need to switch between modules for everyday tasks.",
          },
          {
            value: "03",
            label: "Standardized visual identity",
            description:
              "Icons, colors and text weights unified across the platform, replacing the multiple patterns found in the interface audit.",
          },
        ],
        body: `## Discovery

Before redesigning any screen, we ran qualitative research with client users of the system, aiming to identify friction points in the usage flow and understand how information was being interpreted day to day.

The interviews revealed recurring pain points: time corrections logged day by day instead of in batch, difficulty separating justified from unjustified absences, no native time calculator, no way to adjust the schedule for several employees at once, and the need to navigate across multiple modules just to log a medical certificate or look up documents.

> Much of the friction didn't come from missing features, but from how everyday tasks were spread across different modules.

![Qualitative research insights showing the main friction points reported by users](/assets/flow-insights.png)

## Problems identified

Alongside the research, an interface audit mapped visual inconsistencies affecting the system's clarity: four distinct icon types in use, different text weights across buttons, components placed too close together with no clear hierarchy, alerts taking up action space disproportionate to their content, and a table dominating the main screen despite being consulted infrequently.

![Interface audit pointing out visual overload, oversized alerts and inefficient use of screen space](/assets/flow-problemas.png)

Cross-referencing the research findings with the audit, we prioritized the pain points with the biggest impact on daily use to guide the redesign, instead of trying to fix everything at once.

## Platform-wide changes

To reduce the visual overload identified in the audit, we standardized icons and colors across the FLOW platform, using a single library instead of the four distinct patterns in use. The header was reorganized, grouping account options inside settings to reduce its visual weight, and a cross-module search field was added to reduce reliance on manual menu navigation.

![FLOW Timekeeping module interface](/assets/flow-screenshot.png)

## Timekeeping module changes

Accessing the module now opens a list of company, establishment and contract, instead of the table directly — allowing more than one contract to be open at once, with breadcrumbs to guide navigation. We added record search and filters to make spotting inconsistencies easier.

To reduce the rework reported in the interviews, users can now select days by type, confirm and edit multiple entries at once, instead of justifying day by day. Days with a scheduled or manually entered mark now stand out visually, and the table's text weight was adjusted to reinforce the hierarchy between information.

## Next steps

As an evolution of the project, next steps involve validating the changes with usability testing alongside the interviewed clients, tracking usage metrics for the redesigned module after launch, and applying the same visual standardization to FLOW's remaining modules that haven't gone through the redesign yet.`,
      },
    },
    jobfy: {
      name: "Jobfy",
      title: "Recruitment & Hiring",
      summary: "AI-guided resume building experience, offering templates and personalization focused on employability.",
      description:
        "AI-guided resume building experience, offering templates and personalization focused on employability. An intuitive interface and real-time feedback make it easy for users to adapt at every step.",
      tags: ["Product Design", "AI", "Recruitment"],
      requestAccessLabel: "DOWNLOAD PROJECT",
      caseStudy: {
        note:
          "This case features one of the projects I worked on for Jobfy during my time as a UX/UI Designer.",
        role: "UX/UI Designer",
        type: "B2C Product · Recruitment",
        skills: [
          "Discovery",
          "Data analysis",
          "Information architecture",
          "Prototyping",
          "Design system",
        ],
        problem:
          "The profile-creation journey and hiring process stages at Jobfy demanded too much time and attention from candidates, increasing drop-off before completion.",
        solution:
          "I analyzed usage sessions in Microsoft Clarity to map real, not assumed, friction points. From there, I redesigned the profile-creation journey, reducing steps and reorganizing information by priority, and restructured the information architecture for job creation and candidate management. I also documented components and their loading, success, error and restricted-access states, creating a more consistent foundation for the development team.",
        impact: [
          {
            value: "37%",
            label: "Reduction in profile-creation time",
            description: "Fewer steps and prioritized information made sign-up faster to complete.",
          },
          {
            value: "+1M",
            label: "Users impacted",
            description: "Recruitment and selection solutions used by more than 1 million people.",
          },
          {
            value: "90%",
            label: "User satisfaction",
            description: "Measured using user-centered methods and behavior studies.",
          },
        ],
        body: `## Discovery

Before designing any screen, the goal was to understand exactly where candidates were getting stuck. I analyzed recorded sessions in Microsoft Clarity, mapping clicks, time spent stalled on each field, and drop-off points in the flow.

The data showed a clear pattern: most of the drop-off happened in the very first steps of sign-up, before candidates even saw any value from the platform.

> The first few minutes decided whether a candidate stayed or left — and that was exactly where the flow demanded the most effort.

![Jobfy product screen](/assets/jobfy-screenshot.png)

## Redesigning the journey

With the friction points mapped, I prioritized what actually needed to be filled in right away and deferred secondary fields until after the candidate had already seen value in the platform. I reorganized the information architecture for job creation and candidate management for recruiters, with clearer visual hierarchies between what required immediate action and what was just for tracking.

Every flow decision was validated with clickable prototypes before moving to high fidelity, reducing rework and aligning expectations with the product team.

Not every field could be removed, nor could the sign-up be split into fewer steps, since much of the requested data was mandatory for the system.

![Microsoft Clarity heatmap used to reorganize the sidebar menu by usage frequency](/assets/jobfy-heatmap.png)

## Design system and handoff

To reduce divergence between Figma and what actually shipped, I documented components and all of their states: loading, success, error, empty and restricted-access, along with behavior specs and interaction rules. This gave the development team a single source of truth, instead of relying on implicit decisions during implementation.

![Component specification with documented states and interaction rules](/assets/jobfy-design-system.png)

## Results and takeaways

With a leaner profile-creation flow, the time needed to complete sign-up dropped by 37%. More than the number itself, the process confirmed something important: much of the drop-off wasn't about the interface itself, but about the order and prioritization of the information being asked for, a lesson that went on to guide other flows across the platform.`,
      },
    },
    "delivery-de-roupas": {
      name: "Clothing Delivery App",
      title: "Malla Case Study",
      summary: "A case study for a clothing delivery app, covering ideation, discovery, validation and prototyping.",
      description:
        "A case study for a clothing delivery app, covering the full process: ideation, discovery, validation and prototyping. Decisions grounded in research, user insights and testing, delivering a validated, scalable and user-centered solution.",
      tags: ["Discovery", "Prototyping", "Research"],
      caseStudy: {
        role: "UX Designer",
        type: "Case study · Fashion delivery",
        skills: ["Design Thinking", "Research (qual & quant)", "Empathy mapping", "Prototyping", "Usability testing"],
        problem:
          "Small clothing businesses were hit hard by the pandemic: in the first quarter of 2021 alone, 43,736 apparel retailers closed and 84% of the ones that stayed open saw revenue drop. At the same time, consumers were shifting online, but ran into a recurring barrier: the fear that clothes wouldn't fit. Among the people we surveyed who bought clothes online, 60% had already given up on a purchase for that reason, and 38% needed to exchange or return a product.",
        solution:
          "Interviews with consumers and small retailers pointed us to a trend already used by upscale brands: fashion delivery, or \"malinha,\" where customers try pieces at home before deciding to buy. We designed Malla, a mobile app that brings that service to small clothing retailers, prioritizing features with the MoSCoW method and validating the flow through wireframes, high-fidelity prototypes and usability testing in Maze.",
        impact: [
          {
            value: "92%",
            label: "Shop for clothes on their phone",
            description: "Among online clothes shoppers we surveyed, the phone was the dominant device — the deciding factor for going mobile-first.",
          },
          {
            value: "60%",
            label: "Have given up buying out of fear",
            description: "Consumers who had already abandoned an online purchase over fear the item wouldn't fit.",
          },
          {
            value: "38%",
            label: "Needed an exchange or return",
            description: "Share of online shoppers who needed to request an exchange or return.",
          },
        ],
        body: `## Empathize

The project started during the pandemic, when small clothing businesses were forced to close or move online without much preparation. We ran a quantitative survey with 173 people and a qualitative study to understand how people shop for clothes online.

The data confirmed a clear pattern: fear that an item wouldn't fit was the main thing holding back online purchases, and exchanges or returns were seen as a hassle for buyers, and presumably for sellers too.

> Brands that haven't found new ways to reach consumers need to catch up, or they'll be left behind.

## Define

We organized the interview findings into an empathy map and consolidated the patterns into a persona: Ana, a shopper who started buying clothes online during the pandemic but is afraid items won't fit and doesn't fully trust online stores. Mapping Ana's journey made it clear the most critical moment was between receiving the product and the post-purchase experience, exactly where the broken expectation shows up.

From there, we defined the project's goal: increase revenue for small clothing businesses through technology and new consumption trends, ensuring shoppers feel confident enough at the point of choice to complete the purchase.

## Ideate

Instead of an open brainstorm, we looked at what was already working in the market. We found fashion delivery, or "malinha," a service where customers try pieces at home before deciding to buy, already used by upscale brands for years. The problem: that kind of service was, until then, nearly exclusive to higher-income customers.

The opportunity was clear: what if we democratized access to fashion delivery by formalizing it into an app accessible to small retailers and shoppers of every income level? We mapped the informal "malinha" request flow already used by retailers, prioritized features with the MoSCoW method, and designed the app's user flow.

## Prototype

Since 92% of the online clothes shoppers in our study used their phone to do it, going mobile-first was a natural call. We started from wireframes based on benchmarking fashion apps, and even a car rental app, and evolved into a high-fidelity interface, tested with real users in Maze.

![Malla product screen](/assets/delivery-roupas-screenshot.png)

Usability testing validated the main "malinha" request flow and surfaced small adjustments before delivering the clickable high-fidelity prototype.

## Next steps

As next steps, we mapped the need to research directly with small retailers, not just consumers, build a version where customers assemble their own "malinha" without depending on a style quiz, and define how delivery and returns logistics would work.`,
      },
    },
    nfg: {
      name: "NFG — Nota Fiscal Gaúcha",
      title: "Nota Fiscal Gaúcha Redesign",
      summary:
        "Redesign focused on accessibility, clarity and usability, identifying critical contrast and visual hierarchy issues.",
      description:
        "Redesign focused on accessibility, clarity and usability. Identified critical issues in contrast, legibility and visual hierarchy. Improved information architecture, visual patterns and touch targets with a focus on efficiency and inclusion.",
      tags: ["Accessibility", "Redesign", "Government"],
      caseStudy: {
        heroSubtitle: "A more accessible, readable and consistent experience",
        problem:
          "NFG — Nota Fiscal Gaúcha had critical issues with contrast, visual hierarchy and standardization across its core screens. Buttons with small touch areas, low-contrast text and components with no clear visual priority made simple tasks, like logging in, redeeming a prize or tracking a reward calculation, harder than they needed to be.",
        solution:
          "The redesign focused on three fronts: fixing the contrast and legibility issues found in the audit, reorganizing each screen's information hierarchy around the real importance of each element, and standardizing components, typography and color into a single visual system for the whole app.",
        impact: [
          {
            value: "More readability",
            description: "Fixed the contrast and visual hierarchy issues found in the previous interface, making information easier to read.",
          },
          {
            value: "Less effort",
            description: "Larger touch areas and more direct flows, reducing the effort needed to complete the app's most common tasks.",
          },
          {
            value: "More consistency",
            description: "Standardized components, icons and typography across every screen, making the experience more predictable.",
          },
        ],
        body: `## Experience diagnosis

NFG — Nota Fiscal Gaúcha is the app for Rio Grande do Sul's tax-citizenship program, where residents can look up receipts, enter prize draws and redeem rewards. The redesign started with an audit of the app's core screens as they existed: login, home, My Prizes and Receita Certa, evaluating contrast, visual hierarchy, pattern consistency and touch target sizes.

## Key issues found

On the login screen, the "Sign in" and "Sign up" buttons had a click area smaller than 40px, and the password-recovery option was nearly hidden due to low contrast against the background.

![Login before the redesign](/assets/nfg-login-antes.png)

On the home screen, the navigation bar buttons weren't aligned, the profile icon followed a different pattern from the other cards, margins weren't standardized, card icons used a serif font that hurt readability, and there were no visible notifications for the user.

![Home screen before the redesign](/assets/nfg-home.png)

In My Prizes, the redeem button also had a poor click area, every component on the screen carried the same visual weight regardless of actual importance, and the number of already-paid invoices wasn't clear.

![My Prizes before the redesign](/assets/nfg-meus-premios.png)

In Receita Certa, text contrast made reading difficult, the draw still being calculated had the same visual priority as already-distributed ones, the calculation date lacked emphasis relative to its importance, and list items had no spacing between them.

![Receita Certa before the redesign](/assets/nfg-receita-certa.png)

## Redesigning the journey

With the issues mapped, the focus shifted to reorganizing each screen around the real importance of information to the user, instead of keeping the order inherited from the previous version. That included regrouping the home screen's cards, emphasizing what requires action, like redeeming a prize or tracking a pending calculation, and simplifying what's purely informational.

## Information hierarchy

Cards were center-aligned and standardized in size, margins and spacing, so reading a screen no longer depended on guessing which element mattered most. On list screens like Receita Certa, items gained consistent spacing and visual grouping.

## Accessibility and readability

Typography was switched to Inter across the app, replacing the serif font used in the home screen's icons, prioritizing legibility across different screen sizes. Text contrast issues were also fixed, including the password-recovery option and the Receita Certa details.

![Typography system](/assets/nfg-tipografia.png)

## Visual system

The existing color palette was kept and formalized as a reference for the team: a primary blue (#005E9B), an accent orange (#E88625), neutrals (#141414 and #FAFAFA), and a secondary blue (#00A9D5) for states and highlights.

![Color palette](/assets/nfg-paleta-cores.png)

## Components and states

Action buttons, like "Sign in" and "Sign up," gained a 48px touch area, and the password-recovery button gained more contrast and prominence alongside the screen's other options. Notifications also became visibly signaled in the navigation.

![Login after the redesign](/assets/nfg-login-depois.png)

## Results and takeaways

The redesign resulted in more readable screens, adequate touch areas, and a visual system that's now consistent across pages that used to follow different standards. It became clear that most of the app's usability problems didn't come from missing features, but from a lack of standardization across screens built at different times, reinforcing how important a documented visual system is from a product's very beginning.`,
      },
    },
    nicolash: {
      name: "Nicolash",
      title: "Online booking with an admin panel",
      summary:
        "A full online booking system, with an admin panel and encrypted data, from design to launch with Claude Code.",
      description:
        "End-to-end build with Claude Code: from a design handoff to an online booking system, a mobile-first admin panel and data encryption, migrated from Next.js/Vercel to PHP/MySQL on HostGator to cut hosting costs.",
      tags: ["Full-stack development", "Claude Code", "Product"],
      imageAlt:
        "Mockup of an online booking app for a beauty studio, with a calendar, available time slots and an admin panel.",
      caseStudy: {
        heroSubtitle:
          "How a beauty studio went from nothing to an online booking system with an admin panel, built from start to launch with Claude Code",
        note: "This case documents, in a hands-on way, a real development journey with Claude Code, from design to launch. The business name, city and figures were changed to protect the client's privacy.",
        role: "Full-stack developer",
        type: "Web development · Product",
        skills: [
          "Prompt engineering for Claude Code",
          "Full-stack architecture",
          "Hosting migration",
          "Data security and encryption",
          "Mobile-first UX",
        ],
        problem:
          "A local beauty business had grown on Instagram but had no real control over its schedule: appointments were booked through direct messages, with no visibility into conflicts and no organized history for the professional.\n\nThe first business website solved the storefront problem, but not the real need behind the request, booking and managing appointments reliably, without relying on back-and-forth messages.",
        solution:
          "I built the business website with Claude Code, then a full online booking system with instant confirmation, cancellation rules and real-time availability, plus a mobile-first admin panel for the owner to manage the schedule, with clients' names and phone numbers protected by encryption and LGPD-aligned data practices.\n\nWhen the monthly hosting cost stopped making sense for the size of the business, the entire backend was rewritten from Next.js/Node to PHP/MySQL, keeping the exact same API contract and deployed through cPanel with Git Version Control, with no visible difference for the client.",
        impact: [
          {
            value: "100%",
            label: "Feature parity after the migration",
            description:
              "Booking, admin panel and authentication all work identically after swapping the entire hosting platform and backend language.",
          },
          {
            value: "0",
            label: "Double-booked slots",
            description:
              "A concurrency lock in the database prevents two bookings from landing on the same slot, even across two different backends over the project's lifetime.",
          },
          {
            value: "2",
            label: "Complete architectures",
            description:
              "The backend was written twice under the same API contract, once in Node.js/Postgres (Vercel) and once in PHP/MySQL (HostGator), with no noticeable difference for the end user.",
          },
        ],
        body: `## Context: a small business, a real need

The starting point was a request common among small local businesses: a beauty professional, who I'll call Nicolash in this case study, already had a presence on Instagram but no website. Clients booked appointments through direct messages, with no real view of the schedule, no organized history, and no way for the professional to control scheduling conflicts.

The initial goal was simple: build a beautiful, responsive business website with the services and prices. That goal changed quite a bit over the course of the project, which is, in practice, the most honest picture of how a real project evolves.

## From Figma to Claude Code

Before any screen was designed, the initial briefing was collected directly from the client: photos of the procedures and the space for the website, the price table for each service, and also the rules she already used informally day to day, like a maintenance policy for nails or lashes and a withdrawal policy, meaning how cancellations worked. That basic material was what fed the design in Figma.

The project started in Figma, gathering style references, section structure and visual identity from that briefing. That material was taken into Claude Design, where the interface was refined and prepared as a handoff, and then given to Claude Code as a starting point for implementation.

[[EMBED:handoff-flow]]

From there, the process was:

1. Rebuilding the handoff as a real Next.js project, using the image assets provided.
2. Choosing the stack: the best language, the best framework, published for free. The answer was Next.js, specifically because it can be hosted on Vercel with automatic deploys on every commit, no manual server configuration, plus zero cost to validate the product.
3. Iterating from visual feedback, based on screenshots and notes about the interface, treated as a reusable design pattern rather than a one-off tweak.
4. Mobile responsiveness as a requirement from the first delivery, since most of a local beauty studio's audience browses from a phone.

[[EMBED:process-steps]]

## The turning point: from storefront to booking system

With the site live, the turning point didn't come from a client request, but from watching the process that already existed behind the storefront: every end client called on WhatsApp or messaged on Instagram to book a time, and each booking required manually checking a Google Calendar before confirming anything. Watching that flow closely made it clear there was an open differentiator there: turning that manual checking into a booking system of its own, where the end client picks a service, sees a calendar with open slots, chooses a day and time, fills in name and phone, and gets the booking confirmed instantly, without depending on a message. The idea came from that observation, not from a request, and in practice it solved exactly the pain that already existed around booking.

[[EMBED:turning-point]]

The business rules all came in plain, conversational language:

[[EMBED:rules-grid]]

Those rules became availability logic in the code: a 30-minute time grid, filling the first open slot in each window, a minimum lead time before a booking, a maximum horizon of 90 days ahead, all computed in the correct time zone, to avoid the classic wrong-midnight bug in scheduling systems.

Alongside booking came the request for an admin panel, designed mobile-first because that's how the business owner would actually use it day to day: see the day's schedule, how many slots are open, confirmed, completed or canceled, manually block time slots, and also enter bookings taken over the phone, in which case the phone number becomes optional but the name is still required.

## Security before going live

Before putting booking into production, a simple and very important question came up: how does this get to production, and how do we make sure that if someone got unauthorized access to the database, clients' data would stay protected.

That question was the turning point from "pretty website" to "a system that stores real client data," and it changed the architecture:

- clients' name and phone number became encrypted at rest in the database, so even unauthorized access wouldn't expose that data in plain text;
- the end client's Instagram field was removed from the form, because less sensitive data stored is, by default, less risk;
- admin panel login switched to a secure session and a hashed password, never stored in plain text anywhere, with a per-IP attempt limit to make brute-forcing harder;
- data collection was reviewed to align with LGPD, Brazil's data protection law, keeping only what's needed for booking to work, with a clear purpose for storing name and phone;
- the interface followed accessibility guidelines close to WCAG, such as adequate color contrast between text and background, a minimum touch target size for buttons, and alt text on images.

This kind of decision doesn't usually show up in a client request, but it's exactly the responsibility that comes with turning a portfolio project into a system real people use.

[[EMBED:timeline]]

## The cost problem, and why migrate hosting

With everything working, the question practically every small business asks, sooner or later, about a digital product came up: does this monthly cost make sense for the size of my business? On the Next.js/Vercel version, the real monthly cost started weighing more than made sense for a business of this size, which triggered an active search for other hosting options.

Vercel is excellent for validating a product quickly, but the plan suited to running a managed database and server functions in production, beyond the free tier, bills per month, in dollars. For a small, local business website, that recurring cost, converted to local currency, stops making sense fairly quickly.

Among the alternatives evaluated, the one that made the most sense was traditional shared hosting, HostGator in this case, with cPanel, PHP and MySQL, for a fraction of the monthly cost, already including professional email and a management panel familiar to any Brazilian agency or freelancer. That choice brought a real architecture change, not just a new provider: the entire backend, which ran on Node.js over Vercel's infrastructure, had to be rewritten in PHP, and the database moved from managed Postgres to MySQL via phpMyAdmin, keeping the same API contract so the client would notice no difference at all in how the site worked.

Comparing the official numbers for each plan's entry tier:

[[EMBED:pricing-comparison]]

## Two possible paths to publish with Claude Code

This project, in practice, turned into two possible paths for anyone who wants to build a website with Claude Code all the way to publishing. It's worth comparing them directly, by clicking on each one:

[[EMBED:path-switcher]]

[[EMBED:migration-diagram]]

Neither path is the absolutely correct one. Path 1 prioritizes speed and managed infrastructure, path 2 prioritizes cost and a hosting model more familiar to anyone already using traditional local hosting providers. The right decision depends on the business's stage and budget, here it changed midway through the project, because the real business changed from "let's validate an idea" into "clients already use this every day, and it needs to cost little to keep running."

## How the migration was actually done

To avoid putting the live site at risk, the PHP rewrite was done in parallel, in a separate branch and worktree from the main project, without touching what was already published on Vercel. The Next.js frontend was configured for static export, plain HTML, CSS and JS output, with no Node server behind it, and every API route was rebuilt in PHP, with the same endpoint names and the same response formats.

Before anything touched the real server, a local environment was set up, with PHP and MySQL installed on the machine itself, simulating the production host, to test every flow: a booking created successfully, an attempt to book on top of an already-taken slot correctly blocked, admin login, a booking manually created by the admin, blocking a time slot. Everything validated locally before deploying.

### cPanel, Git Version Control and the first deploy

In practice, deploying on shared hosting through Git works a lot like a simplified CI/CD pipeline. Hover or click each step:

[[EMBED:deploy-steps]]

This was a real-time, guided walkthrough, with the client sending a screenshot of every cPanel screen, creating the database, importing the key, setting up Git Version Control, file permissions, to confirm, before every click, that the path was the right one. That kind of hand-holding is usually missing from written tutorials, because shared hosting providers name the same thing differently from one another, and one wrong click can take the site down. One thing that catches almost everyone the first time: the temporary URL a host generates before a real domain is pointed doesn't automatically carry over once the final domain is configured. The best practice is to register the domain before configuring anything in production, not after.

[[EMBED:impact-diagram]]

## Result

Today, the end client's flow is to pick the service, see a calendar with the slots that are actually open, choose a day and time, confirm with name and phone, and get the confirmation instantly, without exchanging a single message with anyone before the slot is secured. The owner tracks everything from her phone, in a panel that shows the day's schedule, can block time slots, enter bookings taken over the phone, and never sees a client's name or phone number in plain text anywhere in the database.

And the whole site, booking, admin panel and authentication included, now runs on traditional shared hosting, at a monthly cost that actually matches the real size of the business.`,
      },
    },
    ecosun: {
      name: "EcoSun",
      title: "Solar energy landing page",
      summary: "Conceptual page for a fictional solar energy company, with an interactive simulator and a map of real installs.",
      description:
        "Conceptual landing page for a fictional solar energy company, built entirely in HTML, CSS and JavaScript with Claude Code. A 4-step savings simulator, an interactive map of installed projects, and a scroll-driven narrative, from the first blank screen to a published site in a single work session.",
      tags: ["Landing Page", "Solar Energy", "Interactivity"],
      imageAlt: "EcoSun's opening screen with a 3D solar panel and a live generation counter",
      caseStudy: {
        heroSubtitle: "An interactive landing page for a fictional solar energy company",
        role: "UI/UX Designer",
        type: "Personal project · Solar energy landing page",
        skills: ["UI Design", "Value proposition clarity", "High-fidelity prototyping", "Directing AI-assisted interaction"],
        problem:
          "Most solar energy companies' websites are the same generic brochure: an institutional blurb, a few photos of panels, and a quote request form. Visitors have no way to tell whether it's worth it for their own house before talking to a salesperson, and they rarely see concrete proof that the company has actually installed real systems.\n\nThe personal challenge was solving that with a single page, no backend: give the visitor a way to simulate their own savings before any contact, and show real installs with real numbers, while keeping everything light and fast to ship.",
        solution:
          "The solution was treating the opening screen as a quick answer to three questions: what is this site about, what can I do here right now, and how do I talk to someone if I want to. A 3D solar panel reacts to page scroll, with a live generation counter climbing in kW, and the two most important paths, simulating your own savings and talking on WhatsApp, are visible from the first moment, with nothing to search for.\n\nAt the center of the page sits a 4-step savings simulator (region, property type, monthly spending range, and roof type), built to ask one question at a time. With every answer, an isometric model of the installation updates live, working as a silent salesperson that qualifies interest before any human contact. Right below it, an interactive map of Brazil with six real installs (home, clinic, factory, rural property) shows installed capacity and monthly savings for each case, backing up social proof with a concrete number instead of a generic quote.",
        impact: [
          {
            value: "4",
            label: "Steps in the simulator",
            description:
              "Region, property type, monthly spending, and roof type. The visitor estimates their own system before talking to any salesperson.",
          },
          {
            value: "2",
            label: "Days",
            description: "From the first draft to the live site on Vercel, including all visual and behavior iteration.",
          },
          {
            value: "6",
            label: "Real installs on the map",
            description: "From a home to a factory, each with a photo, installed capacity in kWp and real monthly savings, instead of a generic quote.",
          },
        ],
        body: `## Context

EcoSun is a personal, conceptual project: a fictional solar energy company, built to explore how far a landing page can go with nothing but HTML, CSS and JavaScript, no framework, no build step, no backend, and still feel like a product rather than a brochure.

The tone reference was the opposite of the industry's generic institutional website: instead of just explaining what solar energy is, the page should let the visitor experience the idea before any contact with a salesperson.

## Scroll as narrative

The opening screen's goal was UX before it was visual: in a few seconds, without needing to read much, the visitor should understand that this is a solar energy site, that there's a way to simulate their own savings, and that they can talk to someone directly on WhatsApp. A 3D solar panel reacts to page scroll, with a live generation counter climbing in kW, and the two main buttons, simulate savings and talk on WhatsApp, stay visible at all times, without competing for attention with the rest of the content.

![EcoSun's opening screen with a 3D solar panel, a live generation counter, and capture/conversion/distribution/savings labels](/assets/ecosun-cover.png)

## The simulator as a silent salesperson

The center of the page is a 4-step savings simulator (region, property type, monthly spending range, and roof type), built to ask one question at a time instead of a long form. With every answer, an isometric model of the installation updates live: the roof gains solar panels, the panel and kWp counters climb, and the sun's intensity changes based on the chosen region.

![EcoSun's finished simulator, with the isometric model showing 9 panels installed on the roof and the system summary](/assets/ecosun-simulador.png)

That reactive model is what turns the simulator from a "contact form" into something that already delivers value before any conversation: the visitor leaves with a concrete idea of their own system, not just the promise of a callback.

## Social proof with real data, not a generic quote

Below the simulator, an interactive map of Brazil shows six installed projects, from a home to a factory, each with a photo, capacity in kWp, and real monthly savings. Clicking a point on the map swaps the gallery next to it, with no page reload.

![Interactive map of Brazil with a selected point in Campinas, SP and the project gallery showing photo, capacity and monthly savings](/assets/ecosun-mapa.png)

The page closes with testimonials that also highlight the savings figure, an accordion-style FAQ section, and a direct WhatsApp CTA, always reinforcing the same pattern of concrete proof over a generic claim.

## How the project was actually built

Unlike the other personal projects in this portfolio, EcoSun never went through Figma before code: all of the design, including the simulator's logic and the opening screen's animation, was worked out directly in HTML, CSS and JavaScript, in a single continuous work session with Claude Code, over two days, from the first blank screen to a site live in production on Vercel.

That way of working, designing straight in code and seeing the result live with every change, is what made it possible to pack six different sections (opening screen, simulator, timeline, map, testimonials and FAQ) into a single file, with no framework and no UI dependency beyond a Google Fonts import.

![Mobile version of EcoSun's opening screen, with the solar panel and main CTA adapted for a small screen](/assets/ecosun-mobile.png)

## Next steps

As a next step, it would be worth validating the simulator with real users to calibrate the spending ranges and feedback copy, and testing the page under real paid-traffic conditions, since today it exists as a conceptual design and interaction-direction exercise, not as a market-validated product.`,
      },
    },
    "atelie-cumaru": {
      name: "Ateliê Cumaru",
      title: "Residential architecture studio",
      summary: "A residential architecture and interior design studio, with a color and typography token system defined before any line of code.",
      description:
        "Cumaru is a residential architecture and interior design studio. The project started with color and typography tokens, went through a design stage on Claude's canvas, and was implemented in Next.js and TypeScript by Claude Code, with an accessibility QA pass before publishing.",
      tags: ["Design System", "Typography", "Architecture"],
      imageAlt: "Ateliê Cumaru's opening screen, with the CUMARU wordmark in large type and the site's opening line",
      caseStudy: {
        heroSubtitle: "A residential architecture and interior design studio",
        role: "UI/UX Designer",
        type: "Design system · Web development",
        skills: ["Design systems and tokens", "Editorial typography", "Directing AI-assisted interaction", "Accessibility QA"],
        problem:
          "A small architecture studio's website carries a specific risk: it either ends up looking like a real-estate listing, with a photo grid and a price tag, or it tries too hard to look like a big agency. Neither fits a studio that delivers a handful of houses a year, with time for every detail.\n\nThe personal challenge was solving that with real visual calm: an identity built from a short, named palette and an editorial type scale, instead of generic template components.",
        solution:
          "The solution started before any screen: a color and typography token system, with a clear name for every color and every text size, built to repeat without variation across eight case studies and five different pages. That system was refined on Claude's design canvas, where every page (home, projects, project, about, contact) got its own composition and scroll behavior before any production code.\n\nThe final Next.js and TypeScript implementation followed the same token system closely, and went through a round of accessibility and responsiveness QA before going live, fixing the spots where the design alone hadn't accounted for shorter screens or screen readers.",
        impact: [
          {
            value: "12",
            label: "Named color tokens",
            description: "A short palette (background, ink, green, gold and their variants) applied across the whole site, with no color floating outside the system.",
          },
          {
            value: "2",
            label: "High-severity fixes",
            description: "Accessibility QA flagged 2 high-severity readability issues before launch; both were fixed and retested.",
          },
          {
            value: "5",
            label: "Published routes",
            description: "Home, projects, project, about and contact, with the eight case studies stored as data instead of one-off pages.",
          },
        ],
        body: `## Context

Ateliê Cumaru is a residential architecture and interior design studio, founded in 2014 by two architects, taking on a handful of projects a year with attention to every detail. The site needed to communicate that slower pace through how the content itself shows up on screen.

## The opening screen

The first screen shows the CUMARU wordmark in type large enough to span the full width of the page, followed by a short positioning line and a context block (city, type of practice). The goal was for the first impression to already read as editorial scale, not a real-estate banner.

![Ateliê Cumaru's opening screen, with the CUMARU wordmark in large type and the site's opening line](/assets/cumaru-cover.png)

## From Figma to tokens

Before designing any page, the color and typography system was defined as named tokens in Figma, organized into three layers that reference each other in cascade: primitives, semantic, and component.

The \`primitives\` layer holds only the raw value, with no meaning attached: a beige ramp, a green-gray ramp, a green ramp, and a gold ramp, each with two or three steps (for example \`beige/100\`, \`beige/200\`, \`green/700\`, \`green/900\`). Nothing on the site points directly at a primitive.

The \`semantic\` layer is what the site actually consumes: every variable has a role name, not a color name, and points to a specific primitive. This is where the named tokens used across the whole CSS live:
- \`bg/page\` and \`bg/surface-alt\`: two shades of light beige, for the main background and for internal panels (like the menu).
- \`bg/surface\`: a slightly warm white, for project card backgrounds.
- \`text/primary\` and \`text/secondary\`: a near-black with a green cast for primary text, and a green-gray for secondary text.
- \`text/muted\` and \`text/faint\`: two neutral shades for muted text and inactive states.
- \`text/brand\`: the accent gold, used for labels and accents.
- \`action/bg\` and \`action/bg-hover\`: the brand green and its darker hover variant.
- \`stroke/default\` and \`stroke/focus\`: an almost-transparent divider for separating sections without heavy borders, and a darker gold reserved for focus contrast and accessibility.

The \`component\` layer is the thinnest one: it only exists where a specific component needed its own name instead of reusing the semantic token directly, like \`component.button/bg\` (which points to \`action/bg\`) or \`component.field/border-focus\` (which points to \`stroke/focus\`). Most elements on the site, though, consume the semantic layer directly, with no component alias needed.

![Figma variables panel with the color.primitives, color.semantic, radius, size.control, space, stroke, and typography collections for the Ateliê Cumaru project](/assets/cumaru-tokens.svg)

Beyond color, the file had six smaller collections, all sized to fit a small site without turning into a bloated system:
- \`radius\`: only two values, \`none\` (square corners across almost the entire interface, by design) and \`full\` (a perfect circle, used only on the before/after slider handle and the team portraits).
- \`size.control\`: \`sm\` (44px) and \`md\` (48px), the minimum height for buttons, fields and links, aligned to the minimum accessible touch target.
- \`space\`: a short five-step scale (8, 12, 20, 40 and 64px), covering everything from the gap between an icon and its label to the breathing room between large page blocks.
- \`stroke\`: \`hairline\` (1px, the divider lines) and \`focus\` (2px, the keyboard focus outline).
- \`typography.font-family\`, \`typography.font-size\`, \`typography.font-weight\`, and \`typography.line-height\`: the type scale split into four separate collections, so weight or line-height can change without rebuilding the whole size scale.

The text-size scale has eight steps, largest to smallest: \`giant\` (the CUMARU wordmark and opening headlines), \`h1\`, \`h2\`, \`h3\`, \`lead\` (highlighted paragraphs), \`body\` (running text), \`small\`, and \`eyebrow\` (labels). The whole scale uses Instrument Sans as the primary typeface, with Inter Tight as a fallback, across three weights (regular, medium, bold) and three line-heights (tight for headings, comfortable for running text).

## From Claude Design to Claude Code

With the tokens defined, every page was designed on Claude's design canvas: home, a project list with filters and a gallery/list toggle, a project page with a spec sheet and a before/after comparator, about, and contact. That stage decided each screen's behavior (what animates, what stays pinned while scrolling, what changes on mobile) before any production code.

![Ateliê Cumaru's projects page, with category filters and a toggle between gallery and list view](/assets/cumaru-projetos.png)

The Next.js and TypeScript implementation by Claude Code followed the same tokens closely: one route per page, the eight projects as a single data file instead of loose screens, and the same color and typography names used consistently across every component.

![Ateliê Cumaru's project page, with a title, summary and photo of the interior space](/assets/cumaru-projeto-detalhe.png)

![Ateliê Cumaru's About page, with the studio's positioning copy and a photo of the team](/assets/cumaru-sobre.png)

## QA before launch

Before going live, the site went through a dedicated QA pass: navigation by mouse, wheel, emulated touch and keyboard, across all five routes and all eight projects. The result flagged 2 high-severity readability issues (a pinned header that cut off content on shorter screens, and a photo that covered part of the text at mid-size viewports), plus a set of medium and low-severity contrast and touch-target findings. Both high-severity issues were fixed and the site was retested before publishing.

![Mobile version of Ateliê Cumaru's opening screen, with the wordmark and opening line adapted for a small screen](/assets/cumaru-mobile.png)

## Next steps

As a next step, it would be worth addressing the medium and low-severity findings already mapped in QA (contrast on inactive states, sharing metadata, visual-stability targets), and replacing the blog and social links, decorative for now, with real content.`,
      },
    },
    altiva: {
      name: "ALTIVA",
      title: "High-end residential architecture and engineering",
      summary: "A luxury-brutalist visual identity for a high-end residential architecture and engineering firm: a near-black background, champagne gold, and a line of light crossing headlines, cards and photos.",
      description:
        "ALTIVA is a high-end residential architecture and engineering firm. The visual identity grew out of a luxury-brutalist concept, with a palette, typography and a signature line-of-light motif defined in writing before any screen, 15 approved design screens, and a Next.js and TypeScript implementation faithful to that reference.",
      tags: ["Art Direction", "Design System", "Architecture"],
      imageAlt: "ALTIVA's opening screen, with a photo of a residence at dusk and the line 'Work that commands presence'",
      caseStudy: {
        heroSubtitle: "A luxury-brutalist visual identity for a high-end residential architecture and engineering firm",
        role: "UI/UX Designer",
        type: "Visual identity · Web development",
        skills: ["Art direction", "Visual identity design", "Directing AI-assisted interaction", "Responsiveness"],
        problem:
          "A high-end architecture portfolio carries a specific visual risk: it either turns into a generic real-estate catalog, clean and sterile like a showroom, or it tries too hard to look like an ad agency, full of effects that compete with the work itself. For ALTIVA, neither would do: the identity needed to command its own visual presence without imitating the product it sells.\n\nThe challenge was art direction before it was code: deciding what background, what type weight, what accent color and what graphic element would make the site look as deliberately constructed as the buildings it shows.",
        solution:
          "The solution grew out of a luxury-brutalist concept: a near-black background (#08090B), not pure black, that works like the darkened wall of a gallery, letting the photography and the gold be the real visual lead. Urbanist appears all-caps in the headlines, in a single regular weight with more open line spacing, which reads like an editorial catalog, not a commercial banner. JetBrains Mono shows up only in labels and data, a technical counterpoint, almost like an engineering blueprint, to the headlines' editorial type.\n\nChampagne gold is the one deliberate color accent, reserved for buttons, highlights and the site's visual signature: a horizontal line of light crossing the first A in the logo and repeating as a divider in headlines and cards across all 5 pages. That line isn't a loose graphic flourish: it repeats, in the interface, the same detail that shows up physically in almost every project photo on the site, embedded LED strips under a cantilevered roof, lighting up the façade at night.",
        impact: [
          {
            value: "15",
            label: "Design screens approved before code",
            description: "5 pages in desktop and mobile, plus states like the menu, the form and confirmation, designed and approved before a single line of production code.",
          },
          {
            value: "12",
            label: "Named color tokens in the identity",
            description: "A near-black background, three surface shades, champagne gold in two variants, wood, LED and a sky blue, with no color floating outside the system.",
          },
          {
            value: "2",
            label: "Adjustment rounds, after launch",
            description: "A hero redesign and a full revision of the projects page, each round retested at the same screen sizes before being accepted.",
          },
        ],
        body: `## Context

ALTIVA is a high-end residential architecture and engineering firm, with 8 projects in its portfolio spanning houses, beach houses, penthouses and one commercial build. The visual identity grows out of a concept named "luxury brutalism": the rawness of concrete and square forms paired with a single accent of luxury, gold.

## The palette: a dark gallery, not a bright showroom

The site's background is a near-black (#08090B), not pure black: the difference is subtle, but it avoids the visual void of absolute black and works like the darkened wall of an art gallery, built not to compete with the photography of the work. Three surface shades, each a little lighter than the background, create layered depth without relying on shadows or gradients, keeping the interface flat and solid.

One whole section of the site flips that logic: a near-white background, near-black text, used only on the opening screen, in the built area table, like a technical sheet slipped into a dark catalog. The choice reinforces, by contrast, that the rest of the site is the "dark room," and the spec sheet is the rare moment of full light.

## Typography: two voices, two roles

Two typefaces coexist on the site, each with a clearly defined role. Urbanist carries the headlines and body text, always all-caps in headlines, in a single regular weight with more open line spacing, which gives each line editorial breathing room. JetBrains Mono shows up only in labels, captions and data (areas, filters, locations), a technical counterpoint to the headlines' editorial reading, closer to an engineering blueprint's annotation.

## The gold and the line of light

Champagne gold is used sparingly, reserved for buttons, highlights and the site's visual signature: a horizontal line of light that crosses the first A in the "ALTIVA" logo and repeats as a divider in headlines and cards across all 5 pages.

That line isn't a loose graphic flourish: it repeats, in the interface, the same detail that shows up physically in almost every project photo on the site, embedded LED strips under a cantilevered roof, lighting up the façade at night. Wood and a sky blue round out the palette, used sparingly in material swatches and the day/night comparator.

## The opening screen: from the façade to the step-by-step

The first screen is just a photo of a residence at dusk, its interior already lit, and the line "Work that commands presence.", because the contrast between the still-bright sky and the house's warm light repeats, right in the photograph itself, the same idea the whole site's palette is chasing. The two buttons (view projects, book a meeting) sit aligned on a single row, so they don't break the photo's horizontal composition. Along the bottom of the screen, a running ticker in JetBrains Mono lists the 8 projects in the portfolio with their location and built area, the same technical counterpoint that runs through the whole site.

![ALTIVA's opening screen, with a photo of a residence at dusk and the line "Work that commands presence."](/assets/altiva-cover.png)

Scrolling down the opening screen, before any form, the visitor passes the Day/Night comparator, the carousel of featured projects, in cards with arrows, and the built area table in m², arriving at a timeline called "Five steps, one line": Conversation, Study, Executive design, Construction, and Delivery. It's ALTIVA's whole process laid out before the final call to action; the intent is that by the time someone reaches the "Book a meeting" button, they already know what to expect from the coming weeks, not just the photographed result shown through the rest of the screen.

![The "Five steps, one line" section on ALTIVA's opening screen, with the five phases of the process numbered along a timeline](/assets/altiva-processo.png)

## From projects to a project: navigating the portfolio

The projects screen answers three questions before any project is opened: how many are there, how much has already been built, and which property type the visitor cares about. A scoreboard at the top (projects, total area, average area) recalculates with every filter (Residences, Beach houses, Penthouses, Commercial), and a gallery/list toggle shows the same information in two formats, without reloading the screen.

![ALTIVA's projects page, with a scoreboard that recalculates per filter and a gallery/list toggle](/assets/altiva-projetos.png)

Opening a project leads to the project screen, which puts the spec sheet (location, year, area, suites, parking, timeline) right on the cover, over the façade photo: the first questions any real client would ask in a meeting. Below the cover, 4 chapters (site, concept, materials, delivery) and a floor plan with tabs per level walk through the project in order, followed by material samples, the day/night comparator and a photo gallery.

![ALTIVA's project detail cover, with the Residência Âmbar spec sheet over a photo of the build](/assets/altiva-detalhe.png)

Switching projects doesn't require going back to the list: the bottom of the project page already shows the next project in the portfolio, with a photo, a name and a "View project" button, sequential navigation, built for someone comparing projects one by one without losing their place, with the "Book a meeting" button still visible in the menu throughout that navigation. In this demo, only Residência Âmbar has its own page, so the button still leads to it.

![Footer of an ALTIVA project page, showing the "Next project · 02 Casa Horizonte" card used to switch projects without returning to the list](/assets/altiva-proximo-projeto.png)

## Booking a meeting: what shows up and what it takes

The "Book a meeting" button stays fixed in the menu on every screen of the site and leads straight to the form, no scrolling required. The form splits into 4 short steps, with a progress bar at the top showing exactly how much is left:

1. Property type: residence, beach house, penthouse or commercial;
2. Size and city;
3. Name and email;
4. Review, to confirm the details before submitting.

Each step asks only for the information that step needs, without repeating a question or asking for data that only matters later. On confirmation, a screen states this is a demonstration and no data is actually sent, necessary copy, since the whole site, the company, its clients and its projects, is a portfolio exercise, not a real firm.

![Step 1 of 4 in ALTIVA's "Book a meeting" form, asking for the property type](/assets/altiva-agendamento.png)

## How the screens connect

The diagram below summarizes that path: from the opening screen, already carrying a summary of the process, to the booking confirmation, passing through the projects list and each project's detail screen, with the "Book a meeting" button reachable at any point, from any of these screens, without needing to have already opened a specific project.

![Diagram of ALTIVA's screen flow: Home, Projects, Project and Booking, with the "Book a meeting" button reachable from any of them, ending at the confirmation screen](/assets/altiva-fluxo.svg)

## From identity to implementation

The full identity (palette, typography, logo and the structure of all 5 pages) was written down before any screen, and 15 design screens were designed and approved, desktop and mobile, before any production code. The Next.js and TypeScript implementation followed that visual reference closely, with a UX validation pass and a functionality QA pass before launch, plus two rounds of adjustments once the site was live.

![Mobile version of ALTIVA's opening screen, with the residence photo and the two buttons side by side](/assets/altiva-mobile.png)

## Next steps

As a next step, it would be worth repeating this same identity-and-QA process for the 7 projects that don't yet have their own project page, and addressing accessibility points already mapped, like the running ticker still having no on-screen way to pause it: today it only stays still with the "reduce motion" setting turned on.`,
      },
    },
    msiidf: {
      name: "MSIIDF",
      title: "Case MSIIDF",
      summary: "An authorial visual identity applied to a conceptual fashion and e-commerce experience.",
      description: "An authorial visual identity applied to a conceptual fashion and e-commerce experience.",
      tags: ["Branding", "UI/UX", "Web Design"],
      imageAlt:
        "Conceptual interface for the MSIIDF project with a monochromatic visual identity, editorial photography and fashion product presentation.",
      externalUrlLabel: "VIEW ON BEHANCE",
      caseStudy: {
        heroSubtitle: "Visual identity and digital experience",
        role: "Brand & UI Designer",
        type: "Personal project • Branding and conceptual e-commerce",
        skills: ["Branding", "Art direction", "UI Design", "Web Design", "Prototyping"],
        problem:
          "MSIIDF was born from the need to bring together personal identity, fashion and product into a single experience. The challenge was turning the name MSILVA into a recognizable brand and making that identity work beyond the logo, showing up in photography, art direction, navigation and product presentation as well.\n\nThe brand needed to communicate movement, transformation and personality without losing legibility or consistency. At the same time, the interface had to balance fashion's editorial language with the familiar elements of an e-commerce experience.",
        solution:
          "The solution was to create an authorial visual identity and apply it to a conceptual fashion e-commerce. The system was built by stylizing the letters of the name MSILVA, combining symbols related to time, direction, growth, continuity and transformation.\n\nThat identity was applied to a predominantly black-and-white interface, made up of editorial photography, geometric typography, brand messaging and product cards. The result connects personal expression, product presentation and digital experience within a single visual language.",
        impact: [
          {
            value: "01",
            label: "A brand with meaning",
            description:
              "The symbol turns the letters of the name MSILVA into a single composition, linking each shape to ideas of time, movement, growth and continuity.",
          },
          {
            value: "02",
            label: "A consistent visual system",
            description:
              "The combination of a monochromatic palette, geometric typography and high-contrast photography created a recognizable language across different applications.",
          },
          {
            value: "03",
            label: "An integrated experience",
            description:
              "The interface brought together brand identity, editorial content and product presentation into a cohesive, navigable digital experience.",
          },
        ],
        body: `## Immersion

The project began as an exploration of personal identity, fashion and digital experience. Rather than treating the work as just creating a logo, the intention was to develop a complete universe, one able to exist across photography, products and interfaces.

Visual references moved between editorial fashion, technology, luxury and underground aesthetics. That combination helped define an art direction marked by contrast, dark areas, geometric shapes and cropped imagery.

> Identity doesn't represent a fixed state. It follows the changes of time, direction, feeling and movement.

## Definition

The brand's core concept was built around transformation. Feelings, emotions and actions don't stay static, and the identity needed to represent that constant change.

The visual language went on to work with contrasts like luxury and underground, light and shadow, past and future, stability and volatility. These concepts guided the construction of the symbol, the choice of colors, the typography and the interface's behavior.

## Building the symbol

The logo was created by stylizing the letters of the name MSILVA. Each part received a visual interpretation tied to the brand's concept.

The letter M was inspired by a tilted hourglass. The hourglass represents time, while its tilt suggests that a path doesn't need to follow a conventional order.

The letter S uses shapes similar to arrows pointing up and down. These directions represent the volatility of feelings and the changes present in a personal journey.

The letters I and L form parts of an arrow pointing upward, representing growth, evolution and the intent to keep moving forward.

The letter V, combined with its internal elements, creates a shape similar to a play button. The symbol reinforces the idea of continuity and movement.

The letter A appears partially built. That incompleteness represents what's still to come and shows that the identity remains open to new transformations.

![Study of the MSIIDF logo construction showing the stylization of the letters in the name MSILVA.](/assets/msiidf-logo-construction.png)

## Visual system

The identity uses mostly black and white. The tone #090909 works as the base of the experience, creating contrast with photography, text, controls and interactive elements.

The absence of an extensive palette lets images and products stand out more. White is applied to primary content, while shades of gray help organize secondary information.

Aldrich Regular was chosen for headings and highlighted elements. Its geometric, technological construction complements the logo's design.

Abel was used for supporting text and descriptive content. Its lighter structure creates contrast with the headings and keeps reading simple within the dark interface.

![MSIIDF's visual system with a black-and-white palette and the application of Aldrich and Abel typography.](/assets/msiidf-visual-system.png)

![MSIIDF's visual system with a black-and-white palette and the application of Aldrich and Abel typography.](/assets/msiidf-typography.png)

## Interface

The interface was developed with a minimalist, editorial, monochromatic aesthetic. Large empty areas, cropped photography and information distributed along the edges of the screen keep attention on the model, the message and the product.

The experience presents a main navigation with the options Shop, Products and Contact Us. Along the way, the user encounters editorial photography, messages related to performance and persistence, fashion categories and products available for purchase.

Product cards display an image, variations, name, price, a buy button and an action to add to favorites. This structure brings the experience closer to an e-commerce without abandoning the visual language of an editorial publication.

![MSIIDF interface screens with editorial photography, navigation and fashion product cards.](/assets/msiidf-interface.png)

## Prototyping

The prototype was built in Figma to demonstrate how the identity could function in a digital experience. Vertical navigation, indicators and transitions between content, model and products reinforce the concept of movement present in the brand.

The solution was structured as a conceptual exploration. The goal wasn't to present a validated commercial product, but to demonstrate how branding, art direction and interface design could be worked as parts of a single system.

![MSIIDF prototype applied to a device, highlighting the digital fashion experience.](/assets/msiidf-interface.png)

## Next steps

As an evolution of the project, the next steps would be to validate the navigation with users, adapt every screen for different device sizes, and go deeper on the catalog, product detail, cart and checkout flows.

It would also be important to review the interface's accessibility, document the visual system, and turn the conceptual prototype into a specification ready for development.`,
      },
    },
    fighterx: {
      name: "FighterX",
      title: "Immersive Experience",
      summary: "Clear CTAs and intuitive navigation, focused on experience and personalization with character segmentation.",
      description:
        "Clear CTAs and intuitive navigation, focused on user experience and personalization through character segmentation. An immersive, responsive visual language brings community and e-sports together, elevating the experience beyond gameplay.",
      tags: ["Games", "E-sports", "Visual UI"],
      imageAlt: "FighterX project interface with a featured hero and character selection grid.",
      externalUrlLabel: "VIEW PROTOTYPE",
      caseStudy: {
        heroSubtitle: "Landing page and visual experience for a mobile e-sports game",
        role: "UI/UX Designer",
        type: "Personal project · Landing page for a mobile game",
        skills: ["UI Design", "Interaction Design", "Prototyping", "Responsiveness"],
        problem:
          "Mobile e-sports games compete for attention in a matter of seconds: the landing page needs to communicate the game's proposition, create the desire to download it and present the character roster without overwhelming someone who's just discovering the product.\n\nThe challenge was structuring an experience that worked both for the competitive audience, interested in classes and playstyles, and for a more casual audience drawn in by the game's aesthetic and visual appeal.",
        solution:
          "The solution was to organize the page into blocks with a single clear intent each: a hero with a prominent download CTA, a character selection ('soldiers') section with a name, class and identity line for each one, and supporting blocks highlighting the game's differentiators.\n\nThe character grid was designed to work as a catalog that's quick to scan: each card combines a portrait, a category (Sniper, Assassin, Tank, Support) and a short description, letting visitors explore the roster without leaving the page.",
        impact: [
          {
            value: "01",
            label: "Clear conversion hierarchy",
            description:
              "The download CTA appears right in the hero and repeats through the following blocks, keeping the path to conversion always visible.",
          },
          {
            value: "02",
            label: "Scannable character catalog",
            description:
              "Standardized cards with class and a short description make it easy to compare characters quickly, even on a first visit.",
          },
          {
            value: "03",
            label: "Immersive visual identity",
            description:
              "A dark palette, high-impact typography and compositions with a sense of motion reinforce the game's competitive tone throughout the page.",
          },
        ],
        body: `## Context

FighterX is a personal landing page project for a mobile e-sports game, focused on introducing the game's world and guiding visitors toward downloading the app.

The tone reference was competitive game marketing: direct messaging, a sense of urgency and an aesthetic that evokes action and technology, without losing the legibility of the information.

## Page structure

The page was split into blocks, each with a single intent. The hero presents the game's proposition and the main download CTA. Next, one section explains the game's narrative context, and another presents the character selection.

Each supporting block reinforces a different differentiator (available platforms, community and repeated download prompts), keeping the conversion path always accessible, without relying on the visitor scrolling all the way down.

![FighterX project interface with a featured hero and character selection grid.](/assets/fighterx-screenshot.png)

## Character selection

The "soldiers" grid was designed as a catalog that's quick to explore. Each card combines a portrait, name, class (Sniper, Assassin, Tank, Support) and a short identity line, making it possible to compare characters without opening additional screens.

![FighterX character selection grid with class filters and standardized cards](/assets/fighterx-soldiers.png)

This repeatable structure makes it easy to add new characters in the future without changing the page's logic, since every card follows the same information pattern.

## Visual system

The dark palette, combined with high-impact typography and compositions with a sense of motion, reinforces the game's competitive tone. UI elements like buttons and badges use high contrast to stand out against the dark background.

![FighterX mobile hero with high-contrast CTAs and download badges](/assets/fighterx-hero-mobile.png)

## Next steps

As an evolution of the project, it would be important to validate the information hierarchy with real users, test the usability of the character selection on smaller screens and review accessibility contrast in the darker areas.

It would also be worth documenting the visual system and turning the conceptual prototype into a specification ready for development.`,
      },
    },
    "universal-streaming": {
      name: "Universal: Music Streaming",
      title: "Usability & Conversion",
      summary: "Mobile-first design with smart recommendations and flexible plans for every profile.",
      description:
        "Mobile-first design with smart recommendations and flexible plans for every profile. A music streaming platform with a personalized experience, intuitive navigation and smooth onboarding, focused on engagement and frictionless usability.",
      tags: ["Streaming", "Mobile-first", "Conversion"],
      imageAlt: "Universal project interface with a featured hero, features and plan comparison.",
      externalUrlLabel: "VIEW PROTOTYPE",
      caseStudy: {
        heroSubtitle: "Mobile-first landing page for a music streaming app",
        role: "UI/UX Designer",
        type: "Personal project · Landing page for a streaming app",
        skills: ["UI Design", "Mobile-first", "Prototyping", "Conversion Design"],
        problem:
          "Music streaming apps compete in a market with few real catalog differences between competitors, so the decision to subscribe often depends on how the value proposition is communicated and how easy it is to compare the available plans.\n\nThe challenge was structuring a mobile-first landing page capable of presenting the app's features and guiding the user toward choosing a plan without creating friction or doubt about what each option includes.",
        solution:
          "The solution was to prioritize a mobile-first hierarchy, with short, focused blocks: a hero with the value proposition and a player preview, a features section organized into cards, and a plan comparison with pricing, included features and a free-trial CTA on each option.\n\nThe plans were laid out side by side using the same comparison criteria, highlighting the recommended plan and making clear what changes between the free, individual and family tiers.",
        impact: [
          {
            value: "01",
            label: "Objective plan comparison",
            description:
              "All three plans use the same comparison criteria side by side, making the decision easier without relying on long blocks of text.",
          },
          {
            value: "02",
            label: "Mobile-first flow",
            description:
              "A layout designed for small screens first, with short blocks and CTAs that stay visible throughout the scroll.",
          },
          {
            value: "03",
            label: "Feature-led onboarding",
            description:
              "The features section comes before the plans, giving context on value before asking for the subscription decision.",
          },
        ],
        body: `## Context

Universal is a personal landing page project for a music streaming app, focused on presenting the product's value proposition and converting visitors into subscribers of one of its plans.

The starting point was thinking mobile-first, since most music streaming consumption happens on the phone, and the page needed to work well before any adaptation to larger screens.

## Mobile-first structure

The page was organized into short blocks, designed for the phone screen first. The hero presents the value proposition alongside a music player preview, followed by a section with the app's main features organized into cards.

That order (value proposition, then features, then plans) gives the user context before asking for a subscription decision, instead of leading with pricing.

![Universal project interface with a featured hero, features and plan comparison.](/assets/universal-screenshot.png)

![Mobile hero for Universal, with download CTAs right below the value proposition](/assets/universal-hero-mobile.png)

## Plan comparison

The three plans (free, individual and family) were laid out side by side, using the same comparison criteria on every card: included features, price and a free-trial CTA. The recommended plan gets visual emphasis to make the decision easier.

![Side-by-side comparison of Universal's three plans, with the recommended plan highlighted](/assets/universal-plans.png)

Keeping the same criteria across every plan avoids making the user read long blocks of text to understand the differences between options.

## Visual system

The palette and typography prioritize contrast and legibility on small screens, with high-contrast CTAs that stay visible throughout the scroll, reinforcing the path toward subscribing.

## Next steps

As an evolution of the project, it would be important to validate the plan comparison with usability testing, test the end-to-end subscription flow and review the onboarding experience right after sign-up.

It would also be worth adapting every screen for different device sizes and documenting the visual system as a development-ready specification.`,
      },
    },
    "pesquisa-ux-publicidade-emocional": {
      name: "Academic Research",
      title: "Emotional Advertising & UX in Banking",
      summary:
        "Undergraduate thesis and scientific paper on how emotional advertising shapes user experience on digital platforms.",
      description:
        "Undergraduate thesis and derived scientific paper (Intercom 2026) investigating, through mixed-methods research with 62 respondents, how emotional advertising influences user experience on digital platforms, with practical UX/UI recommendations as the deliverable.",
      tags: ["Research", "UX Research", "Academic"],
      imageAlt: "Conceptual illustration of a digital banking app, the research's central theme.",
      downloads: [
        { label: "DOWNLOAD PAPER (INTERCOM)", href: "/assets/pesquisa-artigo-intercom.pdf" },
        { label: "DOWNLOAD FULL THESIS", href: "/assets/pesquisa-tcc.pdf" },
      ],
      caseStudy: {
        heroSubtitle: "Research on how emotional advertising influences user experience on digital platforms",
        note: "This project brings together my undergraduate thesis and the scientific paper derived from it, presented at the 49th Brazilian Congress of Communication Sciences (Intercom, 2026).",
        role: "Researcher and Author",
        type: "Academic research · UX Research",
        skills: [
          "Mixed-methods research",
          "Survey design",
          "Data analysis",
          "Literature review",
          "UX/UI recommendations",
        ],
        problem:
          "In a digital market saturated with apps and platforms offering similar features, brand differentiation depends less and less on technical capabilities and more on the quality of the experience offered to the user. According to IBGE (2025), the internet already reaches 74.9 million Brazilian households, and access to financial institutions was the fastest-growing internet use in the past year, reaching 71.2% of the population, a scenario that makes the experience on digital banking platforms a particularly relevant case to investigate.\n\nThe research was guided by the following question: how can emotional advertising influence user experience when interacting with online platforms?",
        solution:
          "I conducted mixed-methods research combining a literature review (Kotler, Cialdini, Norman, Krug, Fessenden, Fogg, among others) with a questionnaire answered by 62 respondents between May 4 and 18, 2026. The data was cross-referenced with the theoretical framework to understand how factors like usability, trust and brand identification relate to users staying on digital platforms.\n\nRather than just describing the scenario, the work translated the findings into practical UX/UI design recommendations, on navigation clarity, visual consistency and coherence between a brand's emotional discourse and the actual experience of use, meant to guide design decisions, not just discuss theory.",
        impact: [
          {
            value: "93.3%",
            label: "Brand perception tied to UX",
            description:
              "Of respondents agree (fully or partially) that an app's usage experience influences their perception of the brand.",
          },
          {
            value: "76.6%",
            label: "Confusion reduces trust",
            description:
              "Agree that a confusing platform lowers their trust in the brand, reinforcing usability as the basis of credibility.",
          },
          {
            value: "81.7%",
            label: "Nubank as a reference",
            description:
              "Of respondents cite Nubank as their most-used banking platform, associated with attributes of practicality and ease of use.",
          },
        ],
        body: `## Context and research question

The starting point was noticing that, in a digital landscape with more and more apps and platforms offering similar features, user choice and retention stop depending solely on technical capabilities. I chose the digital banking sector as a concrete case to investigate this, since it's one of the fastest-growing usage segments in Brazil in recent years.

The research was guided by the following question: how can emotional advertising influence user experience when interacting with online platforms?

## Methodology

The investigation combined qualitative and quantitative approaches: a literature review on emotional advertising, consumer behavior and UX (Kotler, Cialdini, Norman, Krug, Fessenden, Fogg, Keller, among others), plus a semi-structured questionnaire administered through Google Forms.

The form was open between May 4 and 18, 2026, shared across social media and online groups, gathering 62 respondents. Questions were organized into thematic blocks: participant profile, use of digital banking platforms, and perception of user experience, emotional advertising and brand relationships.

## Field research results

In the qualitative question about which words respondents associated with their banking platforms, the most cited terms were Nubank, credit, practicality, ease and fees, showing that the digital banking experience is perceived through a combination of factors, not the app in isolation.

![Word cloud with the terms most cited by the research respondents.](/assets/pesquisa-nuvem-palavras.png)

In the closed-ended questions, the data confirmed the relationship between usability and brand perception: 93.3% of respondents agree (fully or partially) that an app's usage experience influences their perception of the brand, and 76.6% agree that a confusing platform lowers trust in the brand. The most cited factors for staying on a platform were habit (72.7%), usage experience (69.1%) and trust (58.2%).

![Research chart showing 93.3% of respondents link usage experience to brand perception.](/assets/pesquisa-grafico-percepcao-marca.png)

## UX/UI recommendations

Cross-referencing theory and data, I organized practical design recommendations, including: prioritizing clarity and simplicity in navigation, with predictable flows and understandable naming; maintaining visual and functional consistency across screens, so as not to break the mental model users already built; and factoring in the emotional side of the interaction, with more human language and warmer error messages, so a brand's emotional discourse stays coherent with the actual experience of use.

## Next steps

As an evolution of the research, it would be worth expanding the sample to include participants from different age groups and education levels, since respondents were mostly young. It would also be worth adding a qualitative usability-observation stage across different banking platforms, complementing the data already collected through the questionnaire.`,
      },
    },
  },
};

export function getProjects(lang: Lang): Project[] {
  return projectsMeta.map((meta) => ({ ...meta, ...projectsText[lang][meta.slug] }));
}

export function getProject(lang: Lang, slug: string): Project | undefined {
  return getProjects(lang).find((p) => p.slug === slug);
}

export function getNextProject(lang: Lang, slug: string): Project | undefined {
  const projects = getProjects(lang);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/mateus-silva-a657a3207/",
  behance: "https://www.behance.net/mateussilva115",
};

export type SiteText = {
  common: { viewMore: string };
  brand: { name: string; person: string; tagline: string; role: string; bio: string };
  home: {
    heroSkills: string[];
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    marqueeWords: string[];
    statsHeading: Heading;
    projectsHeading: Heading;
    projectsCta: string;
    aboutEyebrow: string;
    aboutHeading: Heading;
    aboutCta: string;
    workflowHeading: Heading;
    workflowCta: string;
    contactEyebrow: string;
    contactHeading: Heading;
    contactCta: string;
  };
  stats: { emoji: string; title: string; desc: string; value?: string }[];
  workflow: { n: string; title: string; desc: string }[];
  sobre: {
    eyebrow: string;
    bioParagraphs: string[];
    experienceEyebrow: string;
    experienceHeading: Heading;
    currentBadge: string;
    experiences: {
      role: string;
      org: string;
      period: string;
      current: boolean;
      summary: string;
      bullets: string[];
      products: string[];
    }[];
    educationEyebrow: string;
    educationHeading: Heading;
    education: { title: string; org: string; period: string; desc: string };
    achievementsEyebrow: string;
    achievementsHeading: Heading;
    ctaHeading: string;
    ctaWorkflow: string;
    ctaContact: string;
  };
  fluxo: {
    heading: Heading;
    subtitle: string;
    ctaHeading: string;
    ctaButton: string;
  };
  projetos: { heading: Heading; tabs: { produtos: string; sites: string } };
  projetoDetalhe: {
    back: string;
    toolsHeading: string;
    requestAccess: string;
    visitSite: string;
    passwordGate: {
      title: string;
      description: string;
      passwordLabel: string;
      submitLabel: string;
      cancelLabel: string;
      wrongPasswordMessage: string;
    };
    otherProjects: Heading;
    notFoundTitle: string;
    notFoundBack: string;
    metaRole: string;
    metaPeriod: string;
    metaType: string;
    metaSkills: string;
    problemEyebrow: string;
    problemHeading: Heading;
    solutionEyebrow: string;
    solutionHeading: Heading;
    impactEyebrow: string;
    impactHeading: Heading;
    processEyebrow: string;
    processHeading: Heading;
    nextProject: string;
  };
  contato: {
    eyebrow: string;
    heading: Heading;
    viewProfile: string;
  };
  footer: { tagline: string; navTitle: string; links: { label: string; href: string }[] };
};

const pt: SiteText = {
  common: { viewMore: "VER MAIS" },
  brand: {
    name: "MSIIDF",
    person: "Mateus Silva",
    tagline: "Transformando ideias em experiências digitais memoráveis",
    role: "Product Designer e UX/UI Designer com experiência na construção e evolução de produtos digitais B2B e B2C, especialmente em soluções de recrutamento, gestão de pessoas e rotinas de RH.",
    bio: "Transformo processos, regras de negócio e jornadas complexas em experiências mais claras e eficientes. Integro inteligência artificial ao meu fluxo de trabalho para analisar requisitos, sintetizar informações, explorar alternativas de interface e estruturar documentações mais completas. Atuo de forma end-to-end, da compreensão do problema até a validação e o acompanhamento da solução implementada — estruturando jornadas, fluxos e interfaces de alta fidelidade, e trabalhando próximo a Product Owners, analistas de negócio e desenvolvedores em refinamentos, handoff e validação das entregas.",
  },
  home: {
    heroSkills: ["Product Design", "UX Design", "UI Design", "UX Research"],
    heroCtaPrimary: "VER PROJETOS",
    heroCtaSecondary: "CONTATO",
    marqueeWords: ["UX/UI", "Produto", "Branding", "Web", "Mobile", "B2B", "B2C", "Estratégia"],
    statsHeading: { title: "Feitos e", highlight: "Realizações" },
    projectsHeading: { title: "Projetos e", highlight: "Trabalhos" },
    projectsCta: "VER TODOS OS PROJETOS",
    aboutEyebrow: "Quem sou",
    aboutHeading: { title: "Product Designer", highlight: "orientado a resultado" },
    aboutCta: "SABER MAIS →",
    workflowHeading: { title: "Fluxo de", highlight: "Trabalho" },
    workflowCta: "VER PROCESSO COMPLETO →",
    contactEyebrow: "Contatos",
    contactHeading: { title: "Redes sociais e", highlight: "Contatos" },
    contactCta: "FALAR COMIGO",
  },
  stats: [
    {
      emoji: "😄",
      value: "90%",
      title: "Satisfação",
      desc: "Melhoria da experiência e do contentamento do usuário, com base em metodologias centradas no usuário e estudos de comportamento.",
    },
    {
      emoji: "⏱️",
      value: "37%",
      title: "Redução",
      desc: "Redução de 37% no tempo de criação de perfil para candidatura a vagas.",
    },
    {
      emoji: "⬆️",
      value: "+1M",
      title: "Usuários impactados",
      desc: "Criação de soluções para recrutamento e seleção com impacto em mais de 1 milhão de usuários.",
    },
    {
      emoji: "⇄",
      title: "Produto end-to-end",
      desc: "Criação e validação do produto de ponta a ponta, incluindo pesquisa, fluxos, protótipos e testes. A solução está em operação e contribui para a rentabilidade da empresa.",
    },
  ],
  workflow: [
    {
      n: "01",
      title: "Descoberta",
      desc: "Entendimento do negócio, entrevistas com stakeholders e usuários, mapeamento de regras e restrições do sistema.",
    },
    {
      n: "02",
      title: "Definição",
      desc: "Síntese de insights, definição de problema e hipóteses, priorização com base em impacto e esforço.",
    },
    {
      n: "03",
      title: "Design",
      desc: "Wireframes, fluxos e protótipos de alta fidelidade alinhados ao design system e à identidade da marca.",
    },
    {
      n: "04",
      title: "Testes",
      desc: "Testes de usabilidade com usuários reais sobre o protótipo, coletando feedback qualitativo e quantitativo para validar hipóteses antes da implementação.",
    },
    {
      n: "05",
      title: "Ajustes",
      desc: "Refinamento do design com base nos feedbacks dos testes, corrigindo pontos de atrito e ajustando fluxos antes do handoff.",
    },
    {
      n: "06",
      title: "Handoff",
      desc: "Documentação de specs, componentes e fluxos para o time de desenvolvimento, com acompanhamento próximo da implementação.",
    },
    {
      n: "07",
      title: "Análise",
      desc: "Acompanhamento de métricas pós-lançamento para medir o impacto da solução e orientar próximas iterações.",
    },
  ],
  sobre: {
    eyebrow: "Quem sou",
    bioParagraphs: [
      "Sou Product Designer e UX/UI Designer com experiência na construção e evolução de produtos digitais B2B e B2C, especialmente em soluções de recrutamento, gestão de pessoas e rotinas de RH. Meu trabalho é transformar processos, regras de negócio e jornadas complexas em experiências mais claras, consistentes e eficientes.",
      "Integro inteligência artificial ao meu fluxo de trabalho para analisar requisitos, sintetizar informações, explorar alternativas de interface, acelerar a criação de fluxos e protótipos e estruturar documentações mais completas para produto e desenvolvimento.",
      "Atuo de forma end-to-end, desde a compreensão e definição do problema até a validação e o acompanhamento da solução implementada. Estruturo jornadas, fluxos, wireframes e interfaces de alta fidelidade, considerando estados, exceções, permissões, acessibilidade e diferentes cenários de uso.",
      "Trabalho próximo a Product Owners, analistas de negócio e desenvolvedores durante refinamentos, análise de viabilidade, handoff e validação das entregas. Também contribuo para a criação, documentação e evolução de padrões e componentes de interface, promovendo maior consistência entre os módulos do produto e reduzindo ambiguidades durante o desenvolvimento.",
    ],
    experienceEyebrow: "Trajetória",
    experienceHeading: { title: "Experiência", highlight: "profissional" },
    currentBadge: "POSIÇÃO ATUAL",
    experiences: [
      {
        role: "UX/UI Designer",
        org: "Metadados",
        period: "jan de 2024 — jul de 2026 · 2 anos e 6 meses",
        current: false,
        summary:
          "Atuação na evolução de produtos digitais B2B e B2C voltados à gestão de pessoas, entregas end-to-end, traduzindo necessidades de profissionais de RH e regras de negócio complexas em jornadas mais claras, eficientes e consistentes.",
        bullets: [
          "Estruturação e evolução de fluxos de usuário, wireframes, protótipos navegáveis e interfaces de alta fidelidade no Figma.",
          "Participação na análise de requisitos e no refinamento de soluções junto a Product Owners, desenvolvedores e áreas de negócio.",
          "Criação e documentação de estados, comportamentos, regras de interação, cenários de erro e especificações para desenvolvimento.",
          "Contribuição para a padronização de componentes e padrões visuais, promovendo maior consistência entre diferentes áreas do produto.",
          "Avaliação de usabilidade, acessibilidade, responsividade e clareza das informações durante a construção das soluções.",
          "Acompanhamento da implementação para reduzir divergências entre o projeto no Figma e a experiência entregue no produto.",
          "Análise de dados de comportamento no Mixpanel para identificar pontos de abandono, validar hipóteses e orientar priorizações.",
          "Simplificação de um fluxo com grande quantidade de regras e exceções de folha de pagamento, férias e ponto, melhorando a previsibilidade da operação para usuários e desenvolvimento.",
        ],
        products: ["Jobfy", "Flow", "Admissão Digital", "Vibe"],
      },
      {
        role: "UX/UI Designer",
        org: "Skeel — Recrutamento Inteligente",
        period: "set de 2022 — jan de 2024 · 1 ano e 5 meses · Caxias do Sul, RS",
        current: false,
        summary:
          "Atuação no desenvolvimento e na evolução de uma plataforma de recrutamento e seleção, considerando as necessidades de recrutadores, profissionais de RH e candidatos.",
        bullets: [
          "Mapeei e redesenhei jornadas de criação de vagas, gestão de candidatos e etapas de processos seletivos.",
          "Conduzi entrevistas com usuários e analisei sessões no Microsoft Clarity para identificar problemas, validar hipóteses e orientar melhorias.",
          "Estruturei fluxos, wireframes, protótipos e interfaces responsivas para produtos web.",
          "Redesenhei a jornada de criação de perfil, contribuindo para uma redução de 37% no tempo necessário para concluir a tarefa.",
          "Organizei arquitetura da informação e hierarquias visuais para tornar processos de recrutamento mais compreensíveis.",
          "Documentei componentes e estados de carregamento, sucesso, erro, ausência de dados e restrições de acesso.",
          "Colaborei com produto e engenharia em refinamentos, handoff, acompanhamento da implementação e validação das entregas.",
        ],
        products: ["Jobfy"],
      },
      {
        role: "Assistente de RH (Treinamento e Desenvolvimento) e Estagiário",
        org: "Marcopolo S.A.",
        period: "abr de 2021 — ago de 2022 · 1 ano e 5 meses · Caxias do Sul, RS",
        current: false,
        summary:
          "Assistente de RH (mai–ago de 2022): apoio a processos internos de Treinamento e Desenvolvimento, organização de treinamentos, comunicação com colaboradores e atividades administrativas da área, com contato direto com rotinas de RH, necessidades operacionais e desafios enfrentados por profissionais e colaboradores. Estagiário (abr de 2021–mai de 2022): atuação inicial na área, com foco em pensamento estratégico e design.",
        bullets: [],
        products: [],
      },
    ],
    educationEyebrow: "Formação",
    educationHeading: { title: "Formação", highlight: "acadêmica" },
    education: {
      title: "Bacharelado em Publicidade e Propaganda",
      org: "FSG — Centro Universitário da Serra Gaúcha",
      period: "2021 — jul de 2026",
      desc: "Estudos relacionados a comportamento do consumidor, comunicação e áreas correlatas.",
    },
    achievementsEyebrow: "Por que escolher?",
    achievementsHeading: { title: "Feitos e", highlight: "Realizações" },
    ctaHeading: "Quer ver como eu trabalho?",
    ctaWorkflow: "VER FLUXO DE TRABALHO",
    ctaContact: "FALAR COMIGO",
  },
  fluxo: {
    heading: { title: "Fluxo de", highlight: "Trabalho" },
    subtitle: "Um processo repetível para transformar problemas de negócio complexos em produtos claros e mensuráveis.",
    ctaHeading: "Quer ver isso na prática?",
    ctaButton: "VER PROJETOS",
  },
  projetos: {
    heading: { title: "Projetos e", highlight: "Trabalhos" },
    tabs: { produtos: "Produtos & Sistemas", sites: "Sites & Landing Pages" },
  },
  projetoDetalhe: {
    back: "← VOLTAR PARA PROJETOS",
    toolsHeading: "Ferramentas utilizadas",
    requestAccess: "SOLICITAR ACESSO",
    visitSite: "IR PARA O SITE",
    passwordGate: {
      title: "Acesso restrito",
      description: "Digite a senha para acessar este conteúdo.",
      passwordLabel: "Senha",
      submitLabel: "Acessar",
      cancelLabel: "Cancelar",
      wrongPasswordMessage: "Senha incorreta. Tente novamente.",
    },
    otherProjects: { title: "Outros", highlight: "projetos" },
    notFoundTitle: "Projeto não encontrado",
    notFoundBack: "← Voltar para projetos",
    metaRole: "Papel",
    metaPeriod: "Período",
    metaType: "Tipo",
    metaSkills: "Habilidades",
    problemEyebrow: "O desafio",
    problemHeading: { title: "O", highlight: "Problema" },
    solutionEyebrow: "A abordagem",
    solutionHeading: { title: "A", highlight: "Solução" },
    impactEyebrow: "Resultados",
    impactHeading: { title: "O", highlight: "Impacto" },
    processEyebrow: "Como aconteceu",
    processHeading: { title: "O", highlight: "Processo" },
    nextProject: "Próximo projeto",
  },
  contato: {
    eyebrow: "Contatos",
    heading: { title: "Redes sociais e", highlight: "Contatos" },
    viewProfile: "Ver perfil",
  },
  footer: {
    tagline: "Transformando ideias em experiências digitais memoráveis",
    navTitle: "Navegação",
    links: [
      { label: "Quem sou", href: "/sobre" },
      { label: "Projetos", href: "/projetos" },
      { label: "Fluxo de trabalho", href: "/fluxo-de-trabalho" },
      { label: "Contatos", href: "/contato" },
    ],
  },
};

const en: SiteText = {
  common: { viewMore: "VIEW MORE" },
  brand: {
    name: "MSIIDF",
    person: "Mateus Silva",
    tagline: "Turning ideas into memorable digital experiences",
    role: "Product Designer and UX/UI Designer with experience building and evolving B2B and B2C digital products, especially recruitment, people management and HR-routine solutions.",
    bio: "I turn business processes, rules and complex journeys into clearer, more consistent and efficient experiences. I integrate AI into my workflow to analyze requirements, synthesize information, explore interface alternatives and produce more complete documentation. I work end-to-end — from problem framing to validation and follow-up of the shipped solution — structuring journeys, flows and high-fidelity interfaces, and working closely with Product Owners, business analysts and developers on refinements, handoff and delivery validation.",
  },
  home: {
    heroSkills: ["Product Design", "UX Design", "UI Design", "UX Research"],
    heroCtaPrimary: "VIEW PROJECTS",
    heroCtaSecondary: "CONTACT",
    marqueeWords: ["UX/UI", "Product", "Branding", "Web", "Mobile", "B2B", "B2C", "Strategy"],
    statsHeading: { title: "Highlights and", highlight: "Achievements" },
    projectsHeading: { title: "Projects and", highlight: "Work" },
    projectsCta: "VIEW ALL PROJECTS",
    aboutEyebrow: "About",
    aboutHeading: { title: "Product Designer", highlight: "driven by results" },
    aboutCta: "LEARN MORE →",
    workflowHeading: { title: "Design", highlight: "Workflow" },
    workflowCta: "VIEW FULL PROCESS →",
    contactEyebrow: "Contact",
    contactHeading: { title: "Social and", highlight: "Contact" },
    contactCta: "TALK TO ME",
  },
  stats: [
    {
      emoji: "😄",
      value: "90%",
      title: "Satisfaction",
      desc: "Improved user experience and satisfaction, based on user-centered methods and behavior studies.",
    },
    {
      emoji: "⏱️",
      value: "37%",
      title: "Reduction",
      desc: "37% reduction in the time to build a profile for job applications.",
    },
    {
      emoji: "⬆️",
      value: "+1M",
      title: "Impacted users",
      desc: "Recruitment and selection solutions impacting over 1 million users.",
    },
    {
      emoji: "⇄",
      title: "End-to-end product",
      desc: "Created and validated the product end-to-end, including research, flows, prototypes and testing. The solution is live and contributes to company revenue.",
    },
  ],
  workflow: [
    {
      n: "01",
      title: "Discovery",
      desc: "Understanding the business, interviewing stakeholders and users, mapping system rules and constraints.",
    },
    {
      n: "02",
      title: "Definition",
      desc: "Synthesizing insights, framing the problem and hypotheses, prioritizing by impact and effort.",
    },
    {
      n: "03",
      title: "Design",
      desc: "Wireframes, flows and high-fidelity prototypes aligned with the design system and brand identity.",
    },
    {
      n: "04",
      title: "Testing",
      desc: "Usability testing with real users on the prototype, gathering qualitative and quantitative feedback to validate hypotheses before implementation.",
    },
    {
      n: "05",
      title: "Refinement",
      desc: "Refining the design based on test feedback, fixing friction points and adjusting flows before handoff.",
    },
    {
      n: "06",
      title: "Handoff",
      desc: "Documenting specs, components and flows for the development team, with close follow-up during implementation.",
    },
    {
      n: "07",
      title: "Analysis",
      desc: "Tracking post-launch metrics to measure the solution's impact and guide the next iterations.",
    },
  ],
  sobre: {
    eyebrow: "About",
    bioParagraphs: [
      "I'm a Product Designer and UX/UI Designer with experience building and evolving B2B and B2C digital products, especially recruitment, people management and HR-routine solutions. My work is about turning business processes, rules and complex journeys into clearer, more consistent and efficient experiences.",
      "I integrate artificial intelligence into my workflow to analyze requirements, synthesize information, explore interface alternatives, speed up the creation of flows and prototypes, and produce more complete documentation for product and development.",
      "I work end-to-end, from understanding and framing the problem through to validating and following up on the shipped solution. I structure journeys, flows, wireframes and high-fidelity interfaces, accounting for states, exceptions, permissions, accessibility and different usage scenarios.",
      "I work closely with Product Owners, business analysts and developers during refinement, feasibility analysis, handoff and delivery validation. I also help create, document and evolve interface standards and components, promoting consistency across product modules and reducing ambiguity during development.",
    ],
    experienceEyebrow: "Background",
    experienceHeading: { title: "Professional", highlight: "experience" },
    currentBadge: "CURRENT ROLE",
    experiences: [
      {
        role: "UX/UI Designer",
        org: "Metadados",
        period: "Jan 2024 — Jul 2026 · 2 years and 6 months",
        current: false,
        summary:
          "Working on the evolution of B2B and B2C digital products for people management, delivering end-to-end, translating the needs of HR professionals and complex business rules into clearer, more efficient and consistent journeys.",
        bullets: [
          "Structuring and evolving user flows, wireframes, clickable prototypes and high-fidelity interfaces in Figma.",
          "Participating in requirements analysis and solution refinement together with Product Owners, developers and business teams.",
          "Creating and documenting states, behaviors, interaction rules, error scenarios and specs for development.",
          "Contributing to the standardization of components and visual patterns, improving consistency across different product areas.",
          "Evaluating usability, accessibility, responsiveness and information clarity throughout the build process.",
          "Following up on implementation to reduce divergence between the Figma design and the experience shipped in the product.",
          "Analyzing behavior data in Mixpanel to identify drop-off points, validate hypotheses and guide prioritization.",
          "Simplified a flow with a large number of payroll, vacation and timekeeping rules and exceptions, improving operational predictability for users and development.",
        ],
        products: ["Jobfy", "Flow", "Digital Admission", "Vibe"],
      },
      {
        role: "UX/UI Designer",
        org: "Skeel — Intelligent Recruitment",
        period: "Sep 2022 — Jan 2024 · 1 year and 5 months · Caxias do Sul, RS",
        current: false,
        summary:
          "Worked on developing and evolving a recruitment platform, considering the needs of recruiters, HR professionals and candidates.",
        bullets: [
          "Mapped and redesigned journeys for job creation, candidate management and hiring process stages.",
          "Conducted user interviews and analyzed sessions in Microsoft Clarity to identify problems, validate hypotheses and guide improvements.",
          "Structured flows, wireframes, prototypes and responsive interfaces for web products.",
          "Redesigned the profile-creation journey, contributing to a 37% reduction in the time needed to complete the task.",
          "Organized information architecture and visual hierarchies to make recruitment processes easier to understand.",
          "Documented components and loading, success, error, empty and restricted-access states.",
          "Collaborated with product and engineering on refinements, handoff, implementation follow-up and delivery validation.",
        ],
        products: ["Jobfy"],
      },
      {
        role: "HR Assistant (Training & Development) and Intern",
        org: "Marcopolo S.A.",
        period: "Apr 2021 — Aug 2022 · 1 year and 5 months · Caxias do Sul, RS",
        current: false,
        summary:
          "HR Assistant (May–Aug 2022): supported internal Training & Development processes, organizing training sessions, employee communication and administrative tasks, with direct contact with HR routines, operational needs and challenges faced by employees. Intern (Apr 2021–May 2022): early work in the field, with a focus on strategic thinking and design.",
        bullets: [],
        products: [],
      },
    ],
    educationEyebrow: "Education",
    educationHeading: { title: "Academic", highlight: "background" },
    education: {
      title: "Bachelor's Degree in Advertising",
      org: "FSG — Centro Universitário da Serra Gaúcha",
      period: "2021 — Jul 2026",
      desc: "Studies related to consumer behavior, communication and related fields.",
    },
    achievementsEyebrow: "Why choose me?",
    achievementsHeading: { title: "Highlights and", highlight: "Achievements" },
    ctaHeading: "Want to see how I work?",
    ctaWorkflow: "VIEW WORKFLOW",
    ctaContact: "TALK TO ME",
  },
  fluxo: {
    heading: { title: "Design", highlight: "Workflow" },
    subtitle: "A repeatable process for turning complex business problems into clear, measurable products.",
    ctaHeading: "Want to see it in practice?",
    ctaButton: "VIEW PROJECTS",
  },
  projetos: {
    heading: { title: "Projects and", highlight: "Work" },
    tabs: { produtos: "Products & Systems", sites: "Sites & Landing Pages" },
  },
  projetoDetalhe: {
    back: "← BACK TO PROJECTS",
    toolsHeading: "Tools used",
    requestAccess: "REQUEST ACCESS",
    visitSite: "VISIT SITE",
    passwordGate: {
      title: "Restricted access",
      description: "Enter the password to access this content.",
      passwordLabel: "Password",
      submitLabel: "Access",
      cancelLabel: "Cancel",
      wrongPasswordMessage: "Incorrect password. Please try again.",
    },
    otherProjects: { title: "Other", highlight: "projects" },
    notFoundTitle: "Project not found",
    notFoundBack: "← Back to projects",
    metaRole: "Role",
    metaPeriod: "Period",
    metaType: "Type",
    metaSkills: "Skills",
    problemEyebrow: "The challenge",
    problemHeading: { title: "The", highlight: "Problem" },
    solutionEyebrow: "The approach",
    solutionHeading: { title: "The", highlight: "Solution" },
    impactEyebrow: "Results",
    impactHeading: { title: "The", highlight: "Impact" },
    processEyebrow: "How it unfolded",
    processHeading: { title: "The", highlight: "Process" },
    nextProject: "Next project",
  },
  contato: {
    eyebrow: "Contact",
    heading: { title: "Social and", highlight: "Contact" },
    viewProfile: "View profile",
  },
  footer: {
    tagline: "Turning ideas into memorable digital experiences",
    navTitle: "Navigation",
    links: [
      { label: "About", href: "/sobre" },
      { label: "Projects", href: "/projetos" },
      { label: "Workflow", href: "/fluxo-de-trabalho" },
      { label: "Contact", href: "/contato" },
    ],
  },
};

export const siteText: Record<Lang, SiteText> = { pt, en };

export function getSiteText(lang: Lang): SiteText {
  return siteText[lang];
}
