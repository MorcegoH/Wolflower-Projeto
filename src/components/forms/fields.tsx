import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';

const CONTROL_STYLES =
  'mt-1 w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] text-base text-[var(--text-primary)] md:text-sm';

interface FieldProps {
  /** Campos obrigatórios recebem "*" no rótulo automaticamente. */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
}

type ControlProps<Tag extends 'input' | 'select' | 'textarea'> = FieldProps &
  Omit<ComponentProps<Tag>, keyof FieldProps | 'id' | 'onChange' | 'className' | 'children'>;

interface FieldLabelProps {
  htmlFor: string;
  required?: boolean;
  children: string;
}

function FieldLabel({ htmlFor, required, children }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-[var(--text-heading)]">
      {required ? `${children}*` : children}
    </label>
  );
}

export function TextField({ label, onValueChange, type = 'text', ...props }: ControlProps<'input'>) {
  const id = useId();
  return (
    <div>
      <FieldLabel htmlFor={id} required={props.required}>
        {label}
      </FieldLabel>
      <input
        {...props}
        id={id}
        type={type}
        onChange={(event) => onValueChange(event.target.value)}
        className={`${CONTROL_STYLES} min-h-[44px] px-3.5`}
      />
    </div>
  );
}

export function TextAreaField({ label, onValueChange, ...props }: ControlProps<'textarea'>) {
  const id = useId();
  return (
    <div>
      <FieldLabel htmlFor={id} required={props.required}>
        {label}
      </FieldLabel>
      <textarea
        {...props}
        id={id}
        onChange={(event) => onValueChange(event.target.value)}
        className={`${CONTROL_STYLES} p-3.5`}
      />
    </div>
  );
}

interface SelectFieldProps extends ControlProps<'select'> {
  options: Array<{ value: string; label: string }>;
}

export function SelectField({ label, onValueChange, options, ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <div>
      <FieldLabel htmlFor={id} required={props.required}>
        {label}
      </FieldLabel>
      <select
        {...props}
        id={id}
        onChange={(event) => onValueChange(event.target.value)}
        className={`${CONTROL_STYLES} min-h-[44px] px-3`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Opções em que o texto exibido é o próprio valor enviado. */
export function toOptions(values: string[]) {
  return values.map((value) => ({ value, label: value }));
}

/** Dois campos lado a lado a partir de telas médias. */
export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}
