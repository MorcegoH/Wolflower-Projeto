export type LeadFormType = 'diagnostico' | 'treinamento' | 'turmas' | 'contato';

export interface LeadSubmissionPayload {
  formType: LeadFormType;
  name: string;
  email: string;
  company?: string;
  role?: string;
  whatsapp?: string;
  companySize?: string;
  challenges?: string[];
  topic?: string;
  participants?: string;
  modality?: string;
  message?: string;
  consent: boolean;
  honeypot?: string;
  sourcePath?: string;
}

export interface LeadSubmissionResponse {
  ok: boolean;
  mode?: 'dispatched' | 'ready_for_credentials' | 'accepted';
  error?: string;
}

export async function submitLead(payload: LeadSubmissionPayload): Promise<LeadSubmissionResponse> {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as LeadSubmissionResponse;
  if (!response.ok || !data.ok) {
    return {
      ok: false,
      error: data.error || 'Não foi possível enviar sua solicitação. Tente novamente ou fale pelo WhatsApp.',
    };
  }

  return data;
}
