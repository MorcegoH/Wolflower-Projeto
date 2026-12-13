import type { ComponentProps } from 'react';
import { trackEvent } from '@/lib/analytics';
import { WHATSAPP_HREF } from '@/lib/whatsapp';

interface WhatsAppLinkProps
  extends Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel' | 'onClick'> {
  /** Identifica nos relatórios de onde partiu o clique. */
  origin: string;
}

export function WhatsAppLink({ origin, ...anchorProps }: WhatsAppLinkProps) {
  return (
    <a
      {...anchorProps}
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('clique_whatsapp', { origem: origin })}
    />
  );
}
