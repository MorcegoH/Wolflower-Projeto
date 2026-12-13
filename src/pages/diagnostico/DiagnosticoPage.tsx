import { CheckList } from '@/components/ui/CheckList';
import { useLeadForm } from '@/components/forms/useLeadForm';
import { diagnostico } from '@/content/diagnostico';
import { trackEvent } from '@/lib/analytics';
import { DiagnosticoConfirmation } from './DiagnosticoConfirmation';
import { DiagnosticoForm } from './DiagnosticoForm';

const INITIAL_VALUES = {
  name: '',
  company: '',
  role: '',
  email: '',
  whatsapp: '',
  companySize: diagnostico.companySizes[1],
  challenges: [] as string[],
  message: '',
  consent: false,
  honeypot: '',
};

function useDiagnosticoForm() {
  return useLeadForm({
    formType: 'diagnostico',
    sourcePath: '/diagnostico',
    initialValues: INITIAL_VALUES,
    onSuccess: ({ companySize, challenges }) =>
      trackEvent('envio_diagnostico', {
        porte: companySize,
        desafios: challenges.join(', ') || 'nao_informado',
      }),
  });
}

export type DiagnosticoFormState = ReturnType<typeof useDiagnosticoForm>;

export default function DiagnosticoPage() {
  const form = useDiagnosticoForm();

  return (
    <section className="bg-[var(--bg-alt)] py-12 md:py-20">
      <div className="wf-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold)] uppercase">
              DIAGNÓSTICO FLOW GRATUITO
            </span>
            <h1 className="mt-3 text-[var(--text-heading)]">{diagnostico.h1}</h1>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--text-secondary)]">
              {diagnostico.subtitle}
            </p>

            <div className="wf-card mt-8 p-6">
              <h2 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                {diagnostico.whatYouGetTitle}
              </h2>
              <CheckList items={diagnostico.whatYouGet} className="mt-4 space-y-3" />
            </div>

            <div className="wf-card mt-6 p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                {diagnostico.forWhomTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {diagnostico.forWhom}
              </p>
            </div>
          </div>

          <div className="wf-card p-6 md:p-8 lg:col-span-7">
            {form.isSuccess ? <DiagnosticoConfirmation /> : <DiagnosticoForm form={form} />}
          </div>
        </div>
      </div>
    </section>
  );
}
