import React, { useState } from 'react';
import { ArrowRight, Calendar, Check, CheckCircle2, MessageCircle } from 'lucide-react';
import { PlaceholderText } from '../components/PlaceholderMarker';
import { buildWhatsAppHref, isPlaceholder, siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { submitLead } from '../lib/leadsApi';
import { appHref, useRouter } from '../lib/router';

export const DiagnosticoPage: React.FC = () => {
  const { navigate } = useRouter();
  const page = siteContent.diagnosticoPage;
  const whatsappHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  const [form, setForm] = useState({
    name: '',
    company: '',
    role: '',
    email: '',
    whatsapp: '',
    companySize: page.companySizes[1],
    challenges: [] as string[],
    message: '',
    consent: false,
    honeypot: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const toggleChallenge = (item: string) => {
    setForm((prev) => {
      const exists = prev.challenges.includes(item);
      return {
        ...prev,
        challenges: exists
          ? prev.challenges.filter((c) => c !== item)
          : [...prev.challenges, item],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.consent) {
      setErrorMsg('Marque a caixa de consentimento para enviar sua solicitação.');
      return;
    }

    setStatus('submitting');
    const resp = await submitLead({
      formType: 'diagnostico',
      name: form.name,
      company: form.company,
      role: form.role,
      email: form.email,
      whatsapp: form.whatsapp,
      companySize: form.companySize,
      challenges: form.challenges,
      message: form.message,
      consent: form.consent,
      honeypot: form.honeypot,
      sourcePath: '/diagnostico',
    });

    if (!resp.ok) {
      setStatus('error');
      setErrorMsg(resp.error || 'Erro ao registrar seu pedido. Tente novamente.');
      return;
    }

    trackEvent('envio_diagnostico', {
      porte: form.companySize,
      desafios: form.challenges.join(', ') || 'nao_informado',
    });
    setStatus('success');
  };

  return (
    <section className="bg-[var(--bg-alt)] py-12 md:py-20">
      <div className="wf-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Coluna esquerda */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold)] uppercase">
              DIAGNÓSTICO FLOW GRATUITO
            </span>
            <h1 className="mt-3 text-[var(--text-heading)]">{page.h1}</h1>
            <p className="mt-4 text-[17px] leading-relaxed text-[var(--text-secondary)]">
              {page.subtitle}
            </p>

            <div className="mt-8 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
              <h2 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                {page.whatYouGetTitle}
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] text-[var(--text-primary)]">
                {page.whatYouGet.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--text-link)]"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text-heading)]">
                {page.forWhomTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {page.forWhom}
              </p>
            </div>
          </div>

          {/* Coluna direita */}
          <div className="lg:col-span-7">
            <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 md:p-8">
              {status === 'success' ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[var(--text-link)]" />
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
                        {page.thankYou.title}
                      </h2>
                      <p className="mt-2 text-[var(--text-secondary)]">
                        {page.thankYou.description}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-heading)]">
                      <Calendar className="h-4 w-4 text-[var(--text-link)]" aria-hidden="true" />
                      <span>{page.thankYou.calendarLabel}</span>
                    </div>

                    {isPlaceholder(siteContent.contact.calendarEmbedUrl) ? (
                      <div className="mt-3">
                        <PlaceholderText
                          text={siteContent.contact.calendarEmbedUrl}
                          tone="light"
                        />
                      </div>
                    ) : (
                      <div className="mt-4 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-page)]">
                        <iframe
                          src={siteContent.contact.calendarEmbedUrl}
                          title="Agenda Diagnóstico Flow"
                          className="h-[420px] sm:h-[520px] w-full"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('clique_whatsapp', { origem: 'pos_diagnostico' })}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>Falar agora no WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate('/')}
                      className="inline-flex min-h-[48px] items-center rounded-[8px] border border-[var(--border-strong)] px-5 py-3 text-sm font-semibold text-[var(--text-heading)] hover:bg-[var(--bg-alt)]"
                    >
                      Voltar ao início
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
                    Agendar conversa de 45 minutos
                  </h2>

                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={form.honeypot}
                    onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))}
                    className="sr-only"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="diag-name"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        Nome*
                      </label>
                      <input
                        id="diag-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="diag-company"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        Empresa*
                      </label>
                      <input
                        id="diag-company"
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                        className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="diag-role"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        Cargo*
                      </label>
                      <input
                        id="diag-role"
                        type="text"
                        required
                        value={form.role}
                        onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                        className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="diag-email"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        E-mail corporativo*
                      </label>
                      <input
                        id="diag-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="diag-whatsapp"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        WhatsApp*
                      </label>
                      <input
                        id="diag-whatsapp"
                        type="tel"
                        required
                        placeholder="(00) 00000-0000"
                        value={form.whatsapp}
                        onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                        className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="diag-size"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        Porte da empresa
                      </label>
                      <select
                        id="diag-size"
                        value={form.companySize}
                        onChange={(e) => setForm((p) => ({ ...p, companySize: e.target.value }))}
                        className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3 text-base md:text-sm text-[var(--text-primary)]"
                      >
                        {page.companySizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="text-sm font-semibold text-[var(--text-heading)]">
                      Principal desafio (múltipla escolha)
                    </legend>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {page.challenges.map((item) => {
                        const checked = form.challenges.includes(item);
                        return (
                          <label
                            key={item}
                            className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[8px] border px-3.5 py-2 text-sm transition-colors ${
                              checked
                                ? 'border-[var(--text-link)] bg-[var(--bg-card-alt)] font-semibold text-[var(--text-heading)]'
                                : 'border-[var(--border-input)] bg-[var(--input-bg)] text-[var(--text-primary)]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChallenge(item)}
                              className="h-4 w-4 accent-[var(--dourado)]"
                            />
                            <span>{item}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="diag-message"
                      className="block text-sm font-semibold text-[var(--text-heading)]"
                    >
                      Mensagem (opcional)
                    </label>
                    <textarea
                      id="diag-message"
                      rows={3}
                      placeholder="Conte rapidamente o momento atual da operação."
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      className="mt-1 w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] p-3.5 text-base md:text-sm text-[var(--text-primary)]"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm((p) => ({ ...p, consent: e.target.checked }))}
                      className="mt-1 h-4 w-4 accent-[var(--dourado)]"
                    />
                    <span>
                      Concordo em ser contatado pela Wolflower e li a{' '}
                      <a
                        href={appHref('/privacidade')}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/privacidade');
                        }}
                        className="font-semibold text-[var(--text-link)] underline underline-offset-4"
                      >
                        Política de Privacidade
                      </a>
                      .
                    </span>
                  </label>

                  {errorMsg && (
                    <p role="alert" className="text-sm font-semibold text-[var(--text-gold)]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-[15px] font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:opacity-60"
                  >
                    <span>
                      {status === 'submitting'
                        ? 'Enviando pedido...'
                        : 'Solicitar Diagnóstico Flow gratuito'}
                    </span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
