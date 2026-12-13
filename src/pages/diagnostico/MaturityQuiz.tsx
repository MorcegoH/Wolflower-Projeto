import { useState } from 'react';
import { TextField } from '@/components/forms/fields';
import { ConsentField, FormError, FormSuccess } from '@/components/forms/parts';
import { useLeadForm } from '@/components/forms/useLeadForm';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { maturityFronts } from '@/content/maturityQuiz';

const SCALE = [1, 2, 3, 4, 5];
const MAX_SCORE = 5;

const QUESTIONS = maturityFronts.flatMap((front) =>
  front.questions.map((text) => ({ text, frontId: front.id, frontLabel: front.label }))
);

/** Notas de 1 a 5, indexadas pelo texto da pergunta. */
type Answers = Record<string, number>;

interface FrontScore {
  label: string;
  percent: number;
}

function calculateScores(answers: Answers): FrontScore[] {
  return maturityFronts.map(({ label, questions }) => {
    const total = questions.reduce((sum, question) => sum + (answers[question] ?? 0), 0);
    return { label, percent: Math.round((total / (questions.length * MAX_SCORE)) * 100) };
  });
}

/** Teste de Maturidade Flow (fase 2): pronto, mas ainda não publicado em nenhuma página. */
export function MaturityQuiz() {
  const [answers, setAnswers] = useState<Answers>({});
  const isComplete = QUESTIONS.every(({ text }) => text in answers);

  return (
    <section className="wf-card p-6 md:p-8">
      <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
        Teste de Maturidade Flow
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Avalie cada afirmação de 1 (nunca acontece) a 5 (roda com consistência).
      </p>

      <div className="mt-6 space-y-5">
        {QUESTIONS.map(({ text, frontLabel }, index) => (
          <fieldset
            key={text}
            className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-4"
          >
            <p className="text-xs font-bold text-[var(--text-gold)]">{frontLabel}</p>
            <p className="mt-1 text-sm font-medium text-[var(--text-heading)]">
              {index + 1}. {text}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SCALE.map((value) => {
                const isSelected = answers[text] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setAnswers((current) => ({ ...current, [text]: value }))}
                    className={`inline-flex h-[40px] w-[44px] items-center justify-center rounded-[8px] border text-sm font-bold tabular-nums transition-colors ${
                      isSelected
                        ? 'border-[var(--border-strong)] bg-[var(--btn-surface-bg)] text-[var(--btn-surface-text)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-heading)] hover:bg-[var(--bg-alt)]'
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {isComplete && <QuizResult scores={calculateScores(answers)} />}
    </section>
  );
}

const INITIAL_CONTACT = { name: '', email: '', consent: false };

function QuizResult({ scores }: { scores: FrontScore[] }) {
  const { values, setValue, error, handleSubmit, isSubmitting, isSuccess } = useLeadForm({
    formType: 'diagnostico',
    sourcePath: '/diagnostico#maturidade-fase2',
    initialValues: INITIAL_CONTACT,
    fixedValues: {
      // Exigidos pelo servidor para pedidos de diagnóstico, mas não perguntados no teste.
      company: 'Teste Fase 2',
      role: 'Respondente',
      whatsapp: 'Não informado',
      message: `Índices — ${scores.map(({ label, percent }) => `${label}: ${percent}%`).join(', ')}`,
    },
  });

  return (
    <div className="mt-8">
      <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
        Índice preliminar por frente
      </h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {scores.map(({ label, percent }) => (
          <div key={label} className="wf-card-hero p-4 text-[var(--text-on-hero)]">
            <span className="text-xs font-semibold text-[var(--text-gold-on-hero)]">{label}</span>
            <p className="mt-1 text-2xl font-bold tabular-nums">{percent}%</p>
          </div>
        ))}
      </div>

      {isSuccess ? (
        <FormSuccess title="Resultado enviado com sucesso.">
          Enviaremos o resultado completo para o e-mail informado.
        </FormSuccess>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <p className="text-sm text-[var(--text-secondary)]">
            Informe seu nome e e-mail para receber o resultado completo com recomendações.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              label="Nome"
              required
              autoComplete="name"
              value={values.name}
              onValueChange={(name) => setValue('name', name)}
            />
            <TextField
              label="E-mail corporativo"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              onValueChange={(email) => setValue('email', email)}
            />
          </div>
          <ConsentField
            checked={values.consent}
            onCheckedChange={(consent) => setValue('consent', consent)}
          />
          <FormError message={error} />
          <button type="submit" disabled={isSubmitting} className={buttonStyles()}>
            {isSubmitting ? 'Enviando...' : 'Enviar resultado completo'}
          </button>
        </form>
      )}
    </div>
  );
}
