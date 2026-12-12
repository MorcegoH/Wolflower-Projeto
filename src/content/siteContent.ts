export interface PlaceholderValue {
  placeholder: string;
  value?: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  front: 'Wolf' | 'Flow' | 'Flower';
  frontLabel: string;
  audience: string;
  modalities: Array<'Online' | 'Presencial' | 'In Company'>;
  workload: PlaceholderValue;
  topics: [string, string, string];
}

export interface PartnerProfile {
  id: string;
  name: PlaceholderValue;
  role: PlaceholderValue;
  frontLead: PlaceholderValue;
  bio: PlaceholderValue;
  linkedin: PlaceholderValue;
}

export interface CaseStudy {
  id: string;
  clientLabel: string;
  front: string;
  challenge: string;
  action: string;
  resultMetric: string;
  authorizedQuote: string;
  authorName: string;
  authorRole: string;
}

export const PLACEHOLDER_PREFIX = '[PREENCHER:';

export function isPlaceholder(val?: string): boolean {
  if (!val) return true;
  return val.trim().startsWith(PLACEHOLDER_PREFIX) || val.trim().startsWith('[PLACEHOLDER:');
}

export function buildWhatsAppHref(rawNumber: string, message: string): string {
  const encodedMsg = encodeURIComponent(message);
  if (isPlaceholder(rawNumber)) {
    return `https://wa.me/?text=${encodedMsg}`;
  }
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) {
    return `https://wa.me/?text=${encodedMsg}`;
  }
  return `https://wa.me/${digits}?text=${encodedMsg}`;
}

const BASE_URL = import.meta.env.BASE_URL || '/';

function withBase(assetPath: string): string {
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${cleanBase}${assetPath.replace(/^\/+/, '')}`;
}

export const siteContent = {
  brand: {
    name: 'Wolflower',
    fullName: 'Wolflower Business Consulting',
    descriptor: 'Consultoria e treinamentos em operações e clientes',
    promise: 'Da compra à recompra.',
    positioning:
      'Para PMEs, indústrias e distribuidores que cresceram mais rápido que seus processos, a Wolflower estrutura a operação de ponta a ponta, com quem já fez isso na prática, e deixa o time treinado para sustentar o resultado.',
  },

  contact: {
    whatsappNumber: '[PREENCHER: número com DDI 55 e DDD]',
    whatsappMessage:
      'Olá! Vim pelo site da Wolflower e quero conversar sobre a minha operação.',
    email: '[PREENCHER: e-mail comercial]',
    linkedinUrl: '[PREENCHER: link do LinkedIn da empresa]',
    city: '[PREENCHER: cidade e abrangência de atendimento]',
    cnpj: '[PREENCHER: CNPJ da Wolflower]',
    calendarEmbedUrl: '[PREENCHER: link do Calendly ou Google Agenda]',
  },

  tracking: {
    ga4Id: '[PREENCHER: ID do GA4, ex: G-XXXXXXXXXX]',
    metaPixelId: '[PREENCHER: ID do Meta Pixel (opcional)]',
    linkedinPartnerId: '[PREENCHER: ID do LinkedIn Insight Tag (opcional)]',
  },

  media: {
    portLogistics: {
      src: withBase('src/assets/images/ops_port_logistics_1797109836235.jpg'),
      alt: 'Terminal portuário de contêineres e logística internacional ao entardecer',
    },
    warehouseSupply: {
      src: withBase('src/assets/images/ops_warehouse_supply_1797109836657.jpg'),
      alt: 'Centro de distribuição industrial organizado com corredores de armazenagem',
    },
    projectBoard: {
      src: withBase('src/assets/images/ops_project_board_1797109837646.jpg'),
      alt: 'Sala executiva com quadro estruturado de planejamento de projetos e indicadores',
    },
    trainingRoom: {
      src: withBase('src/assets/images/academy_training_room_1797109838784.jpg'),
      alt: 'Sala de treinamento corporativo da Wolflower Academy durante capacitação prática',
    },
  },

  navigation: {
    links: [
      { label: 'Soluções', href: '/solucoes' },
      { label: 'Treinamentos', href: '/treinamentos' },
      { label: 'Sobre', href: '/sobre' },
      { label: 'Contato', href: '/contato' },
    ],
    primaryCta: {
      label: 'Agendar diagnóstico',
      href: '/diagnostico',
    },
  },

  seo: {
    '/': {
      title: 'Wolflower Business Consulting | Da compra à recompra',
      description:
        'Consultoria e treinamentos em operações e clientes: compras estratégicas, supply chain para PMEs, comércio exterior, gestão de projetos e customer success.',
    },
    '/solucoes': {
      title: 'Soluções em Operações, Projetos e Clientes | Wolflower',
      description:
        'Consultoria em compras estratégicas, supply chain, comércio exterior, PMO e implantação de customer success. Projetos com execução prática e time treinado.',
    },
    '/treinamentos': {
      title: 'Wolflower Academy | Treinamentos Corporativos e In Company',
      description:
        'Treinamento de compras in company, comércio exterior, supply chain, gestão de projetos, KPIs e customer success. Modalidades online, presencial e in company.',
    },
    '/sobre': {
      title: 'Sobre a Wolflower | Da compra à recompra (wol·FLOW·er)',
      description:
        'Conheça o conceito wol·FLOW·er, os sócios especialistas em operações, projetos e clientes e como atuamos de ponta a ponta.',
    },
    '/diagnostico': {
      title: 'Diagnóstico Flow Gratuito | Wolflower Business Consulting',
      description:
        'Agende 45 minutos gratuitos com um sócio da Wolflower e saia com as três prioridades de maior impacto em custo, prazo e retenção de clientes.',
    },
    '/contato': {
      title: 'Contato | Wolflower Business Consulting',
      description:
        'Fale com a equipe da Wolflower Business Consulting por formulário, e-mail comercial ou WhatsApp para estruturar sua operação.',
    },
    '/privacidade': {
      title: 'Política de Privacidade e LGPD | Wolflower Business Consulting',
      description:
        'Saiba como a Wolflower trata dados pessoais coletados nos formulários do site e gerencia consentimento de cookies conforme a LGPD.',
    },
  } as Record<string, { title: string; description: string }>,

  home: {
    hero: {
      eyebrow: 'CONSULTORIA E TREINAMENTOS EM OPERAÇÕES E CLIENTES',
      h1: 'Da compra à recompra: sua empresa funcionando de ponta a ponta.',
      subtitle:
        'Estruturamos compras, supply chain, comércio exterior, projetos e customer success para empresas que cresceram mais rápido que seus processos.',
      primaryCta: 'Agendar Diagnóstico Flow gratuito',
      secondaryCta: 'Falar no WhatsApp',
      supportLine: 'Conversa de 45 minutos, sem compromisso.',
      photoPlaceholderLabel: 'Espaço reservado para foto real dos sócios em operação',
    },

    warningSigns: {
      title: 'Sua empresa se reconhece em algum destes sinais?',
      items: [
        {
          id: 'compras-preco',
          title: 'Compras decididas no preço, não na estratégia',
          description:
            'Negociações pontuais sem visão de custo total acabam comendo a margem ao longo do mês.',
        },
        {
          id: 'importacoes-atraso',
          title: 'Importações com atraso, multa ou custo surpresa',
          description:
            'Falhas documentais, escolha errada de Incoterms e falta de previsibilidade travam o caixa e o estoque.',
        },
        {
          id: 'pessoa-chave',
          title: 'Processos que só funcionam com uma pessoa',
          description:
            'Quando alguém sai de férias ou deixa a empresa, a rotina para e o retrabalho explode.',
        },
        {
          id: 'projetos-nao-terminam',
          title: 'Projetos que começam e não terminam',
          description:
            'Iniciativas importantes perdem fôlego sem dono claro, cronograma realista e rito de acompanhamento.',
        },
        {
          id: 'clientes-cancelam',
          title: 'Clientes que cancelam sem dar sinal',
          description:
            'Sem acompanhamento ativo pós-venda, a perda só aparece quando o contrato já foi encerrado.',
        },
        {
          id: 'equipe-sem-preparo',
          title: 'Equipe sem preparo para crescer',
          description:
            'O volume aumentou, mas o time continua operando no improviso e sem critérios padronizados.',
        },
      ],
      closing: 'Esses problemas parecem separados. Quase sempre estão conectados.',
      closingLinkLabel: 'Veja como trabalhamos',
    },

    threeFronts: {
      title: 'Uma consultoria para a operação inteira',
      subtitle:
        'Cada frente resolve um elo crítico do negócio — e todas operam integradas da compra à recompra.',
      cards: [
        {
          id: 'wolf',
          badge: 'WOLF · Operações',
          title: 'Abasteça a operação com custo e prazo sob controle.',
          deliverables: [
            'Mapeamento de processos e gargalos operacionais',
            'Strategic sourcing e desenvolvimento de fornecedores',
            'Contratos, negociações e redução de custo total',
            'Importação e exportação com Incoterms, gestão documental e compliance aduaneiro',
          ],
          ctaLabel: 'Ver detalhes',
          href: '/solucoes#operacoes',
        },
        {
          id: 'flow',
          badge: 'FLOW · Processos e Projetos',
          title: 'Tire os planos do papel e faça a rotina rodar sem depender de heróis.',
          deliverables: [
            'Implantação de PMO e metodologias ágeis sob medida',
            'Planejamento e execução de projetos críticos',
            'KPIs e indicadores operacionais confiáveis',
            'Gestão de mudanças e alinhamento entre áreas',
          ],
          ctaLabel: 'Ver detalhes',
          href: '/solucoes#processos-projetos',
        },
        {
          id: 'flower',
          badge: 'FLOWER · Clientes',
          title: 'Faça o cliente ficar, comprar mais e indicar.',
          deliverables: [
            'Desenho completo da jornada do cliente B2B',
            'Implantação de operação de Customer Success',
            'NPS e governança de relacionamento recorrente',
            'Estratégias práticas de retenção e expansão de receita',
          ],
          ctaLabel: 'Ver detalhes',
          href: '/solucoes#clientes',
        },
      ],
    },

    methodFlow: {
      title: 'Como trabalhamos: o Método Flow',
      subtitle:
        'Sem relatórios longos que ficam na gaveta. Quatro etapas objetivas até sua equipe assumir o ritmo.',
      steps: [
        {
          number: '01',
          title: 'Diagnóstico',
          description:
            'Mapeamos a operação real, com dados e conversas diretas com o seu time.',
        },
        {
          number: '02',
          title: 'Desenho',
          description:
            'Priorizamos o que mais pesa em custo, prazo e retenção de clientes.',
        },
        {
          number: '03',
          title: 'Implantação',
          description:
            'Executamos junto com a sua equipe, com cronograma, rotina e responsáveis.',
        },
        {
          number: '04',
          title: 'Sustentação',
          description:
            'Treinamos o time e deixamos os indicadores rodando de forma autônoma.',
        },
      ],
    },

    whyWolflower: {
      title: 'Por que a Wolflower',
      subtitle:
        'Três escolhas que definem o jeito como entramos e saímos de cada projeto.',
      differentials: [
        {
          index: '01',
          title: 'Ponta a ponta',
          description:
            'Um único parceiro do fornecedor ao cliente. Conectamos compras, logística, processos internos e pós-venda sem pontas soltas.',
        },
        {
          index: '02',
          title: 'Prática, não teoria',
          description:
            'Sócios que vêm da operação. Já estivemos dentro de compras, comex, PMO e customer success lidando com meta, prazo e caixa.',
        },
        {
          index: '03',
          title: 'Resultado que fica',
          description:
            'Todo projeto termina com o time treinado e os indicadores rodando, sem criar dependência eterna de consultoria.',
        },
      ],
    },

    experience: {
      title: 'Experiência construída na operação',
      subtitle:
        'Antes de fundar a Wolflower, nossos sócios lideraram na prática os desafios que hoje resolvemos.',
      caption: 'Resultados da trajetória profissional dos sócios.',
      highlights: [
        {
          metric: '[PREENCHER: número]',
          label: 'Projetos de redução de custos conduzidos',
        },
        {
          metric: '[PREENCHER: número]',
          label: 'Operações internacionais geridas',
        },
        {
          metric: '[PREENCHER: número]',
          label: 'Processos de compras estruturados',
        },
        {
          metric: '[PREENCHER: número]',
          label: 'Indicadores operacionais implantados',
        },
        {
          metric: '[PREENCHER: número]',
          label: 'Programas de experiência do cliente',
        },
      ],
    },

    academyPreview: {
      title: 'Treinamentos que viram prática no dia seguinte',
      subtitle:
        'A Wolflower Academy forma equipes em compras, comércio exterior, supply chain, gestão de projetos, KPIs e customer success.',
      modalitiesLabel: 'Modalidades: Online · Presencial · In Company',
      ctaLabel: 'Ver todos os treinamentos',
    },

    aboutSummary: {
      title: 'Quem está por trás da Wolflower',
      text: 'A Wolflower nasceu da união de profissionais com experiência prática em operações, logística internacional, compras estratégicas, gestão de projetos e experiência do cliente. Juntos, cobrimos a sua empresa de ponta a ponta.',
      ctaLabel: 'Conheça nossa história',
      photoPlaceholderLabel: 'Espaço reservado para foto dos sócios fundadores',
    },

    finalCta: {
      title: 'Vamos colocar sua operação em flow?',
      subtitle:
        'Em 45 minutos, você sai com as três prioridades que mais pesam no seu resultado.',
      primaryCta: 'Agendar Diagnóstico Flow',
      secondaryCta: 'Falar no WhatsApp',
    },
  },

  cases: [] as CaseStudy[],

  courses: [
    {
      id: 'comex-pratica',
      title: 'Comércio Exterior na Prática',
      front: 'Wolf',
      frontLabel: 'WOLF · Operações',
      audience: 'Equipes de importação, exportação, compras e logística internacional',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 16h]' },
      topics: [
        'Escolha correta de Incoterms e formação de custos na importação e exportação',
        'Fluxo documental completo para evitar multas, retenções e atrasos aduaneiros',
        'Coordenação entre despachantes, agentes de carga e área financeira',
      ],
    },
    {
      id: 'supply-chain-estrategico',
      title: 'Supply Chain Estratégico',
      front: 'Wolf',
      frontLabel: 'WOLF · Operações',
      audience: 'Gerentes e coordenadores de operações, logística, estoque e PCP',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 16h]' },
      topics: [
        'Mapeamento de gargalos da cadeia de suprimentos e equilíbrio de estoque',
        'Planejamento de demanda, nível de serviço e lead time de reposição',
        'Indicadores práticos para reduzir rupturas e capital parado',
      ],
    },
    {
      id: 'compras-alto-desempenho',
      title: 'Compras de Alto Desempenho',
      front: 'Wolf',
      frontLabel: 'WOLF · Operações',
      audience: 'Compradores seniores, coordenadores e gestores de suprimentos',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 12h]' },
      topics: [
        'Strategic sourcing e análise de custo total de aquisição além do preço unitário',
        'Desenvolvimento, homologação e avaliação contínua de fornecedores',
        'Preparação de rodadas de negociação e cláusulas de proteção em contratos',
      ],
    },
    {
      id: 'formacao-analistas-compras',
      title: 'Formação para Analistas de Compras',
      front: 'Wolf',
      frontLabel: 'WOLF · Operações',
      audience: 'Analistas de compras em início de carreira ou times em estruturação',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 12h]' },
      topics: [
        'Rotina estruturada de requisição, cotação comparativa e pedido de compra',
        'Boas práticas de SLA interno com áreas solicitantes e controle de prazos',
        'Planilha e critérios objetivos para equalização de propostas',
      ],
    },
    {
      id: 'gestao-projetos-lideres',
      title: 'Gestão de Projetos para Líderes',
      front: 'Flow',
      frontLabel: 'FLOW · Processos e Projetos',
      audience: 'Sócios, gerentes e líderes de área que conduzem projetos internos',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 12h]' },
      topics: [
        'Como tirar projetos do papel com escopo claro, dono e marcos quinzenais',
        'Combinação prática de cronograma tradicional e ritos ágeis para PMEs',
        'Condução de mudanças sem travar a operação do dia a dia',
      ],
    },
    {
      id: 'indicadores-kpis',
      title: 'Indicadores e KPIs Operacionais',
      front: 'Flow',
      frontLabel: 'FLOW · Processos e Projetos',
      audience: 'Líderes operacionais, analistas de processos e gestores de PMO',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 8h]' },
      topics: [
        'Definição de KPIs ligados diretamente a custo, prazo, margem e cliente',
        'Estrutura de painel simples de ler e rito semanal de tomada de decisão',
        'Planos de ação objetivos quando o indicador sai da meta',
      ],
    },
    {
      id: 'customer-success-b2b',
      title: 'Customer Success para Empresas B2B',
      front: 'Flower',
      frontLabel: 'FLOWER · Clientes',
      audience: 'Equipes de pós-venda, atendimento, contas-chave e líderes comerciais',
      modalities: ['Online', 'Presencial', 'In Company'],
      workload: { placeholder: '[PREENCHER: carga horária, ex: 12h]' },
      topics: [
        'Desenho da jornada do cliente B2B da assinatura à renovação',
        'Roteiro de onboarding, sinais precoces de risco e gestão de NPS',
        'Playbooks de retenção e identificação de oportunidades de recompra',
      ],
    },
  ] as TrainingCourse[],

  solutionsPage: {
    hero: {
      eyebrow: 'SOLUÇÕES DE PONTA A PONTA',
      title: 'Consultoria aplicada ao que sustenta margem, prazo e recompra.',
      subtitle:
        'Atuamos nas três engrenagens que costumam travar empresas em crescimento: abastecimento e operações, disciplina de execução e relacionamento com clientes.',
    },
    pillars: [
      {
        anchor: 'operacoes',
        badge: 'WOLF · Operações',
        title: 'Supply Chain, Compras Estratégicas e Comércio Exterior',
        problem:
          'Quando compras decide só pelo menor preço unitário, o estoque falta ou sobra no lugar errado e importações sofrem atrasos ou custos imprevistos, a operação consome caixa e compromete a entrega ao cliente.',
        whoIsItFor:
          'Indústrias, distribuidores, importadores, exportadores e PMEs que precisam reduzir custo total de abastecimento e ganhar previsibilidade.',
        methodSteps: [
          'Diagnóstico de gastos, prazos de fornecedores, lead times e fluxo aduaneiro',
          'Desenho da matriz de compras, políticas de estoque e regras de comex',
          'Implantação de negociações estratégicas, contratos e rotina documental',
          'Treinamento de compradores e analistas com indicadores de economia e prazo',
        ],
        areas: [
          {
            name: 'Supply Chain',
            deliverables: [
              'Mapeamento de processos logísticos e de armazenagem',
              'Redução de gargalos entre compras, estoque e expedição',
              'Implantação de KPIs e indicadores operacionais de abastecimento',
              'Planejamento operacional alinhado à demanda real',
            ],
          },
          {
            name: 'Compras Estratégicas',
            deliverables: [
              'Projetos estruturados de redução de custos (TCO)',
              'Desenvolvimento e homologação de fornecedores alternativos',
              'Aplicação de Strategic Sourcing por categoria de gasto',
              'Estruturação de contratos, SLAs e rodadas de negociação',
            ],
          },
          {
            name: 'Comércio Exterior',
            deliverables: [
              'Estruturação ponta a ponta de processos de importação e exportação',
              'Definição segura de Incoterms e análise tributária/logística',
              'Gestão documental e conferência pré-embarque',
              'Compliance aduaneiro e governança com despachantes e agentes',
            ],
          },
        ],
      },
      {
        anchor: 'processos-projetos',
        badge: 'FLOW · Processos e Projetos',
        title: 'Gestão de Projetos, PMO e Melhoria de Processos',
        problem:
          'Projetos estratégicos param no meio, áreas trabalham com versões diferentes do mesmo processo e a empresa depende de pessoas-chave apagando incêndios para manter a rotina.',
        whoIsItFor:
          'Empresas que cresceram rápido, abriram novas unidades ou sistemas e precisam organizar responsabilidades, processos e execução.',
        methodSteps: [
          'Mapeamento dos processos críticos e carteira atual de iniciativas',
          'Desenho de fluxos enxutos, papéis claros e critérios de priorização',
          'Implantação do modelo de PMO, ritos semanais e painel de KPIs',
          'Acompanhamento de gestão de mudanças e capacitação dos líderes internos',
        ],
        areas: [
          {
            name: 'Gestão de Projetos e PMO',
            deliverables: [
              'Estruturação de PMO leve e adequado ao porte da empresa',
              'Combinação prática de metodologias ágeis e gestão de cronogramas',
              'Planejamento, governança e execução de projetos estratégicos',
              'Gestão de mudanças e implantação de KPIs de rotina',
            ],
          },
        ],
      },
      {
        anchor: 'clientes',
        badge: 'FLOWER · Clientes',
        title: 'Customer Success e Customer Experience',
        problem:
          'A equipe comercial conquista novos contratos, mas a entrega pós-venda é reativa, o cliente não percebe valor contínuo e os cancelamentos acontecem sem aviso prévio.',
        whoIsItFor:
          'Empresas B2B de tecnologia, serviços recorrentes, distribuidores e indústrias com base ativa que buscam retenção e aumento de recompra.',
        methodSteps: [
          'Diagnóstico dos motivos de cancelamento, jornada atual e percepção dos clientes',
          'Desenho dos marcos de onboarding, acompanhamento e expansão de conta',
          'Implantação da área ou rotina de Customer Success, NPS e playbooks',
          'Treinamento da equipe e entrega do painel de saúde da carteira',
        ],
        areas: [
          {
            name: 'Customer Success e CX',
            deliverables: [
              'Mapeamento e desenho da jornada do cliente ponta a ponta',
              'Estratégias estruturadas de retenção e combate ao churn',
              'Implantação completa de operação de Customer Success',
              'Programa de NPS e governança recorrente de relacionamento',
            ],
          },
        ],
      },
    ],
    contractFormats: {
      title: 'Formatos de contratação',
      subtitle:
        'Adaptamos o formato de trabalho ao momento e à capacidade de absorção da sua empresa.',
      items: [
        {
          title: 'Consultoria por projeto',
          description:
            'Escopo fechado com entregáveis definidos, cronograma claro e acompanhamento junto ao time.',
        },
        {
          title: 'Mentoria',
          description:
            'Acompanhamento direto aos sócios ou gestores na tomada de decisão e na condução das frentes.',
        },
        {
          title: 'Treinamentos',
          description:
            'Programas práticos abertos ou In Company pela Wolflower Academy para preparar a equipe.',
        },
        {
          title: 'Projetos pontuais',
          description:
            'Atuação cirúrgica em uma dor urgente, como revisão de comex, negociação crítica ou mapeamento.',
        },
        {
          title: 'Terceirização de processos',
          description:
            'Assumimos temporariamente rotinas operacionais estruturadas enquanto sua empresa consolida o time.',
        },
        {
          title: 'Diagnósticos organizacionais',
          description:
            'Raio-x completo de operações, projetos e clientes para definir prioridades com base em dados.',
        },
      ],
    },
  },

  aboutPage: {
    hero: {
      eyebrow: 'SOBRE A WOLFLOWER',
      title: 'Unimos força operacional, fluxo de execução e cuidado com o cliente.',
      subtitle:
        'A Wolflower Business Consulting existe para conectar o que acontece antes do pedido com o que garante a recompra.',
    },
    story: {
      title: 'Nossa história',
      content: '[PREENCHER: como e por que a Wolflower nasceu, trajetória de união dos sócios]',
      locationLabel: 'Sede e atuação',
      locationValue: '[PREENCHER: cidade e se atende todo o Brasil e/ou remotamente]',
    },
    nameMeaning: {
      title: 'O significado de wol·FLOW·er',
      subtitle:
        'Nosso nome carrega as três camadas que sustentam uma empresa saudável de ponta a ponta.',
      layers: [
        {
          code: 'WOLF',
          highlight: 'Força, estratégia e trabalho em matilha',
          front: 'Operações (Supply Chain, Compras e Comércio Exterior)',
          description:
            'Representa firmeza na negociação, proteção de margem e disciplina para abastecer a operação sem sustos.',
        },
        {
          code: 'FLOW',
          highlight: 'Fluxo, processo e execução',
          front: 'Processos e Projetos (PMO, KPIs e Gestão de Mudanças)',
          description:
            'É o elo no centro do nome: transforma estratégia em rotina clara, sem gargalos nem dependência de heróis.',
        },
        {
          code: 'FLOWER',
          highlight: 'Cuidado, crescimento e relacionamento',
          front: 'Clientes (Customer Success e Customer Experience)',
          description:
            'Garante que toda a eficiência construída dentro de casa chegue como valor percebido, retenção e recompra.',
        },
      ],
    },
    partners: {
      title: 'Sócios complementares',
      subtitle:
        'Cada frente da Wolflower é liderada por quem construiu carreira dentro da operação real.',
      items: [
        {
          id: 'socio-1',
          name: { placeholder: '[PREENCHER: Nome do(a) Sócio(a) 1]' },
          role: { placeholder: '[PREENCHER: Cargo na Wolflower]' },
          frontLead: { placeholder: '[PREENCHER: Frente que lidera — ex: WOLF · Operações]' },
          bio: { placeholder: '[PREENCHER: Resumo da trajetória prática do(a) sócio(a) 1]' },
          linkedin: { placeholder: '[PREENCHER: URL do LinkedIn do(a) sócio(a) 1]' },
        },
        {
          id: 'socio-2',
          name: { placeholder: '[PREENCHER: Nome do(a) Sócio(a) 2]' },
          role: { placeholder: '[PREENCHER: Cargo na Wolflower]' },
          frontLead: { placeholder: '[PREENCHER: Frente que lidera — ex: FLOW · Processos e Projetos]' },
          bio: { placeholder: '[PREENCHER: Resumo da trajetória prática do(a) sócio(a) 2]' },
          linkedin: { placeholder: '[PREENCHER: URL do LinkedIn do(a) sócio(a) 2]' },
        },
        {
          id: 'socio-3',
          name: { placeholder: '[PREENCHER: Nome do(a) Sócio(a) 3]' },
          role: { placeholder: '[PREENCHER: Cargo na Wolflower]' },
          frontLead: { placeholder: '[PREENCHER: Frente que lidera — ex: FLOWER · Clientes]' },
          bio: { placeholder: '[PREENCHER: Resumo da trajetória prática do(a) sócio(a) 3]' },
          linkedin: { placeholder: '[PREENCHER: URL do LinkedIn do(a) sócio(a) 3]' },
        },
      ] as PartnerProfile[],
    },
    values: {
      title: 'Nossos valores',
      content: '[PREENCHER: valores institucionais definidos pelos sócios]',
    },
  },

  diagnosticoPage: {
    h1: 'Diagnóstico Flow: descubra onde sua operação está perdendo dinheiro.',
    subtitle:
      'Uma conversa executiva de 45 minutos, direta e sem compromisso, para identificar os gargalos que ligam compras, execução interna e retenção de clientes.',
    whatYouGetTitle: 'O que você recebe nessa conversa',
    whatYouGet: [
      'Conversa de 45 minutos diretamente com um sócio da Wolflower',
      'Leitura integrada das três frentes: operações, processos e clientes',
      'Resumo objetivo com as três prioridades de maior impacto no seu resultado',
    ],
    forWhomTitle: 'Para quem é o Diagnóstico Flow',
    forWhom:
      'Para donos, sócios e gestores de PMEs, indústrias, distribuidores, importadores e empresas B2B que reconhecem sinais de compras no preço, gargalos em comex, projetos parados, dependência de pessoas-chave ou perda silenciosa de clientes.',
    companySizes: [
      'Até 20 colaboradores',
      '21 a 100 colaboradores',
      '101 a 500 colaboradores',
      'Mais de 500 colaboradores',
    ],
    challenges: [
      'Compras',
      'Supply Chain',
      'Comércio Exterior',
      'Projetos',
      'Clientes / CS',
      'Treinamento',
    ],
    consentText: 'Concordo em ser contatado pela Wolflower e li a Política de Privacidade.',
    thankYou: {
      title: 'Pedido de Diagnóstico Flow registrado.',
      description:
        'Nossa equipe analisará suas respostas e retornará pelo e-mail corporativo ou WhatsApp informado para confirmar o melhor horário da conversa de 45 minutos.',
      calendarLabel: 'Prefere adiantar a escolha do horário na agenda?',
    },
  },

  privacyPage: {
    title: 'Política de Privacidade',
    legalNotice: 'REVISAR COM ASSESSORIA JURÍDICA ANTES DA PUBLICAÇÃO FINAL',
    updatedAt: '[PREENCHER: data da última revisão]',
    sections: [
      {
        heading: '1. Controlador dos dados',
        body: 'Este site pertence à Wolflower Business Consulting, inscrita no CNPJ [PREENCHER: CNPJ da Wolflower], sediada em [PREENCHER: cidade e estado], e-mail de contato [PREENCHER: e-mail comercial]. Texto-base para revisão com assessoria jurídica.',
      },
      {
        heading: '2. Dados coletados e finalidade',
        body: 'Coletamos os dados fornecidos voluntariamente nos formulários do site (nome, empresa, cargo, e-mail corporativo, WhatsApp, porte da empresa, desafios operacionais e mensagens) exclusivamente para responder às solicitações de Diagnóstico Flow, propostas de treinamentos In Company, avisos de próximas turmas ou contato comercial.',
      },
      {
        heading: '3. Base legal e consentimento',
        body: 'O envio dos formulários de contato, treinamentos e diagnóstico depende do consentimento explícito do titular na caixa de seleção correspondente, bem como de procedimentos preliminares relacionados a contrato ou solicitação comercial, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
      },
      {
        heading: '4. Cookies e ferramentas de medição',
        body: 'Cookies estritamente necessários mantêm suas preferências de privacidade. Scripts analíticos (como Google Analytics 4) e eventuais pixels de marketing só são carregados após a sua autorização expressa no banner de cookies, podendo ser revogados a qualquer momento pelo link "Gerenciar cookies" no rodapé.',
      },
      {
        heading: '5. Compartilhamento e retenção',
        body: 'Os dados não são vendidos nem cedidos a terceiros para fins alheios ao atendimento da sua solicitação. Podem trafegar apenas por provedores de envio de e-mail ou CRM configurados pela Wolflower sob obrigações de confidencialidade e segurança.',
      },
      {
        heading: '6. Direitos do titular',
        body: 'Você pode solicitar confirmação de tratamento, acesso, correção, anonimização ou eliminação dos seus dados enviando mensagem para [PREENCHER: e-mail de encarregado/DPO ou comercial]. Texto-base para revisão com assessoria jurídica.',
      },
    ],
  },
};
