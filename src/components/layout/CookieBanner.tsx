import { useState } from 'react';
import { X } from 'lucide-react';
import { PrivacyPolicyLink } from '@/components/ui/PrivacyPolicyLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import type { ConsentChoices } from '@/lib/analytics';

interface CookieBannerProps {
  currentChoices: ConsentChoices | null;
  onSave: (choices: ConsentChoices) => void;
}

const ACCEPT_ALL: ConsentChoices = { analytics: true, marketing: true };
const REJECT_ALL: ConsentChoices = { analytics: false, marketing: false };

export function CookieBanner({ currentChoices, onSave }: CookieBannerProps) {
  const [isCustomizing, setIsCustomizing] = useState(false);

  if (isCustomizing) {
    return (
      <CookieSettingsDialog
        initialChoices={currentChoices ?? REJECT_ALL}
        onSave={onSave}
        onClose={() => setIsCustomizing(false)}
      />
    );
  }

  return (
    <aside
      aria-label="Preferências de cookies e privacidade"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-sm md:inset-x-auto md:bottom-5 md:left-6 md:max-w-xl md:rounded-[8px] md:border md:pb-4"
    >
      <p className="text-sm leading-relaxed text-[var(--text-primary)]">
        Usamos cookies essenciais para o funcionamento do site e, somente com a sua autorização,
        cookies analíticos (GA4) para medir acessos e formulários. Leia a <PrivacyPolicyLink />.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => onSave(ACCEPT_ALL)}
          className={buttonStyles({ variant: 'surface', size: 'sm', className: 'flex-1' })}
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => onSave(REJECT_ALL)}
          className={buttonStyles({ variant: 'surface', size: 'sm', className: 'flex-1' })}
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => setIsCustomizing(true)}
          className={buttonStyles({ variant: 'outline', size: 'sm' })}
        >
          Personalizar
        </button>
      </div>
    </aside>
  );
}

interface CookieSettingsDialogProps {
  initialChoices: ConsentChoices;
  onSave: (choices: ConsentChoices) => void;
  onClose: () => void;
}

function CookieSettingsDialog({ initialChoices, onSave, onClose }: CookieSettingsDialogProps) {
  const [analytics, setAnalytics] = useState(initialChoices.analytics);
  const [marketing, setMarketing] = useState(initialChoices.marketing);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lgpd-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--scrim-backdrop)] p-4"
    >
      <div className="wf-card max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2
            id="lgpd-modal-title"
            className="font-display text-2xl font-semibold text-[var(--text-heading)]"
          >
            Personalizar cookies
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-heading)] hover:bg-[var(--bg-alt)]"
            aria-label="Fechar preferências de cookies"
          >
            <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-[var(--text-heading)]">
                Cookies essenciais
              </span>
              <span className="text-xs font-semibold text-[var(--text-link)]">Sempre ativos</span>
            </div>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Necessários para salvar sua escolha de privacidade e manter a navegação segura.
            </p>
          </div>

          <CookieOption
            title="Medição e desempenho (GA4)"
            description="Ajuda a entender quais páginas e formulários geram mais pedidos de diagnóstico."
            checked={analytics}
            onCheckedChange={setAnalytics}
          />
          <CookieOption
            title="Comunicação e mídia (Meta / LinkedIn)"
            description="Ativa tags de conversão apenas quando configuradas para campanhas corporativas."
            checked={marketing}
            onCheckedChange={setMarketing}
          />
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => onSave(REJECT_ALL)}
            className={buttonStyles({ variant: 'outline', size: 'sm' })}
          >
            Recusar opcionais
          </button>
          <button
            type="button"
            onClick={() => onSave({ analytics, marketing })}
            className={buttonStyles({ size: 'sm' })}
          >
            Salvar preferências
          </button>
        </div>
      </div>
    </div>
  );
}

interface CookieOptionProps {
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function CookieOption({ title, description, checked, onCheckedChange }: CookieOptionProps) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[8px] border border-[var(--border-subtle)] p-4">
      <span>
        <span className="block text-sm font-bold text-[var(--text-heading)]">{title}</span>
        <span className="mt-1 block text-sm text-[var(--text-secondary)]">{description}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onCheckedChange(event.target.checked)}
        className="mt-1 h-5 w-5 accent-[var(--azul-marinho)]"
      />
    </label>
  );
}
