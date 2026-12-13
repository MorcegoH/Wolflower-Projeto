import type { PartnerProfile } from './types';

export const about = {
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
        name: '[PREENCHER: Nome do(a) Sócio(a) 1]',
        role: '[PREENCHER: Cargo na Wolflower]',
        frontLead: '[PREENCHER: Frente que lidera — ex: WOLF · Operações]',
        bio: '[PREENCHER: Resumo da trajetória prática do(a) sócio(a) 1]',
        linkedin: '[PREENCHER: URL do LinkedIn do(a) sócio(a) 1]',
      },
      {
        id: 'socio-2',
        name: '[PREENCHER: Nome do(a) Sócio(a) 2]',
        role: '[PREENCHER: Cargo na Wolflower]',
        frontLead: '[PREENCHER: Frente que lidera — ex: FLOW · Processos e Projetos]',
        bio: '[PREENCHER: Resumo da trajetória prática do(a) sócio(a) 2]',
        linkedin: '[PREENCHER: URL do LinkedIn do(a) sócio(a) 2]',
      },
      {
        id: 'socio-3',
        name: '[PREENCHER: Nome do(a) Sócio(a) 3]',
        role: '[PREENCHER: Cargo na Wolflower]',
        frontLead: '[PREENCHER: Frente que lidera — ex: FLOWER · Clientes]',
        bio: '[PREENCHER: Resumo da trajetória prática do(a) sócio(a) 3]',
        linkedin: '[PREENCHER: URL do LinkedIn do(a) sócio(a) 3]',
      },
    ] satisfies PartnerProfile[],
  },
  values: {
    title: 'Nossos valores',
    content: '[PREENCHER: valores institucionais definidos pelos sócios]',
  },
};
