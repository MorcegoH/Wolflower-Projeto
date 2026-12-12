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
  const publicEndpoint = (import.meta.env.VITE_PUBLIC_FORM_ENDPOINT as string | undefined)?.trim();

  if (publicEndpoint) {
    try {
      const resp = await fetch(publicEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) {
        return {
          ok: false,
          error:
            'Não foi possível enviar sua solicitação agora. Fale conosco diretamente pelo WhatsApp.',
        };
      }
      return { ok: true, mode: 'dispatched' };
    } catch {
      return {
        ok: false,
        error: 'Erro de conexão ao enviar. Se preferir, fale diretamente pelo WhatsApp.',
      };
    }
  }

  try {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 404 || response.status === 405) {
      return {
        ok: false,
        error:
          'Este ambiente estático (GitHub Pages) não possui servidor de formulários configurado. Fale conosco pelo WhatsApp ou configure VITE_PUBLIC_FORM_ENDPOINT.',
      };
    }

    const data = (await response.json().catch(() => ({}))) as LeadSubmissionResponse;
    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error:
          data.error ||
          'Não foi possível enviar sua solicitação. Tente novamente ou fale pelo WhatsApp.',
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      error: 'Erro de conexão ao enviar o formulário. Fale conosco diretamente pelo WhatsApp.',
    };
  }
}
