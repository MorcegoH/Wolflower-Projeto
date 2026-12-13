import {
  FieldRow,
  SelectField,
  TextAreaField,
  TextField,
  toOptions,
} from '@/components/forms/fields';
import { ConsentField, FormError, FormSuccess, HoneypotField } from '@/components/forms/parts';
import { useLeadForm } from '@/components/forms/useLeadForm';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { academy } from '@/content/academy';
import { courses } from '@/content/courses';
import { trackEvent } from '@/lib/analytics';

const TOPIC_OPTIONS = toOptions([
  ...courses.map((course) => course.title),
  academy.inCompany.customProgramOption,
]);

const MODALITY_OPTIONS = [
  { value: 'In Company', label: 'In Company' },
  { value: 'Online', label: 'Online ao vivo' },
  { value: 'Presencial', label: 'Presencial' },
];

const INITIAL_VALUES = {
  name: '',
  company: '',
  role: '',
  email: '',
  whatsapp: '',
  topic: courses[0].title,
  participants: '',
  modality: 'In Company',
  message: '',
  consent: false,
  honeypot: '',
};

/** O estado fica na página para que o catálogo possa preencher o tema escolhido. */
export function useInCompanyForm() {
  return useLeadForm({
    formType: 'treinamento',
    sourcePath: '/treinamentos',
    initialValues: INITIAL_VALUES,
    onSuccess: ({ topic }) =>
      trackEvent('envio_treinamento', { tipo: 'in_company', tema: topic }),
  });
}

export function InCompanyForm({ form }: { form: ReturnType<typeof useInCompanyForm> }) {
  const { values, setValue, error, handleSubmit, isSubmitting, isSuccess, reopen } = form;

  return (
    <div className="wf-card p-6 md:p-8">
      <h3 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
        Solicitar proposta de treinamento
      </h3>

      {isSuccess ? (
        <FormSuccess title="Solicitação recebida com sucesso">
          <p>
            Recebemos os dados para o treinamento <strong>{values.topic}</strong>. Nossa equipe
            retornará com a ementa sugerida e proposta comercial.
          </p>
          <button
            type="button"
            onClick={reopen}
            className={buttonStyles({ variant: 'outline', size: 'sm', className: 'mt-4' })}
          >
            Enviar outra solicitação
          </button>
        </FormSuccess>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
            <TextField
              label="Número de participantes"
              placeholder="Ex: 12 pessoas"
              value={values.participants}
              onValueChange={(participants) => setValue('participants', participants)}
            />
          </FieldRow>
          <FieldRow>
            <SelectField
              label="Tema de interesse"
              options={TOPIC_OPTIONS}
              value={values.topic}
              onValueChange={(topic) => setValue('topic', topic)}
            />
            <SelectField
              label="Modalidade"
              options={MODALITY_OPTIONS}
              value={values.modality}
              onValueChange={(modality) => setValue('modality', modality)}
            />
          </FieldRow>
          <TextAreaField
            label="Mensagem ou contexto da equipe"
            rows={3}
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
            className={buttonStyles({
              size: 'lg',
              className: 'w-full disabled:opacity-60 sm:w-auto',
            })}
          >
            <span>{isSubmitting ? 'Enviando solicitação...' : 'Pedir proposta de treinamento'}</span>
            <ArrowIcon />
          </button>
        </form>
      )}
    </div>
  );
}
