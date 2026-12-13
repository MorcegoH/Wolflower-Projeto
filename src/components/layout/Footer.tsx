import type { ReactNode } from 'react';
import { WolflowerLogo } from '@/components/brand/WolflowerLogo';
import { AppLink } from '@/components/ui/AppLink';
import { ContactLink } from '@/components/ui/ContactLink';
import { PlaceholderText } from '@/components/ui/Placeholder';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { brand } from '@/content/brand';
import { contact } from '@/content/contact';
import { navigation } from '@/content/navigation';

interface FooterProps {
  onOpenCookiePreferences: () => void;
}

export function Footer({ onOpenCookiePreferences }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-hero)] bg-[var(--bg-footer)] text-[var(--text-on-hero)]">
      <div className="wf-container pt-14 pb-24 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <BrandColumn />
          <NavigationColumn />
          <ChannelsColumn />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--border-hero)] pt-6 text-sm text-[var(--text-on-hero-secondary)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.fullName}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <AppLink
              to="/privacidade"
              className="inline-flex min-h-[40px] items-center hover:text-[var(--text-gold-on-hero)]"
            >
              Política de Privacidade
            </AppLink>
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
}

function BrandColumn() {
  return (
    <div className="md:col-span-5">
      <AppLink to="/" className="inline-flex items-center" aria-label={brand.fullName}>
        <WolflowerLogo variant="dark" />
      </AppLink>
      <p className="mt-2 text-sm font-semibold tracking-wide text-[var(--text-gold-on-hero)]">
        {brand.fullName}
      </p>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-on-hero-secondary)]">
        {brand.descriptor}. {brand.promise}
      </p>
      <div className="mt-5 space-y-1.5 text-sm text-[var(--text-on-hero-secondary)]">
        <div>
          <span className="opacity-75">Cidade e atuação: </span>
          <PlaceholderText text={contact.city} tone="dark" />
        </div>
        <div>
          <span className="opacity-75">CNPJ: </span>
          <PlaceholderText text={contact.cnpj} tone="dark" />
        </div>
      </div>
    </div>
  );
}

function NavigationColumn() {
  return (
    <div className="md:col-span-3">
      <ColumnTitle>Navegação</ColumnTitle>
      <ul className="mt-4 space-y-2.5 text-[15px]">
        {navigation.footerLinks.map(({ href, label }) => {
          const isPrimary = href === navigation.primaryCta.href;
          return (
            <li key={href}>
              <AppLink
                to={href}
                className={`inline-flex min-h-[36px] items-center transition-colors ${
                  isPrimary
                    ? 'font-semibold text-[var(--text-gold-on-hero)] hover:text-[var(--text-on-hero)]'
                    : 'text-[var(--text-on-hero-secondary)] hover:text-[var(--text-gold-on-hero)]'
                }`}
              >
                {label}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ChannelsColumn() {
  return (
    <div className="md:col-span-4">
      <ColumnTitle>Canais diretos</ColumnTitle>
      <ul className="mt-4 space-y-3 text-[15px]">
        <li>
          <ChannelLabel>E-mail comercial</ChannelLabel>
          <ContactLink
            kind="email"
            value={contact.email}
            tone="dark"
            className="mt-0.5 inline-block text-[var(--text-on-hero)] hover:text-[var(--text-gold-on-hero)]"
          />
        </li>
        <li>
          <ChannelLabel>WhatsApp</ChannelLabel>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <PlaceholderText text={contact.whatsappNumber} tone="dark" />
            <WhatsAppLink
              origin="rodape"
              className="text-sm font-semibold text-[var(--text-gold-on-hero)] underline underline-offset-4 hover:text-[var(--text-on-hero)]"
            >
              Abrir conversa
            </WhatsAppLink>
          </div>
        </li>
        <li>
          <ChannelLabel>LinkedIn</ChannelLabel>
          <ContactLink
            kind="url"
            value={contact.linkedinUrl}
            label="LinkedIn Wolflower"
            tone="dark"
            className="mt-0.5 inline-block text-[var(--text-on-hero)] underline underline-offset-4 hover:text-[var(--text-gold-on-hero)]"
          />
        </li>
      </ul>
    </div>
  );
}

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display text-lg font-semibold text-[var(--text-on-hero)]">{children}</h3>
  );
}

function ChannelLabel({ children }: { children: ReactNode }) {
  return (
    <span className="block text-xs tracking-wider text-[var(--text-on-hero-secondary)] uppercase opacity-80">
      {children}
    </span>
  );
}
