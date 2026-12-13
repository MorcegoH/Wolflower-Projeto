interface PageSeo {
  title: string;
  description: string;
}

/** Uma entrada por página: define as rotas do site, o sitemap e as metatags. */
export const seo = {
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
    title: 'Quem somos | Wolflower Business Consulting',
    description:
      'Conheça Amanda Nascimento, idealizadora da Wolflower, e Heder Santos, cofundador. Consultoria que une custo e receita para empresas que querem subir de patamar.',
  },
  '/diagnostico': {
    title: 'Diagnóstico Flow Gratuito | Wolflower Business Consulting',
    description:
      'Agende uma conversa gratuita com um sócio da Wolflower e saia com as três prioridades de maior impacto em custo, prazo e retenção de clientes.',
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
} satisfies Record<string, PageSeo>;
