import type { ReactNode } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PrivacyPolicyLink } from '@/components/ui/PrivacyPolicyLink';

interface HoneypotFieldProps {
  value: string;
  onValueChange: (value: string) => void;
}

/** Campo invisível para visitantes. Se vier preenchido, o envio é de um robô e será descartado. */
export function HoneypotField({ value, onValueChange }: HoneypotFieldProps) {
  return (
    <input
      type="text"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      className="sr-only"
    />
  );
}

interface ConsentFieldProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function ConsentField({ checked, onCheckedChange }: ConsentFieldProps) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text-primary)]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onCheckedChange(event.target.checked)}
        className="mt-1 h-4 w-4 accent-[var(--dourado)]"
      />
      <span>
        Concordo em ser contatado pela Wolflower e li a <PrivacyPolicyLink />.
      </span>
    </label>
  );
}

export function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-sm font-semibold text-[var(--text-gold)]">
      {message}
    </p>
  );
}

interface FormSuccessProps {
  title: string;
  children: ReactNode;
}

/** Confirmação exibida no lugar do formulário após o envio. */
export function FormSuccess({ title, children }: FormSuccessProps) {
  return (
    <div
      role="status"
      className="mt-6 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-6"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2
          className="mt-0.5 h-6 w-6 shrink-0 text-[var(--text-link)]"
          aria-hidden="true"
        />
        <div>
          <p className="font-display text-xl font-semibold text-[var(--text-heading)]">{title}</p>
          <div className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{children}</div>
        </div>
      </div>
    </div>
  );
}
