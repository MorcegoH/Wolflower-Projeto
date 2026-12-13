import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { PlaceholderText } from '../components/PlaceholderMarker';
import { buildWhatsAppHref, isPlaceholder, siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { submitLead } from '../lib/leadsApi';
import { appHref, useRouter } from '../lib/router';

export const ContatoPage: React.FC = () => {
  const { navigate } = useRouter();
  const whatsappHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    message: '',
    consent: false,
    honeypot: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.consent) {
      setErrorMsg('Marque a caixa de consentimento para enviar sua mensagem.');
      return;
    }

    setStatus('submitting');
    const resp = await submitLead({
      formType: 'contato',
      name: form.name,
      company: form.company,
      email: form.email,
      whatsapp: form.whatsapp,
      message: form.message,
      consent: form.consent,
      honeypot: form.honeypot,
      sourcePath: '/contato',
    });

    if (!resp.ok) {
      setStatus('error');
      setErrorMsg(resp.error || 'Não foi possível enviar sua mensagem.');
      return;
    }

    trackEvent('envio_contato', { origem: 'pagina_contato' });
    setStatus('success');
  };

  return (
    <div>
      <section className="bg-[var(--bg-hero)] py-14 text-[var(--text-on-hero)] md:py-20">
        <div className="wf-container">
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--text-gold-on-hero)] uppercase">
            CONTATO
          </p>
          <h1 className="mt-4 text-[var(--text-on-hero)]">Converse com a Wolflower</h1>
          <p className="mt-4 max-w-2xl text-[17px] text-[var(--text-on-hero-secondary)] md:text-[18px]">
            Envie sua mensagem pelo formulário ou acesse nossos canais diretos para conversar sobre
            consultoria, projetos ou treinamentos.
          </p>
        </div>
      </section>

      <section className="bg-[var(--bg-alt)] py-16 md:py-20">
        <div className="wf-container">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Canais diretos */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <div className="flex items-center gap-2.5 text-[var(--text-heading)]">
                  <MessageCircle className="h-5 w-5 text-[var(--text-link)]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold">WhatsApp comercial</h2>
                </div>
                <div className="mt-3 text-sm text-[var(--text-primary)]">
                  <PlaceholderText text={siteContent.contact.whatsappNumber} tone="light" />
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('clique_whatsapp', { origem: 'pagina_contato' })}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-bold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]"
                >
                  <span>Abrir conversa no WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <div className="flex items-center gap-2.5 text-[var(--text-heading)]">
                  <Mail className="h-5 w-5 text-[var(--text-link)]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold">E-mail e LinkedIn</h2>
                </div>
                <div className="mt-3 space-y-3 text-sm text-[var(--text-primary)]">
                  <div>
                    <span className="block text-xs font-semibold text-[var(--text-gold)] uppercase">
                      E-mail
                    </span>
                    {isPlaceholder(siteContent.contact.email) ? (
                      <PlaceholderText text={siteContent.contact.email} tone="light" className="mt-1" />
                    ) : (
                      <a
                        href={`mailto:${siteContent.contact.email}`}
                        className="font-semibold text-[var(--text-link)] underline"
                      >
                        {siteContent.contact.email}
                      </a>
                    )}
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-[var(--text-gold)] uppercase">
                      LinkedIn
                    </span>
                    {isPlaceholder(siteContent.contact.linkedinUrl) ? (
                      <PlaceholderText
                        text={siteContent.contact.linkedinUrl}
                        tone="light"
                        className="mt-1"
                      />
                    ) : (
                      <a
                        href={siteContent.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[var(--text-link)] underline"
                      >
                        LinkedIn oficial
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <div className="flex items-center gap-2.5 text-[var(--text-heading)]">
                  <MapPin className="h-5 w-5 text-[var(--text-link)]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold">Cidade e atuação</h2>
                </div>
                <div className="mt-3">
                  <PlaceholderText text={siteContent.contact.city} tone="light" />
                </div>
              </div>
            </div>

            {/* Formulário curto */}
            <div className="lg:col-span-7">
              <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 md:p-8">
                <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
                  Envie sua mensagem
                </h2>

                {status === 'success' ? (
                  <div className="mt-6 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--text-link)]" />
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[var(--text-heading)]">
                          Mensagem enviada
                        </h3>
                        <p className="mt-2 text-sm text-[var(--text-secondary)]">
                          Obrigado pelo contato. Responderemos pelo e-mail ou WhatsApp informado.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                          htmlFor="ct-name"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          Nome*
                        </label>
                        <input
                          id="ct-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ct-company"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          Empresa
                        </label>
                        <input
                          id="ct-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ct-email"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          E-mail*
                        </label>
                        <input
                          id="ct-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ct-whatsapp"
                          className="block text-sm font-semibold text-[var(--text-heading)]"
                        >
                          WhatsApp*
                        </label>
                        <input
                          id="ct-whatsapp"
                          type="tel"
                          required
                          placeholder="(00) 00000-0000"
                          value={form.whatsapp}
                          onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                          className="mt-1 min-h-[44px] w-full rounded-[8px] border border-[var(--border-input)] bg-[var(--input-bg)] px-3.5 text-base md:text-sm text-[var(--text-primary)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ct-message"
                        className="block text-sm font-semibold text-[var(--text-heading)]"
                      >
                        Mensagem*
                      </label>
                      <textarea
                        id="ct-message"
                        rows={4}
                        required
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
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:opacity-60"
                    >
                      <span>{status === 'submitting' ? 'Enviando...' : 'Enviar mensagem'}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
