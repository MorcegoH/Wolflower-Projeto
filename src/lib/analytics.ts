import { isPlaceholder, siteContent } from '../content/siteContent';

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
}

export type AnalyticsEventName =
  | 'clique_whatsapp'
  | 'envio_diagnostico'
  | 'envio_treinamento'
  | 'envio_contato'
  | 'clique_cta_hero';

const CONSENT_STORAGE_KEY = 'wf_lgpd_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    lintrk?: (...args: unknown[]) => void;
    _wfGaLoaded?: boolean;
    _wfMarketingLoaded?: boolean;
  }
}

export function getStoredConsent(): ConsentPreferences | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      decidedAt: parsed.decidedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsent(prefs: Omit<ConsentPreferences, 'necessary' | 'decidedAt'>): ConsentPreferences {
  const full: ConsentPreferences = {
    necessary: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    decidedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
  } catch {
    // Ignora falhas de armazenamento privado
  }

  applyConsentScripts(full);
  return full;
}

export function applyConsentScripts(prefs: ConsentPreferences | null) {
  if (!prefs) return;

  if (prefs.analytics) {
    loadGa4IfConfigured();
  }

  if (prefs.marketing) {
    initMarketingTagsIfConfigured();
  }
}

function loadGa4IfConfigured() {
  const gaId = siteContent.tracking.ga4Id;
  if (isPlaceholder(gaId) || window._wfGaLoaded) {
    return;
  }

  window._wfGaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', gaId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);
}

/**
 * Pontos prontos para ativação futura de Meta Pixel e LinkedIn Insight Tag
 * mediante consentimento explícito na categoria Marketing.
 */
function initMarketingTagsIfConfigured() {
  if (window._wfMarketingLoaded) return;
  const { metaPixelId, linkedinPartnerId } = siteContent.tracking;

  if (!isPlaceholder(metaPixelId)) {
    // Ponto pronto para inicialização do Meta Pixel quando o ID for preenchido
    window._wfMarketingLoaded = true;
  }

  if (!isPlaceholder(linkedinPartnerId)) {
    // Ponto pronto para inicialização do LinkedIn Insight Tag quando o ID for preenchido
    window._wfMarketingLoaded = true;
  }
}

export function trackEvent(event: AnalyticsEventName, params?: Record<string, string>) {
  const consent = getStoredConsent();
  if (!consent?.analytics) {
    return;
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params ?? {});
  }
}
