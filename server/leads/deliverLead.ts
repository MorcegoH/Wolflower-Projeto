import { parseSafeWebhookUrl } from '../security/webhookUrl.ts';
import { leadEmailHtml, leadEmailSubject } from './leadEmail.ts';
import type { ParsedLead } from './parseLead.ts';

export interface DeliveryConfig {
  resendApiKey?: string;
  recipientEmail?: string;
  fromEmail: string;
  webhookUrl?: string;
  webhookSecret?: string;
}

/** "unconfigured": nenhum destino (e-mail ou webhook) foi definido no .env. */
type DeliveryResult = 'delivered' | 'failed' | 'unconfigured';

/** Envia o lead a todos os destinos configurados. Basta um deles receber. */
export async function deliverLead(
  lead: ParsedLead,
  config: DeliveryConfig
): Promise<DeliveryResult> {
  const deliveries: Promise<void>[] = [];
  if (config.resendApiKey && config.recipientEmail) deliveries.push(sendEmail(lead, config));
  if (config.webhookUrl) deliveries.push(sendWebhook(lead, config.webhookUrl, config.webhookSecret));
  if (deliveries.length === 0) return 'unconfigured';

  const results = await Promise.allSettled(deliveries);
  for (const result of results) {
    if (result.status === 'rejected') console.error('Falha ao entregar lead:', result.reason);
  }
  return results.some((result) => result.status === 'fulfilled') ? 'delivered' : 'failed';
}

async function sendEmail(lead: ParsedLead, config: DeliveryConfig): Promise<void> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: [config.recipientEmail],
      reply_to: lead.email,
      subject: leadEmailSubject(lead),
      html: leadEmailHtml(lead),
    }),
  });
  if (!response.ok) throw new Error(`Resend respondeu HTTP ${response.status}`);
}

async function sendWebhook(lead: ParsedLead, rawUrl: string, secret?: string): Promise<void> {
  const url = parseSafeWebhookUrl(rawUrl);
  if (!url) throw new Error('LEAD_WEBHOOK_URL inválida ou bloqueada por segurança');

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(secret && { 'X-Webhook-Secret': secret }),
    },
    body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
  });
  if (!response.ok) throw new Error(`Webhook respondeu HTTP ${response.status}`);
}
