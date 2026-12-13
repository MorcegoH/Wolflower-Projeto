import type { DeliveryConfig } from './leads/deliverLead.ts';

/** `npm start` passa --production porque a sintaxe NODE_ENV=... não funciona no Windows. */
export const isProduction =
  process.env.NODE_ENV === 'production' || process.argv.includes('--production');

function readEnv(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

export function readDeliveryConfig(): DeliveryConfig {
  return {
    resendApiKey: readEnv('RESEND_API_KEY'),
    recipientEmail: readEnv('LEAD_RECIPIENT_EMAIL'),
    fromEmail: readEnv('RESEND_FROM_EMAIL') ?? 'Wolflower Site <onboarding@resend.dev>',
    webhookUrl: readEnv('LEAD_WEBHOOK_URL'),
    webhookSecret: readEnv('LEAD_WEBHOOK_SECRET'),
  };
}
