import { LEAD_FORM_TYPES } from '../../shared/leads.ts';
import type { Lead, LeadFormType } from '../../shared/leads.ts';

type ParseResult = { ok: true; lead: ParsedLead } | { ok: false; error: string };

/** Todos os campos presentes; os não informados ficam vazios. */
export type ParsedLead = Required<Lead>;

type TextField = Exclude<keyof Lead, 'formType' | 'consent' | 'challenges'>;

const MAX_LENGTHS: Record<TextField, number> = {
  name: 140,
  email: 160,
  company: 160,
  role: 120,
  whatsapp: 40,
  companySize: 60,
  topic: 160,
  participants: 40,
  modality: 60,
  message: 2000,
  sourcePath: 120,
};

/** Campos exigidos por formulário, além de nome e e-mail. */
const REQUIRED_FIELDS: Record<LeadFormType, { fields: TextField[]; error: string }> = {
  diagnostico: {
    fields: ['company', 'role', 'whatsapp'],
    error: 'Preencha empresa, cargo e WhatsApp para agendar o Diagnóstico Flow.',
  },
  treinamento: {
    fields: ['company', 'whatsapp'],
    error: 'Preencha empresa e WhatsApp para solicitar proposta de treinamento.',
  },
  contato: {
    fields: ['whatsapp', 'message'],
    error: 'Informe seu WhatsApp e sua mensagem para continuar.',
  },
  turmas: { fields: [], error: '' },
};

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function isLeadFormType(value: unknown): value is LeadFormType {
  return LEAD_FORM_TYPES.some((type) => type === value);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function findError(lead: ParsedLead): string | null {
  if (lead.name.length < 2) return 'Informe seu nome completo.';
  if (!isValidEmail(lead.email)) return 'Informe um e-mail válido.';
  // "turmas" não exibe caixa de consentimento: o próprio cadastro é o pedido de aviso.
  if (lead.formType !== 'turmas' && !lead.consent) {
    return 'É necessário concordar com a Política de Privacidade para enviar.';
  }
  const { fields, error } = REQUIRED_FIELDS[lead.formType];
  return fields.some((field) => !lead[field]) ? error : null;
}

/** Limpa e valida o corpo da requisição, que pode conter qualquer coisa. */
export function parseLead(body: Record<string, unknown>): ParseResult {
  const { formType, challenges, consent } = body;
  if (!isLeadFormType(formType)) return { ok: false, error: 'Tipo de formulário inválido.' };

  const text = (field: TextField) => cleanText(body[field], MAX_LENGTHS[field]);
  const lead: ParsedLead = {
    formType,
    name: text('name'),
    email: text('email'),
    company: text('company'),
    role: text('role'),
    whatsapp: text('whatsapp'),
    companySize: text('companySize'),
    challenges: Array.isArray(challenges)
      ? challenges.map((item) => cleanText(item, 80)).filter(Boolean).slice(0, 10)
      : [],
    topic: text('topic'),
    participants: text('participants'),
    modality: text('modality'),
    message: text('message'),
    consent: consent === true,
    sourcePath: text('sourcePath'),
  };

  const error = findError(lead);
  return error ? { ok: false, error } : { ok: true, lead };
}
