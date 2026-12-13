import { SelectField, TextField, toOptions } from '@/components/forms/fields';
import { FormError, FormSuccess, HoneypotField } from '@/components/forms/parts';
import { useLeadForm } from '@/components/forms/useLeadForm';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { academy } from '@/content/academy';
import { courses } from '@/content/courses';
import { trackEvent } from '@/lib/analytics';

const COURSE_TITLES = courses.map((course) => course.title);

const INITIAL_VALUES = {
  name: '',
  email: '',
  topic: COURSE_TITLES[0],
  // Este formulário não exibe a caixa de consentimento: o próprio cadastro é o pedido de aviso.
  consent: true,
  honeypot: '',
};

export function WaitlistForm() {
  const { values, setValue, error, handleSubmit, isSubmitting, isSuccess } = useLeadForm({
    formType: 'turmas',
    sourcePath: '/treinamentos#proximas-turmas',
    initialValues: INITIAL_VALUES,
    onSuccess: ({ topic }) =>
      trackEvent('envio_treinamento', { tipo: 'proximas_turmas', tema: topic }),
  });

  return (
    <div id="proximas-turmas" className="wf-card mt-10 p-6">
      <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
        {academy.waitlist.title}
      </h3>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{academy.waitlist.subtitle}</p>

      {isSuccess ? (
        <FormSuccess title="Cadastro confirmado!">
          Avisaremos por e-mail assim que abrirmos a próxima turma de{' '}
          <strong>{values.topic}</strong>.
        </FormSuccess>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <HoneypotField
            value={values.honeypot}
            onValueChange={(honeypot) => setValue('honeypot', honeypot)}
          />
          <TextField
            label="Nome"
            required
            autoComplete="name"
            value={values.name}
            onValueChange={(name) => setValue('name', name)}
          />
          <TextField
            label="E-mail"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onValueChange={(email) => setValue('email', email)}
          />
          <SelectField
            label="Tema de interesse"
            options={toOptions(COURSE_TITLES)}
            value={values.topic}
            onValueChange={(topic) => setValue('topic', topic)}
          />
          <FormError message={error} />
          <button
            type="submit"
            disabled={isSubmitting}
            className={buttonStyles({
              variant: 'outlineLink',
              className: 'w-full bg-[var(--bg-page)] disabled:opacity-60',
            })}
          >
            {isSubmitting ? 'Registrando...' : 'Avise-me das próximas turmas'}
          </button>
        </form>
      )}
    </div>
  );
}
