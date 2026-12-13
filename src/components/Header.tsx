import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { buildWhatsAppHref, siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { appHref, useRouter } from '../lib/router';
import { useTheme } from '../lib/theme';
import { WolflowerLogo } from './WolflowerLogo';

interface HeaderProps {
  focusedMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ focusedMode = false }) => {
  const { currentPath, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const whatsappHref = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(href);
  };

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  // Modo focado da landing page /diagnostico: apenas logo, alternância de tema e WhatsApp
  if (focusedMode) {
    return (
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-sm">
        <div
          className={`wf-container flex items-center justify-between gap-4 transition-[padding] duration-200 ${
            scrolled ? 'py-2.5' : 'py-3.5'
          }`}
        >
          <a
            href={appHref('/')}
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0"
            aria-label="Voltar para a página inicial da Wolflower"
          >
            <WolflowerLogo variant="light" />
          </a>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Alternar tema"
              title="Alternar tema"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-link)] transition-colors duration-200 hover:bg-[var(--bg-alt)]"
            >
              <ThemeIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('clique_whatsapp', { origem: 'header_diagnostico' })}
              className="inline-flex min-h-[44px] items-center gap-1.5 sm:gap-2 rounded-[8px] border border-[var(--text-link)] px-3 sm:px-4 py-2 text-sm font-bold text-[var(--text-link)] transition-colors duration-200 hover:bg-[var(--bg-alt)] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-sm">
      <div
        className={`wf-container flex items-center justify-between gap-4 md:gap-8 transition-[padding] duration-200 ${
          scrolled ? 'py-2.5' : 'py-3.5 md:py-4'
        }`}
      >
        {/* Zona 1: Wordmark em linha única */}
        <a
          href={appHref('/')}
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0"
          aria-label="Wolflower - Página inicial"
        >
          <WolflowerLogo variant="light" />
        </a>

        {/* Zona 2: Links de navegação desktop */}
        <nav
          className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[var(--text-primary)]"
          aria-label="Navegação principal"
        >
          {siteContent.navigation.links.map((item) => {
            const active = currentPath === item.href;
            return (
              <a
                key={item.href}
                href={appHref(item.href)}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[var(--text-link)] ${
                  active ? 'font-bold text-[var(--text-heading)]' : 'text-[var(--text-primary)]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-1 h-[2px] bg-[var(--flow-accent)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zona 3: Botão sol/lua (à esquerda no desktop) + ação principal + hambúrguer mobile */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar tema"
            title="Alternar tema"
            className="hidden lg:inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-link)] transition-colors duration-200 hover:bg-[var(--bg-alt)]"
          >
            <ThemeIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>

          <a
            href={appHref(siteContent.navigation.primaryCta.href)}
            onClick={(e) => handleLinkClick(e, siteContent.navigation.primaryCta.href)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--btn-primary-bg)] px-3 sm:px-4 py-2 text-sm font-bold text-[var(--btn-primary-text)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">{siteContent.navigation.primaryCta.label}</span>
            <span className="sm:hidden">Diagnóstico</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-heading)] transition-colors duration-200 hover:bg-[var(--bg-alt)] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Gaveta mobile */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain border-t border-[var(--border-subtle)] bg-[var(--bg-page)] lg:hidden"
          aria-label="Menu móvel"
        >
          <div className="wf-container flex flex-col pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {siteContent.navigation.links.map((item) => {
              const active = currentPath === item.href;
              return (
                <a
                  key={item.href}
                  href={appHref(item.href)}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center border-b border-[var(--border-subtle)] text-base transition-colors ${
                    active ? 'font-bold text-[var(--text-heading)]' : 'font-medium text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Alternar tema"
              className="mt-3 inline-flex min-h-[44px] items-center justify-between rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-2.5 text-sm font-semibold text-[var(--text-heading)]"
            >
              <span>{theme === 'dark' ? 'Tema escuro ativo' : 'Tema claro ativo'}</span>
              <ThemeIcon className="h-5 w-5 text-[var(--text-link)]" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('clique_whatsapp', { origem: 'menu_mobile' })}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] border border-[var(--text-link)] px-4 py-2.5 text-sm font-bold text-[var(--text-link)]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
