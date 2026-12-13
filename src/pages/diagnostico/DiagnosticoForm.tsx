import {
  FieldRow,
  SelectField,
  TextAreaField,
  TextField,
  toOptions,
} from '@/components/forms/fields';
import { ConsentField, FormError, HoneypotField } from '@/components/forms/parts';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { diagnostico } from '@/content/diagnostico';
import type { DiagnosticoFormState } from './DiagnosticoPage';

export function DiagnosticoForm({ form }: { form: DiagnosticoFormState }) {
  const { values, setValue, error, handleSubmit, isSubmitting } = form;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
        Agendar conversa de 45 minutos
      </h2>

      <HoneypotField
        value={values.honeypot}
        onValueChange={(honeypot) => setValue('honeypot', honeypot)}
      />

      <FieldRow>
        <TextField
          label="Nome"
          required
          autoComplete="name"
          value={values.name}
          onValueChange={(name) => setValue('name', name)}
        />
        <TextField
          label="Empresa"
          required
          autoComplete="organization"
          value={values.company}
          onValueChange={(company) => setValue('company', company)}
        />
      </FieldRow>

      <FieldRow>
        <TextField
          label="Cargo"
          required
          autoComplete="organization-title"
          value={values.role}
          onValueChange={(role) => setValue('role', role)}
        />
        <TextField
          label="E-mail corporativo"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onValueChange={(email) => setValue('email', email)}
        />
      </FieldRow>

      <FieldRow>
        <TextField
          label="WhatsApp"
          type="tel"
          required
          autoComplete="tel"
          placeholder="(00) 00000-0000"
          value={values.whatsapp}
          onValueChange={(whatsapp) => setValue('whatsapp', whatsapp)}
        />
        <SelectField
          label="Porte da empresa"
          options={toOptions(diagnostico.companySizes)}
          value={values.companySize}
          onValueChange={(companySize) => setValue('companySize', companySize)}
        />
      </FieldRow>

      <ChallengesField
        selected={values.challenges}
        onChange={(challenges) => setValue('challenges', challenges)}
      />

      <TextAreaField
        label="Mensagem (opcional)"
        rows={3}
        placeholder="Conte rapidamente o momento atual da operação."
        value={values.message}
        onValueChange={(message) => setValue('message', message)}
      />

      <ConsentField
        checked={values.consent}
        onCheckedChange={(consent) => setValue('consent', consent)}
      />
      <FormError message={error} />

      <button
        type="submit"
        disabled={isSubmitting}
        className={buttonStyles({ size: 'cta', className: 'w-full disabled:opacity-60' })}
      >
        <span>{isSubmitting ? 'Enviando pedido...' : 'Solicitar Diagnóstico Flow gratuito'}</span>
        <ArrowIcon />
      </button>
    </form>
  );
}

interface ChallengesFieldProps {
  selected: string[];
  onChange: (selected: string[]) => void;
}

function ChallengesField({ selected, onChange }: ChallengesFieldProps) {
  const toggle = (challenge: string) =>
    onChange(
      selected.includes(challenge)
        ? selected.filter((item) => item !== challenge)
        : [...selected, challenge]
    );

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-[var(--text-heading)]">
        Principal desafio (múltipla escolha)
      </legend>
      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
        {diagnostico.challenges.map((challenge) => {
          const isChecked = selected.includes(challenge);
          return (
            <label
              key={challenge}
              className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[8px] border px-3.5 py-2 text-sm transition-colors ${
                isChecked
                  ? 'border-[var(--text-link)] bg-[var(--bg-card-alt)] font-semibold text-[var(--text-heading)]'
                  : 'border-[var(--border-input)] bg-[var(--input-bg)] text-[var(--text-primary)]'
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggle(challenge)}
                className="h-4 w-4 accent-[var(--dourado)]"
              />
              <span>{challenge}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
