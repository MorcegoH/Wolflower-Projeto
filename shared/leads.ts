/** Contrato dos formulários, compartilhado entre o site (src/) e o servidor (server/). */

export const LEAD_FORM_TYPES = ['diagnostico', 'treinamento', 'turmas', 'contato'] as const;

export type LeadFormType = (typeof LEAD_FORM_TYPES)[number];

export interface Lead {
  formType: LeadFormType;
  name: string;
  email: string;
  consent: boolean;
  company?: string;
  role?: string;
  whatsapp?: string;
  companySize?: string;
  challenges?: string[];
  topic?: string;
  participants?: string;
  modality?: string;
  message?: string;
  sourcePath?: string;
}

/** O honeypot é um campo invisível: só robôs o preenchem. */
export type LeadSubmission = Lead & { honeypot?: string };

export type LeadResult = { ok: true } | { ok: false; error: string };
