import { tracking } from '@/content/tracking';
import { isPlaceholder } from './placeholder';
import { readStorage, writeStorage } from './storage';

export interface ConsentChoices {
  analytics: boolean;
  marketing: boolean;
}

export interface ConsentPreferences extends ConsentChoices {
  necessary: true;
  decidedAt: string;
}

type AnalyticsEventName =
  | 'clique_whatsapp'
  | 'envio_diagnostico'
  | 'envio_treinamento'
  | 'envio_contato'
  | 'clique_cta_hero';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [gaDisableFlag: `ga-disable-${string}`]: boolean;
  }
}

const CONSENT_STORAGE_KEY = 'wf_lgpd_consent_v1';

export function getStoredConsent(): ConsentPreferences | null {
  const raw = readStorage(CONSENT_STORAGE_KEY);
  if (!raw) return null;

  try {
    const stored = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof stored.analytics !== 'boolean' || typeof stored.marketing !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: stored.analytics,
      marketing: stored.marketing,
      decidedAt: stored.decidedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsent(choices: ConsentChoices): ConsentPreferences {
  const consent: ConsentPreferences = {
    necessary: true,
    ...choices,
    decidedAt: new Date().toISOString(),
  };
  writeStorage(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  return consent;
}

/** Liga ou desliga a medição conforme a escolha atual do visitante. */
export function applyConsent(consent: ConsentPreferences | null): void {
  const gaId = tracking.ga4Id;
  if (isPlaceholder(gaId)) return;

  const analyticsAllowed = consent?.analytics ?? false;
  // Chave oficial do GA4: interrompe a coleta mesmo com o script já carregado.
  window[`ga-disable-${gaId}`] = !analyticsAllowed;

  if (analyticsAllowed && !window.gtag) loadGa4(gaId);
}

function loadGa4(gaId: string): void {
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // O gtag.js só reconhece comandos enviados como `arguments`; um array comum é ignorado.
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', gaId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);
}

export function trackEvent(event: AnalyticsEventName, params: Record<string, string> = {}): void {
  if (getStoredConsent()?.analytics) window.gtag?.('event', event, params);
}
