import React, { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { submitLead } from '../lib/leadsApi';

type FrontKey = 'wolf' | 'flow' | 'flower';

interface MaturityQuestion {
  id: string;
  front: FrontKey;
  frontLabel: string;
  text: string;
}

/**
 * FASE 2 — TESTE DE MATURIDADE FLOW
 * Estrutura pronta (12 perguntas, 4 por frente, escala de 1 a 5), mantida sem publicação ativa nesta versão conforme briefing.
 */
export const MATURITY_QUESTIONS: MaturityQuestion[] = [
  {
    id: 'w1',
    front: 'wolf',
    frontLabel: 'WOLF · Operações',
    text: 'As decisões de compras consideram custo total, prazo e risco além do menor preço?',
  },
  {
    id: 'w2',
    front: 'wolf',
    frontLabel: 'WOLF · Operações',
    text: 'A base de fornecedores possui alternativas homologadas e contratos revisados?',
  },
  {
    id: 'w3',
    front: 'wolf',
    frontLabel: 'WOLF · Operações',
    text: 'Operações de importação, exportação e logística têm custos e prazos previsíveis?',
  },
  {
    id: 'w4',
    front: 'wolf',
    frontLabel: 'WOLF · Operações',
    text: 'O nível de estoque evita rupturas sem imobilizar capital em excesso?',
  },
  {
    id: 'f1',
    front: 'flow',
    frontLabel: 'FLOW · Processos e Projetos',
    text: 'Os processos centrais funcionam normalmente sem depender de uma única pessoa-chave?',
  },
  {
    id: 'f2',
    front: 'flow',
    frontLabel: 'FLOW · Processos e Projetos',
    text: 'Projetos estratégicos possuem dono definido, cronograma realista e rito de acompanhamento?',
  },
  {
    id: 'f3',
    front: 'flow',
    frontLabel: 'FLOW · Processos e Projetos',
    text: 'A liderança acompanha indicadores semanais confiáveis de prazo, custo e produtividade?',
  },
  {
    id: 'f4',
    front: 'flow',
    frontLabel: 'FLOW · Processos e Projetos',
    text: 'Mudanças de processo são comunicadas e treinadas antes de virar cobrança na rotina?',
  },
  {
    id: 'c1',
    front: 'flower',
    frontLabel: 'FLOWER · Clientes',
    text: 'Existe um processo estruturado de onboarding logo após a assinatura do contrato?',
  },
  {
    id: 'c2',
    front: 'flower',
    frontLabel: 'FLOWER · Clientes',
    text: 'A empresa identifica sinais precoces de insatisfação antes de o cliente cancelar?',
  },
  {
    id: 'c3',
    front: 'flower',
    frontLabel: 'FLOWER · Clientes',
    text: 'NPS e feedbacks dos clientes geram planos de ação com responsáveis e prazo?',
  },
  {
    id: 'c4',
    front: 'flower',
    frontLabel: 'FLOWER · Clientes',
    text: 'O relacionamento pós-venda gera recompras recorrentes e indicações ativas?',
  },
];

export const MaturityQuizPhase2: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const allAnswered = MATURITY_QUESTIONS.every((q) => typeof answers[q.id] === 'number');

  const scores = useMemo(() => {
    const calc = (front: FrontKey) => {
      const qs = MATURITY_QUESTIONS.filter((q) => q.front === front);
      const sum = qs.reduce((acc, q) => acc + (answers[q.id] || 0), 0);
      return Math.round((sum / (qs.length * 5)) * 100);
    };
    return {
      wolf: calc('wolf'),
      flow: calc('flow'),
      flower: calc('flower'),
    };
  }, [answers]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!allAnswered) {
      setError('Responda todas as 12 perguntas para calcular seu índice.');
      return;
    }
    const resp = await submitLead({
      formType: 'diagnostico',
      name: name || 'Teste de Maturidade Flow',
      email,
      company: 'Teste Fase 2',
      role: 'Respondente',
      whatsapp: 'Não informado',
      consent,
      message: `Índices — WOLF: ${scores.wolf}%, FLOW: ${scores.flow}%, FLOWER: ${scores.flower}%`,
      sourcePath: '/diagnostico#maturidade-fase2',
    });
    if (!resp.ok) {
      setError(resp.error || 'Erro ao registrar resultado.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 md:p-8">
      <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
        Teste de Maturidade Flow
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Avalie cada afirmação de 1 (nunca acontece) a 5 (roda com consistência).
      </p>

      <div className="mt-6 space-y-5">
        {MATURITY_QUESTIONS.map((q, index) => (
          <div
            key={q.id}
            className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-4"
          >
            <p className="text-xs font-bold text-[var(--text-gold)]">{q.frontLabel}</p>
            <p className="mt-1 text-sm font-medium text-[var(--text-heading)]">
              {index + 1}. {q.text}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: value }))}
                  className={`inline-flex h-[40px] w-[44px] items-center justify-center rounded-[8px] border text-sm font-bold tabular-nums transition-colors ${
                    answers[q.id] === value
                      ? 'border-[var(--border-strong)] bg-[var(--btn-surface-bg)] text-[var(--btn-surface-text)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-heading)] hover:bg-[var(--bg-alt)]'
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {allAnswered && (
        <div className="mt-8 rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero)] p-6 text-[var(--text-on-hero)]">
          <h3 className="font-display text-xl font-semibold text-[var(--text-on-hero)]">
            Índice preliminar por frente
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero-card)] p-4">
              <span className="text-xs font-semibold text-[var(--text-gold-on-hero)]">
                WOLF · Operações
              </span>
              <p className="mt-1 text-2xl font-bold tabular-nums">{scores.wolf}%</p>
            </div>
            <div className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero-card)] p-4">
              <span className="text-xs font-semibold text-[var(--text-gold-on-hero)]">
                FLOW · Projetos
              </span>
              <p className="mt-1 text-2xl font-bold tabular-nums">{scores.flow}%</p>
            </div>
            <div className="rounded-[8px] border border-[var(--border-hero)] bg-[var(--bg-hero-card)] p-4">
              <span className="text-xs font-semibold text-[var(--text-gold-on-hero)]">
                FLOWER · Clientes
              </span>
              <p className="mt-1 text-2xl font-bold tabular-nums">{scores.flower}%</p>
            </div>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <p className="text-sm text-[var(--text-on-hero-secondary)]">
                Informe seu nome e e-mail para receber o resultado completo com recomendações.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="min-h-[44px] rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-sm text-[var(--text-primary)]"
                />
                <input
                  type="email"
                  required
                  placeholder="E-mail corporativo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-h-[44px] rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-sm text-[var(--text-primary)]"
                />
              </div>
              <label className="flex items-start gap-2 text-xs text-[var(--text-on-hero-secondary)]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 accent-[var(--dourado)]"
                />
                <span>Concordo em receber o resultado completo por e-mail.</span>
              </label>
              {error && <p className="text-sm text-[var(--text-gold-on-hero)]">{error}</p>}
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center rounded-[8px] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-bold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]"
              >
                Enviar resultado completo
              </button>
            </form>
          ) : (
            <div className="mt-5 flex items-center gap-2 text-sm text-[var(--text-gold-on-hero)]">
              <CheckCircle2 className="h-5 w-5" />
              <span>Resultado enviado com sucesso.</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
