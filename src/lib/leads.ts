import type { LeadResult, LeadSubmission } from '../../shared/leads';

// Em hospedagem estática não existe /api/leads: defina VITE_PUBLIC_FORM_ENDPOINT (ver README).
const externalEndpoint = import.meta.env.VITE_PUBLIC_FORM_ENDPOINT?.trim();
const endpoint = externalEndpoint || '/api/leads';

const SUBMIT_ERROR =
  'Não foi possível enviar sua solicitação agora. Fale conosco diretamente pelo WhatsApp.';
const CONNECTION_ERROR =
  'Erro de conexão ao enviar o formulário. Fale conosco diretamente pelo WhatsApp.';

export async function submitLead({ honeypot, ...lead }: LeadSubmission): Promise<LeadResult> {
  // Robô detectado: simula sucesso e descarta o envio.
  if (honeypot) return { ok: true };

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
  } catch {
    return { ok: false, error: CONNECTION_ERROR };
  }

  if (externalEndpoint) {
    return response.ok ? { ok: true } : { ok: false, error: SUBMIT_ERROR };
  }

  const result = (await response.json().catch(() => null)) as LeadResult | null;
  return result ?? { ok: false, error: SUBMIT_ERROR };
}
