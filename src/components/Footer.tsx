import React from 'react';
import { isPlaceholder, siteContent, buildWhatsAppHref } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { appHref, useRouter } from '../lib/router';
import { PlaceholderText } from './PlaceholderMarker';
import { WolflowerLogo } from './WolflowerLogo';

interface FooterProps {
  onOpenCookiePreferences: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCookiePreferences }) => {
  const { navigate } = useRouter();
  const whatsappHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <footer className="border-t border-[var(--border-hero)] bg-[var(--bg-footer)] text-[var(--text-on-hero)]">
      <div className="wf-container pt-14 pb-24 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Coluna 1: Marca e posicionamento */}
          <div className="md:col-span-5">
            <a
              href={appHref('/')}
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center"
              aria-label="Wolflower Business Consulting"
            >
              <WolflowerLogo variant="dark" />
            </a>
            <p className="mt-2 text-sm font-semibold tracking-wide text-[var(--text-gold-on-hero)]">
              {siteContent.brand.fullName}
            </p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-on-hero-secondary)]">
              {siteContent.brand.descriptor}. {siteContent.brand.promise}
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-[var(--text-on-hero-secondary)]">
              <div>
                <span className="opacity-75">Cidade e atuação: </span>
                <PlaceholderText text={siteContent.contact.city} tone="dark" />
              </div>
              <div>
                <span className="opacity-75">CNPJ: </span>
                <PlaceholderText text={siteContent.contact.cnpj} tone="dark" />
              </div>
            </div>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[var(--text-on-hero)]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <a
                  href={appHref('/solucoes')}
                  onClick={(e) => handleNav(e, '/solucoes')}
                  className="inline-flex min-h-[36px] items-center text-[var(--text-on-hero-secondary)] transition-colors hover:text-[var(--text-gold-on-hero)]"
                >
                  Soluções
                </a>
              </li>
              <li>
                <a
                  href={appHref('/treinamentos')}
                  onClick={(e) => handleNav(e, '/treinamentos')}
                  className="inline-flex min-h-[36px] items-center text-[var(--text-on-hero-secondary)] transition-colors hover:text-[var(--text-gold-on-hero)]"
                >
                  Treinamentos · Academy
                </a>
              </li>
              <li>
                <a
                  href={appHref('/sobre')}
                  onClick={(e) => handleNav(e, '/sobre')}
                  className="inline-flex min-h-[36px] items-center text-[var(--text-on-hero-secondary)] transition-colors hover:text-[var(--text-gold-on-hero)]"
                >
                  Sobre a Wolflower
                </a>
              </li>
              <li>
                <a
                  href={appHref('/diagnostico')}
                  onClick={(e) => handleNav(e, '/diagnostico')}
                  className="inline-flex min-h-[36px] items-center font-semibold text-[var(--text-gold-on-hero)] transition-colors hover:text-[var(--text-on-hero)]"
                >
                  Diagnóstico Flow gratuito
                </a>
              </li>
              <li>
                <a
                  href={appHref('/contato')}
                  onClick={(e) => handleNav(e, '/contato')}
                  className="inline-flex min-h-[36px] items-center text-[var(--text-on-hero-secondary)] transition-colors hover:text-[var(--text-gold-on-hero)]"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Canais de atendimento */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[var(--text-on-hero)]">
              Canais diretos
            </h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <span className="block text-xs uppercase tracking-wider text-[var(--text-on-hero-secondary)] opacity-80">
                  E-mail comercial
                </span>
                {isPlaceholder(siteContent.contact.email) ? (
                  <PlaceholderText text={siteContent.contact.email} tone="dark" className="mt-1" />
                ) : (
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="mt-0.5 inline-block text-[var(--text-on-hero)] hover:text-[var(--text-gold-on-hero)]"
                  >
                    {siteContent.contact.email}
                  </a>
                )}
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[var(--text-on-hero-secondary)] opacity-80">
                  WhatsApp
                </span>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  {isPlaceholder(siteContent.contact.whatsappNumber) ? (
                    <PlaceholderText text={siteContent.contact.whatsappNumber} tone="dark" />
                  ) : (
                    <span>{siteContent.contact.whatsappNumber}</span>
                  )}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('clique_whatsapp', { origem: 'rodape' })}
                    className="text-sm font-semibold text-[var(--text-gold-on-hero)] underline underline-offset-4 hover:text-[var(--text-on-hero)]"
                  >
                    Abrir conversa
                  </a>
                </div>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[var(--text-on-hero-secondary)] opacity-80">
                  LinkedIn
                </span>
                {isPlaceholder(siteContent.contact.linkedinUrl) ? (
                  <PlaceholderText
                    text={siteContent.contact.linkedinUrl}
                    tone="dark"
                    className="mt-1"
                  />
                ) : (
                  <a
                    href={siteContent.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-[var(--text-on-hero)] underline underline-offset-4 hover:text-[var(--text-gold-on-hero)]"
                  >
                    LinkedIn Wolflower
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior de conformidade e copyright */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border-hero)] pt-6 text-sm text-[var(--text-on-hero-secondary)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteContent.brand.fullName}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={appHref('/privacidade')}
              onClick={(e) => handleNav(e, '/privacidade')}
              className="inline-flex min-h-[40px] items-center hover:text-[var(--text-gold-on-hero)]"
            >
              Política de Privacidade
            </a>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="inline-flex min-h-[40px] items-center text-left hover:text-[var(--text-gold-on-hero)]"
            >
              Gerenciar cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
