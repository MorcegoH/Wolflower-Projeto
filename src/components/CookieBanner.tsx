import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ConsentPreferences, saveConsent } from '../lib/analytics';
import { appHref, useRouter } from '../lib/router';

interface CookieBannerProps {
  visible: boolean;
  currentConsent: ConsentPreferences | null;
  onClose: (updated: ConsentPreferences) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  visible,
  currentConsent,
  onClose,
}) => {
  const { navigate } = useRouter();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(currentConsent?.analytics ?? false);
  const [marketingEnabled, setMarketingEnabled] = useState(currentConsent?.marketing ?? false);

  useEffect(() => {
    setAnalyticsEnabled(currentConsent?.analytics ?? false);
    setMarketingEnabled(currentConsent?.marketing ?? false);
  }, [currentConsent, visible]);

  if (!visible) return null;

  const handleAcceptAll = () => {
    const saved = saveConsent({ analytics: true, marketing: true });
    setCustomizeOpen(false);
    onClose(saved);
  };

  const handleRejectAll = () => {
    const saved = saveConsent({ analytics: false, marketing: false });
    setCustomizeOpen(false);
    onClose(saved);
  };

  const handleSaveCustom = () => {
    const saved = saveConsent({ analytics: analyticsEnabled, marketing: marketingEnabled });
    setCustomizeOpen(false);
    onClose(saved);
  };

  return (
    <>
      {!customizeOpen ? (
        <aside
          aria-label="Preferências de cookies e privacidade"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-sm md:inset-x-auto md:bottom-5 md:left-6 md:max-w-xl md:rounded-[8px] md:border md:pb-4"
        >
          <div className="flex flex-col gap-3">
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              Usamos cookies essenciais para o funcionamento do site e, somente com a sua
              autorização, cookies analíticos (GA4) para medir acessos e formulários. Leia a{' '}
              <a
                href={appHref('/privacidade')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/privacidade');
                }}
                className="font-semibold text-[var(--text-link)] underline underline-offset-4"
              >
                Política de Privacidade
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--btn-surface-bg)] px-4 py-2 text-sm font-bold text-[var(--btn-surface-text)] transition-colors hover:bg-[var(--btn-surface-hover)] whitespace-nowrap"
              >
                Aceitar
              </button>
              <button
                type="button"
                onClick={handleRejectAll}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--btn-surface-bg)] px-4 py-2 text-sm font-bold text-[var(--btn-surface-text)] transition-colors hover:bg-[var(--btn-surface-hover)] whitespace-nowrap"
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={() => setCustomizeOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2 text-sm font-semibold text-[var(--text-link)] transition-colors hover:bg-[var(--bg-alt)] whitespace-nowrap"
              >
                Personalizar
              </button>
            </div>
          </div>
        </aside>
      ) : (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lgpd-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--scrim-backdrop)] p-4"
        >
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="lgpd-modal-title"
                className="font-display text-2xl font-semibold text-[var(--text-heading)]"
              >
                Personalizar cookies
              </h2>
              <button
                type="button"
                onClick={() => setCustomizeOpen(false)}
                className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-heading)] hover:bg-[var(--bg-alt)]"
                aria-label="Fechar preferências de cookies"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[var(--text-heading)]">
                    Cookies essenciais
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-link)]">
                    Sempre ativos
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Necessários para salvar sua escolha de privacidade e manter a navegação segura.
                </p>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[8px] border border-[var(--border-subtle)] p-4">
                <div>
                  <span className="block text-sm font-bold text-[var(--text-heading)]">
                    Medição e desempenho (GA4)
                  </span>
                  <span className="mt-1 block text-sm text-[var(--text-secondary)]">
                    Ajuda a entender quais páginas e formulários geram mais pedidos de diagnóstico.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 accent-[var(--azul-marinho)]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[8px] border border-[var(--border-subtle)] p-4">
                <div>
                  <span className="block text-sm font-bold text-[var(--text-heading)]">
                    Comunicação e mídia (Meta / LinkedIn)
                  </span>
                  <span className="mt-1 block text-sm text-[var(--text-secondary)]">
                    Ativa tags de conversão apenas quando configuradas para campanhas corporativas.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 accent-[var(--azul-marinho)]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={handleRejectAll}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2 text-sm font-bold text-[var(--text-heading)] hover:bg-[var(--bg-alt)]"
              >
                Recusar opcionais
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-bold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]"
              >
                Salvar preferências
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
