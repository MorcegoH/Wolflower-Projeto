import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';
import { OperationalImage } from '../components/OperationalImage';
import { PlaceholderText } from '../components/PlaceholderMarker';
import { Reveal } from '../components/Reveal';
import { siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { submitLead } from '../lib/leadsApi';

type FrontFilter = 'Todas' | 'Wolf' | 'Flow' | 'Flower';
type ModalityFilter = 'Todas' | 'Online' | 'Presencial' | 'In Company';

export const TreinamentosPage: React.FC = () => {
  const [frontFilter, setFrontFilter] = useState<FrontFilter>('Todas');
  const [modalityFilter, setModalityFilter] = useState<ModalityFilter>('Todas');

  const [inCompanyForm, setInCompanyForm] = useState({
    name: '',
    company: '',
    role: '',
    email: '',
    whatsapp: '',
    topic: siteContent.courses[0].title,
    participants: '',
    modality: 'In Company',
    message: '',
    consent: false,
    honeypot: '',
  });
  const [inCompanyStatus, setInCompanyStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [inCompanyError, setInCompanyError] = useState('');

  const [waitlistForm, setWaitlistForm] = useState({
    name: '',
    email: '',
    topic: siteContent.courses[0].title,
    honeypot: '',
  });
  const [waitlistStatus, setWaitlistStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [waitlistError, setWaitlistError] = useState('');

  const filteredCourses = useMemo(() => {
    return siteContent.courses.filter((course) => {
      const matchesFront = frontFilter === 'Todas' || course.front === frontFilter;
      const matchesModality =
        modalityFilter === 'Todas' || course.modalities.includes(modalityFilter);
      return matchesFront && matchesModality;
    });
  }, [frontFilter, modalityFilter]);

  const handleSelectCourse = (courseTitle: string) => {
    setInCompanyForm((prev) => ({ ...prev, topic: courseTitle }));
    document.getElementById('in-company-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInCompanySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInCompanyError('');

    if (!inCompanyForm.consent) {
      setInCompanyError('É necessário concordar com a Política de Privacidade para enviar.');
      return;
    }

    setInCompanyStatus('submitting');
    const resp = await submitLead({
      formType: 'treinamento',
      name: inCompanyForm.name,
      company: inCompanyForm.company,
      role: inCompanyForm.role,
      email: inCompanyForm.email,
      whatsapp: inCompanyForm.whatsapp,
      topic: inCompanyForm.topic,
      participants: inCompanyForm.participants,
      modality: inCompanyForm.modality,
      message: inCompanyForm.message,
      consent: inCompanyForm.consent,
      honeypot: inCompanyForm.honeypot,
      sourcePath: '/treinamentos',
    });

    if (!resp.ok) {
      setInCompanyStatus('error');
      setInCompanyError(resp.error || 'Erro ao enviar solicitação.');
      return;
    }

    trackEvent('envio_treinamento', { tipo: 'in_company', tema: inCompanyForm.topic });
    setInCompanyStatus('success');
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWaitlistError('');
    setWaitlistStatus('submitting');

    const resp = await submitLead({
      formType: 'turmas',
      name: waitlistForm.name,
      email: waitlistForm.email,
      topic: waitlistForm.topic,
      consent: true,
      honeypot: waitlistForm.honeypot,
      sourcePath: '/treinamentos#proximas-turmas',
    });

    if (!resp.ok) {
      setWaitlistStatus('error');
      setWaitlistError(resp.error || 'Erro ao cadastrar interesse.');
      return;
    }

    trackEvent('envio_treinamento', { tipo: 'proximas_turmas', tema: waitlistForm.topic });
    setWaitlistStatus('success');
  };

  return (
    <div>
      {/* Hero Treinamentos */}
      <section className="bg-[var(--bg-hero)] py-14 text-[var(--text-on-hero)] md:py-20">
        <div className="wf-container">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
                WOLFLOWER ACADEMY
              </p>
              <h1 className="mt-4 text-[var(--text-on-hero)]">
                Wolflower Academy: treinamentos corporativos em operações e clientes
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--text-on-hero-secondary)] md:text-[18px]">
                Formação prática para compradores, equipes de comércio exterior, logística, líderes
                de projetos e times de customer success aplicarem no dia seguinte.
              </p>
              <div className="mt-8">
                <a
                  href="#in-company-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('in-company-form')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                >
                  <span>Solicitar proposta In Company</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <OperationalImage
                src={siteContent.media.trainingRoom.src}
                alt={siteContent.media.trainingRoom.alt}
                className="aspect-[16/9]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo e Filtros */}
      <section className="bg-[var(--bg-page)] py-16 md:py-24" aria-labelledby="catalogo-title">
        <div className="wf-container">
          <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="catalogo-title" className="text-[var(--text-heading)]">
                Programas de treinamento
              </h2>
              <p className="mt-2 text-[var(--text-secondary)]">
                Filtre por frente de atuação ou modalidade para encontrar o programa ideal.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div
                className="inline-flex w-full sm:w-auto flex-wrap gap-1 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-1"
                role="group"
                aria-label="Filtrar por frente"
              >
                {(['Todas', 'Wolf', 'Flow', 'Flower'] as FrontFilter[]).map((front) => (
                  <button
                    key={front}
                    type="button"
                    onClick={() => setFrontFilter(front)}
                    className={`min-h-[40px] rounded-[6px] px-3.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                      frontFilter === front
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                        : 'text-[var(--text-primary)] hover:text-[var(--text-link)]'
                    }`}
                  >
                    {front === 'Todas' ? 'Todas as frentes' : front}
                  </button>
                ))}
              </div>

              <div
                className="inline-flex w-full sm:w-auto flex-wrap gap-1 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-1"
                role="group"
                aria-label="Filtrar por modalidade"
              >
                {(['Todas', 'Online', 'Presencial', 'In Company'] as ModalityFilter[]).map(
                  (mod) => (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => setModalityFilter(mod)}
                      className={`min-h-[40px] rounded-[6px] px-3.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                        modalityFilter === mod
                          ? 'bg-[var(--btn-surface-bg)] text-[var(--btn-surface-text)] border border-[var(--border-subtle)]'
                          : 'text-[var(--text-primary)] hover:text-[var(--text-link)]'
                      }`}
                    >
                      {mod === 'Todas' ? 'Todas modalidades' : mod}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--text-gold)]">
                    <span className="uppercase">{course.frontLabel}</span>
                    <span className="text-[var(--text-link)]">{course.modalities.join(' · ')}</span>
                  </div>

                  <h3 className="mt-3 font-display text-[22px] font-semibold text-[var(--text-heading)]">
                    {course.title}
                  </h3>

                  <div className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                    <div className="flex items-start gap-2">
                      <Users
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-link)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[var(--text-heading)]">Público: </strong>
                        {course.audience}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock
                        className="h-4 w-4 shrink-0 text-[var(--text-link)]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[var(--text-heading)]">Carga horária: </strong>
                        <PlaceholderText text={course.workload.placeholder} tone="light" />
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-[15px] text-[var(--text-primary)]">
                    {course.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--flow-accent)]"
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCourse(course.title)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-5 py-2.5 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    <span>Quero este treinamento</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloco In Company */}
      <section
        id="in-company-form"
        className="scroll-mt-24 bg-[var(--bg-alt)] py-16 md:py-24"
        aria-labelledby="in-company-title"
      >
        <div className="wf-container">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-[0.12em] text-[var(--text-gold)] uppercase">
                  IN COMPANY SOB MEDIDA
                </span>
                <h2 id="in-company-title" className="mt-2 text-[var(--text-heading)]">
                  Treinamento sob medida para a sua equipe
                </h2>
                <p className="mt-4 text-[var(--text-secondary)]">
                  Adaptamos exemplos, planilhas, indicadores e casos práticos à realidade do seu
                  setor — com turmas presenciais ou online ao vivo.
                </p>

                {/* Bloco Avise-me das próximas turmas */}
                <div
                  id="proximas-turmas"
                  className="mt-10 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
                >
                  <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                    Avise-me das próximas turmas abertas
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    Deixe seu contato para receber o calendário das próximas turmas abertas.
                  </p>

                  {waitlistStatus === 'success' ? (
                    <div className="mt-4 flex items-start gap-2.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-4 text-sm text-[var(--text-heading)]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-link)]" />
                      <span>
                        Cadastro confirmado! Avisaremos por e-mail assim que abrirmos a próxima
                        turma de <strong>{waitlistForm.topic}</strong>.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleWaitlistSubmit} className="mt-4 space-y-3">
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        value={waitlistForm.honeypot}
                        onChange={(e) =>
                          setWaitlistForm((p) => ({ ...p, honeypot: e.target.value }))
                        }
                        className="sr-only"
                      />

                      <div>
                        <label
                          htmlFor="waitlist-name"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          Nome*
                        </label>
                        <input
                          id="waitlist-name"
                          type="text"
                          required
                          value={waitlistForm.name}
                          onChange={(e) =>
                            setWaitlistForm((p) => ({ ...p, name: e.target.value }))
                          }
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="waitlist-email"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          E-mail*
                        </label>
                        <input
                          id="waitlist-email"
                          type="email"
                          required
                          value={waitlistForm.email}
                          onChange={(e) =>
                            setWaitlistForm((p) => ({ ...p, email: e.target.value }))
                          }
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="waitlist-topic"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          Tema de interesse
                        </label>
                        <select
                          id="waitlist-topic"
                          value={waitlistForm.topic}
                          onChange={(e) =>
                            setWaitlistForm((p) => ({ ...p, topic: e.target.value }))
                          }
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3 text-base md:text-sm text-[var(--text-primary)]"
                        >
                          {siteContent.courses.map((c) => (
                            <option key={c.id} value={c.title}>
                              {c.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {waitlistError && (
                        <p role="alert" className="text-sm font-medium text-[var(--text-gold)]">
                          {waitlistError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={waitlistStatus === 'submitting'}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] border border-[var(--text-link)] bg-[var(--bg-page)] px-4 py-2.5 text-sm font-bold text-[var(--text-link)] transition-colors hover:bg-[var(--bg-alt)] disabled:opacity-60"
                      >
                        {waitlistStatus === 'submitting'
                          ? 'Registrando...'
                          : 'Avise-me das próximas turmas'}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Formulário de Proposta In Company */}
              <div className="lg:col-span-7">
                <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 md:p-8">
                  <h3 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
                    Solicitar proposta de treinamento
                  </h3>

                  {inCompanyStatus === 'success' ? (
                    <div className="mt-6 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--text-link)]" />
                        <div>
                          <h4 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                            Solicitação recebida com sucesso
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                            Recebemos os dados para o treinamento{' '}
                            <strong>{inCompanyForm.topic}</strong>. Nossa equipe retornará com a
                            ementa sugerida e proposta comercial.
                          </p>
                          <button
                            type="button"
                            onClick={() => setInCompanyStatus('idle')}
                            className="mt-4 inline-flex min-h-[44px] items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2 text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Enviar outra solicitação
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInCompanySubmit} className="mt-6 space-y-4">
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        value={inCompanyForm.honeypot}
                        onChange={(e) =>
                          setInCompanyForm((p) => ({ ...p, honeypot: e.target.value }))
                        }
                        className="sr-only"
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ic-name"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Nome*
                          </label>
                          <input
                            id="ic-name"
                            type="text"
                            required
                            value={inCompanyForm.name}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, name: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ic-company"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Empresa*
                          </label>
                          <input
                            id="ic-company"
                            type="text"
                            required
                            value={inCompanyForm.company}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, company: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ic-role"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Cargo*
                          </label>
                          <input
                            id="ic-role"
                            type="text"
                            required
                            value={inCompanyForm.role}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, role: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ic-email"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            E-mail corporativo*
                          </label>
                          <input
                            id="ic-email"
                            type="email"
                            required
                            value={inCompanyForm.email}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, email: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ic-whatsapp"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            WhatsApp*
                          </label>
                          <input
                            id="ic-whatsapp"
                            type="tel"
                            required
                            placeholder="(00) 00000-0000"
                            value={inCompanyForm.whatsapp}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, whatsapp: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ic-participants"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Número de participantes
                          </label>
                          <input
                            id="ic-participants"
                            type="text"
                            placeholder="Ex: 12 pessoas"
                            value={inCompanyForm.participants}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, participants: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="ic-topic"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Tema de interesse
                          </label>
                          <select
                            id="ic-topic"
                            value={inCompanyForm.topic}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, topic: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3 text-base md:text-sm text-[var(--text-primary)]"
                          >
                            {siteContent.courses.map((c) => (
                              <option key={c.id} value={c.title}>
                                {c.title}
                              </option>
                            ))}
                            <option value="Programa sob medida (múltiplos temas)">
                              Programa sob medida (múltiplos temas)
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="ic-modality"
                            className="block text-sm font-semibold text-[var(--text-heading)]"
                          >
                            Modalidade
                          </label>
                          <select
                            id="ic-modality"
                            value={inCompanyForm.modality}
                            onChange={(e) =>
                              setInCompanyForm((p) => ({ ...p, modality: e.target.value }))
                            }
                            className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3 text-base md:text-sm text-[var(--text-primary)]"
                          >
                            <option value="In Company">In Company</option>
                            <option value="Online">Online ao vivo</option>
                            <option value="Presencial">Presencial</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ic-message"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          Mensagem ou contexto da equipe
                        </label>
                        <textarea
                          id="ic-message"
                          rows={3}
                          value={inCompanyForm.message}
                          onChange={(e) =>
                            setInCompanyForm((p) => ({ ...p, message: e.target.value }))
                          }
                          className="mt-1 w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] p-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text-primary)]">
                        <input
                          type="checkbox"
                          checked={inCompanyForm.consent}
                          onChange={(e) =>
                            setInCompanyForm((p) => ({ ...p, consent: e.target.checked }))
                          }
                          className="mt-1 h-4 w-4 accent-[var(--dourado)]"
                        />
                        <span>{siteContent.diagnosticoPage.consentText}</span>
                      </label>

                      {inCompanyError && (
                        <p role="alert" className="text-sm font-semibold text-[var(--text-gold)]">
                          {inCompanyError}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={inCompanyStatus === 'submitting'}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:opacity-60 sm:w-auto"
                      >
                        <span>
                          {inCompanyStatus === 'submitting'
                            ? 'Enviando solicitação...'
                            : 'Pedir proposta de treinamento'}
                        </span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
