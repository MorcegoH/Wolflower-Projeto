/**
 * Teste de Maturidade Flow (fase 2): ainda não publicado, conforme o briefing.
 * Para ativar, use <MaturityQuiz /> (src/pages/diagnostico/MaturityQuiz.tsx) em uma página.
 */
export const maturityFronts = [
  {
    id: 'wolf',
    label: 'WOLF · Operações',
    questions: [
      'As decisões de compras consideram custo total, prazo e risco além do menor preço?',
      'A base de fornecedores possui alternativas homologadas e contratos revisados?',
      'Operações de importação, exportação e logística têm custos e prazos previsíveis?',
      'O nível de estoque evita rupturas sem imobilizar capital em excesso?',
    ],
  },
  {
    id: 'flow',
    label: 'FLOW · Processos e Projetos',
    questions: [
      'Os processos centrais funcionam normalmente sem depender de uma única pessoa-chave?',
      'Projetos estratégicos possuem dono definido, cronograma realista e rito de acompanhamento?',
      'A liderança acompanha indicadores semanais confiáveis de prazo, custo e produtividade?',
      'Mudanças de processo são comunicadas e treinadas antes de virar cobrança na rotina?',
    ],
  },
  {
    id: 'flower',
    label: 'FLOWER · Clientes',
    questions: [
      'Existe um processo estruturado de onboarding logo após a assinatura do contrato?',
      'A empresa identifica sinais precoces de insatisfação antes de o cliente cancelar?',
      'NPS e feedbacks dos clientes geram planos de ação com responsáveis e prazo?',
      'O relacionamento pós-venda gera recompras recorrentes e indicações ativas?',
    ],
  },
];
