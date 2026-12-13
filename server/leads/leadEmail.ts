import type { ParsedLead } from './parseLead.ts';

const CELL_STYLE = 'padding:8px 12px;border-bottom:1px solid #e5e7eb;';

export function leadEmailSubject({ formType, company, name }: ParsedLead): string {
  switch (formType) {
    case 'diagnostico':
      return `Novo pedido de Diagnóstico Flow — ${company || name}`;
    case 'treinamento':
      return `Solicitação de Treinamento In Company — ${company || name}`;
    case 'turmas':
      return `Interesse em próximas turmas — ${name}`;
    case 'contato':
      return `Novo contato pelo site — ${name}`;
  }
}

export function leadEmailHtml(lead: ParsedLead): string {
  const rows: Array<[label: string, value: string]> = [
    ['Formulário', lead.formType],
    ['Nome', lead.name],
    ['E-mail', lead.email],
    ['Empresa', lead.company],
    ['Cargo', lead.role],
    ['WhatsApp', lead.whatsapp],
    ['Porte', lead.companySize],
    ['Desafios', lead.challenges.join(', ')],
    ['Tema de interesse', lead.topic],
    ['Participantes', lead.participants],
    ['Modalidade', lead.modality],
    ['Mensagem', lead.message],
    ['Origem', lead.sourcePath || '/'],
    ['Consentimento LGPD', lead.consent ? 'Confirmado' : 'Não informado'],
  ];

  const tableRows = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="${CELL_STYLE}font-weight:600;color:#0F2D52;">${label}</td><td style="${CELL_STYLE}color:#1F2933;">${escapeHtml(value)}</td></tr>`
    )
    .join('');

  return `<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
    <div style="background:#0F2D52;color:#FFFFFF;padding:18px 24px;">
      <strong style="font-size:18px;">Wolflower Business Consulting</strong>
      <div style="font-size:13px;color:#E6C77A;margin-top:4px;">Novo contato via site (${lead.formType})</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">${tableRows}</table>
  </div>`;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
