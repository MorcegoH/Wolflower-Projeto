import { FieldRow, TextAreaField, TextField } from '@/components/forms/fields';
import { ConsentField, FormError, FormSuccess, HoneypotField } from '@/components/forms/parts';
import { useLeadForm } from '@/components/forms/useLeadForm';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { trackEvent } from '@/lib/analytics';

const INITIAL_VALUES = {
  name: '',
  company: '',
  email: '',
  whatsapp: '',
  message: '',
  consent: false,
  honeypot: '',
};

export function ContactForm() {
  const { values, setValue, error, handleSubmit, isSubmitting, isSuccess } = useLeadForm({
    formType: 'contato',
    sourcePath: '/contato',
    initialValues: INITIAL_VALUES,
    onSuccess: () => trackEvent('envio_contato', { origem: 'pagina_contato' }),
  });

  return (
    <div className="wf-card p-6 md:p-8">
      <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
        Envie sua mensagem
      </h2>

      {isSuccess ? (
        <FormSuccess title="Mensagem enviada">
          Obrigado pelo contato. Responderemos pelo e-mail ou WhatsApp informado.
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
              autoComplete="organization"
              value={values.company}
              onValueChange={(company) => setValue('company', company)}
            />
          </FieldRow>
          <FieldRow>
            <TextField
              label="E-mail"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              onValueChange={(email) => setValue('email', email)}
            />
            <TextField
              label="WhatsApp"
              type="tel"
              required
              autoComplete="tel"
              placeholder="(00) 00000-0000"
              value={values.whatsapp}
              onValueChange={(whatsapp) => setValue('whatsapp', whatsapp)}
            />
          </FieldRow>
          <TextAreaField
            label="Mensagem"
            required
            rows={4}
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
            className={buttonStyles({ size: 'lg', className: 'disabled:opacity-60' })}
          >
            <span>{isSubmitting ? 'Enviando...' : 'Enviar mensagem'}</span>
            <ArrowIcon />
          </button>
        </form>
      )}
    </div>
  );
}
