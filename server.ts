import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import net from 'net';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type LeadFormType = 'diagnostico' | 'treinamento' | 'turmas' | 'contato';

interface LeadPayload {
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

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 12;
const requestHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestHits.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isPrivateOrBlockedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower === '169.254.169.254' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }

  if (net.isIPv4(lower)) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
  }

  if (net.isIPv6(lower)) {
    if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
      return true;
    }
  }

  return false;
}

function parseSafeWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    if (isPrivateOrBlockedHost(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function formatLeadEmailHtml(data: LeadPayload): string {
  const rows: Array<[string, string]> = [
    ['Formulário', data.formType],
    ['Nome', data.name],
    ['E-mail', data.email],
    ['Empresa', data.company || '-'],
    ['Cargo', data.role || '-'],
    ['WhatsApp', data.whatsapp || '-'],
    ['Porte', data.companySize || '-'],
    ['Desafios', data.challenges?.join(', ') || '-'],
    ['Tema de interesse', data.topic || '-'],
    ['Participantes', data.participants || '-'],
    ['Modalidade', data.modality || '-'],
    ['Mensagem', data.message || '-'],
    ['Origem', data.sourcePath || '/'],
    ['Consentimento LGPD', data.consent ? 'Confirmado' : 'Não informado'],
  ];

  const escapeHtml = (input: string) =>
    input
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const bodyRows = rows
    .filter(([, val]) => val !== '-')
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#0F2D52;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#1F2933;">${escapeHtml(val)}</td></tr>`
    )
    .join('');

  return `<div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
    <div style="background:#0F2D52;color:#FFFFFF;padding:18px 24px;">
      <strong style="font-size:18px;">Wolflower Business Consulting</strong>
      <div style="font-size:13px;color:#E6C77A;margin-top:4px;">Novo contato via site (${escapeHtml(data.formType)})</div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">${bodyRows}</table>
  </div>`;
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/leads', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Muitas tentativas em sequência. Aguarde um minuto e tente novamente.',
      });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;

    // Proteção anti-spam via honeypot
    if (cleanString(body.honeypot, 100) !== '') {
      res.status(200).json({ ok: true, mode: 'accepted' });
      return;
    }

    const rawType = cleanString(body.formType, 30);
    const allowedTypes: LeadFormType[] = ['diagnostico', 'treinamento', 'turmas', 'contato'];
    if (!allowedTypes.includes(rawType as LeadFormType)) {
      res.status(400).json({ ok: false, error: 'Tipo de formulário inválido.' });
      return;
    }

    const payload: LeadPayload = {
      formType: rawType as LeadFormType,
      name: cleanString(body.name, 140),
      email: cleanString(body.email, 160),
      company: cleanString(body.company, 160),
      role: cleanString(body.role, 120),
      whatsapp: cleanString(body.whatsapp, 40),
      companySize: cleanString(body.companySize, 60),
      challenges: Array.isArray(body.challenges)
        ? body.challenges.map((c) => cleanString(c, 80)).filter(Boolean).slice(0, 10)
        : [],
      topic: cleanString(body.topic, 160),
      participants: cleanString(body.participants, 40),
      modality: cleanString(body.modality, 60),
      message: cleanString(body.message, 2000),
      consent: Boolean(body.consent),
      sourcePath: cleanString(body.sourcePath, 120),
    };

    if (!payload.name || payload.name.length < 2) {
      res.status(400).json({ ok: false, error: 'Informe seu nome completo.' });
      return;
    }
    if (!isValidEmail(payload.email)) {
      res.status(400).json({ ok: false, error: 'Informe um e-mail válido.' });
      return;
    }

    if (payload.formType !== 'turmas' && !payload.consent) {
      res.status(400).json({
        ok: false,
        error: 'É necessário concordar com a Política de Privacidade para enviar.',
      });
      return;
    }

    if (payload.formType === 'diagnostico') {
      if (!payload.company || !payload.role || !payload.whatsapp) {
        res.status(400).json({
          ok: false,
          error: 'Preencha empresa, cargo e WhatsApp para agendar o Diagnóstico Flow.',
        });
        return;
      }
    }

    if (payload.formType === 'treinamento' && (!payload.company || !payload.whatsapp)) {
      res.status(400).json({
        ok: false,
        error: 'Preencha empresa e WhatsApp para solicitar proposta de treinamento.',
      });
      return;
    }

    if (payload.formType === 'contato' && (!payload.whatsapp || !payload.message)) {
      res.status(400).json({
        ok: false,
        error: 'Informe seu WhatsApp e sua mensagem para continuar.',
      });
      return;
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const recipientEmail = process.env.LEAD_RECIPIENT_EMAIL?.trim();
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Wolflower Site <onboarding@resend.dev>';
    const rawWebhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
    const webhookSecret = process.env.LEAD_WEBHOOK_SECRET?.trim();

    let dispatched = false;
    const errors: string[] = [];

    if (resendKey && recipientEmail) {
      try {
        const subjectMap: Record<LeadFormType, string> = {
          diagnostico: `Novo pedido de Diagnóstico Flow — ${payload.company || payload.name}`,
          treinamento: `Solicitação de Treinamento In Company — ${payload.company || payload.name}`,
          turmas: `Interesse em próximas turmas — ${payload.name}`,
          contato: `Novo contato pelo site — ${payload.name}`,
        };

        const resendResp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [recipientEmail],
            reply_to: payload.email,
            subject: subjectMap[payload.formType],
            html: formatLeadEmailHtml(payload),
          }),
        });

        if (!resendResp.ok) {
          errors.push(`Resend HTTP ${resendResp.status}`);
        } else {
          dispatched = true;
        }
      } catch {
        errors.push('Falha na comunicação com Resend');
      }
    }

    if (rawWebhookUrl) {
      const safeUrl = parseSafeWebhookUrl(rawWebhookUrl);
      if (!safeUrl) {
        errors.push('LEAD_WEBHOOK_URL inválida ou bloqueada por política de segurança.');
      } else {
        try {
          const headers: Record<string, string> = {
            'Content-Type': 'application/json',
          };
          if (webhookSecret) {
            headers['X-Webhook-Secret'] = webhookSecret;
          }

          const webhookResp = await fetch(safeUrl.toString(), {
            method: 'POST',
            headers,
            body: JSON.stringify({
              ...payload,
              receivedAt: new Date().toISOString(),
            }),
          });

          if (!webhookResp.ok) {
            errors.push(`Webhook HTTP ${webhookResp.status}`);
          } else {
            dispatched = true;
          }
        } catch {
          errors.push('Falha na comunicação com Webhook');
        }
      }
    }

    if (errors.length > 0 && !dispatched) {
      res.status(502).json({
        ok: false,
        error:
          'Não foi possível concluir o envio automático agora. Fale conosco diretamente pelo WhatsApp.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      mode: dispatched ? 'dispatched' : 'ready_for_credentials',
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build não encontrado.');
      }
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Wolflower server running on http://0.0.0.0:${port}`);
  });
}

startServer();
