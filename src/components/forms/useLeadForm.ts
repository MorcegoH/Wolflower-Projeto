import { useState } from 'react';
import type { FormEvent } from 'react';
import { submitLead } from '@/lib/leads';
import type { LeadFormType, LeadSubmission } from '../../../shared/leads';

type LeadFormValues = Omit<LeadSubmission, 'formType' | 'sourcePath'>;

interface LeadFormOptions<Values extends LeadFormValues> {
  formType: LeadFormType;
  sourcePath: string;
  initialValues: Values;
  /** Dados enviados junto, mas não editáveis pelo visitante. */
  fixedValues?: Partial<LeadFormValues>;
  onSuccess?: (values: Values) => void;
}

const CONSENT_ERROR = 'É necessário concordar com a Política de Privacidade para enviar.';

/** Estado, validação de consentimento e envio comuns a todos os formulários do site. */
export function useLeadForm<Values extends LeadFormValues>({
  formType,
  sourcePath,
  initialValues,
  fixedValues,
  onSuccess,
}: LeadFormOptions<Values>) {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [error, setError] = useState('');

  const setValue = <Key extends keyof Values>(key: Key, value: Values[Key]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!values.consent) {
      setError(CONSENT_ERROR);
      return;
    }

    setError('');
    setStatus('submitting');
    const result = await submitLead({ ...values, ...fixedValues, formType, sourcePath });

    if (!result.ok) {
      setStatus('idle');
      setError(result.error);
      return;
    }
    onSuccess?.(values);
    setStatus('success');
  };

  return {
    values,
    setValue,
    error,
    handleSubmit,
    isSubmitting: status === 'submitting',
    isSuccess: status === 'success',
    /** Volta ao formulário, mantendo o que já foi digitado. */
    reopen: () => setStatus('idle'),
  };
}
