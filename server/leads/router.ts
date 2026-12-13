import { Router } from 'express';
import type { Response } from 'express';
import type { LeadResult } from '../../shared/leads.ts';
import { isProduction, readDeliveryConfig } from '../config.ts';
import { createRateLimiter } from '../security/rateLimiter.ts';
import { deliverLead } from './deliverLead.ts';
import { parseLead } from './parseLead.ts';

const isRateLimited = createRateLimiter({ windowMs: 60_000, maxRequests: 12 });
const deliveryConfig = readDeliveryConfig();

const DELIVERY_ERROR =
  'Não foi possível concluir o envio automático agora. Fale conosco diretamente pelo WhatsApp.';

export const leadsRouter = Router();

leadsRouter.post('/', async (req, res: Response<LeadResult>) => {
  if (isRateLimited(req.ip ?? 'unknown')) {
    res.status(429).json({
      ok: false,
      error: 'Muitas tentativas em sequência. Aguarde um minuto e tente novamente.',
    });
    return;
  }

  const body: Record<string, unknown> = req.body ?? {};
  // Campo invisível preenchido: é um robô. Simula sucesso e descarta.
  if (body.honeypot) {
    res.json({ ok: true });
    return;
  }

  const parsed = parseLead(body);
  if (!parsed.ok) {
    res.status(400).json(parsed);
    return;
  }

  const result = await deliverLead(parsed.lead, deliveryConfig);
  if (result === 'unconfigured') {
    console.warn('Lead não entregue: configure Resend ou LEAD_WEBHOOK_URL no .env.');
  }

  // Em desenvolvimento, aceita sem destino configurado para permitir testar os formulários.
  const isAccepted = result === 'delivered' || (result === 'unconfigured' && !isProduction);
  if (isAccepted) res.json({ ok: true });
  else res.status(502).json({ ok: false, error: DELIVERY_ERROR });
});
