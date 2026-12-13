import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { WolflowerLogo } from '@/components/brand/WolflowerLogo';
import { AppLink } from '@/components/ui/AppLink';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { navigation } from '@/content/navigation';
import { useRouter } from '@/lib/router';
import { DesktopNav, MobileNav } from './HeaderNav';
import { ThemeToggle } from './ThemeToggle';

const SCROLL_THRESHOLD_PX = 24;

function useHasScrolled(): boolean {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return hasScrolled;
}

/** Cabeçalho reduzido da página do Diagnóstico Flow: sem menu, para manter o foco no formulário. */
export function FocusedHeader() {
  return (
    <HeaderBar paddingAtTop="py-3.5">
      <HomeLink />
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <ThemeToggle />
        <WhatsAppLink
          origin="header_diagnostico"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--text-link)] px-3 py-2 text-sm font-bold whitespace-nowrap text-[var(--text-link)] transition-colors duration-200 hover:bg-[var(--bg-alt)] sm:gap-2 sm:px-4"
        >
          <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Falar no WhatsApp</span>
        </WhatsAppLink>
      </div>
    </HeaderBar>
  );
}

export function Header() {
  const { location } = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  // Cobre também os botões voltar e avançar do navegador, que não passam pelos links do menu.
  useEffect(closeMenu, [location]);

  const MenuIcon = isMenuOpen ? X : Menu;

  return (
    <HeaderBar
      paddingAtTop="py-3.5 md:py-4"
      drawer={isMenuOpen && <MobileNav onNavigate={closeMenu} />}
    >
      <HomeLink onClick={closeMenu} />
      <DesktopNav />
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <ThemeToggle className="max-lg:hidden" />
        <AppLink
          to={navigation.primaryCta.href}
          onClick={closeMenu}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--btn-primary-bg)] px-3 py-2 text-sm font-bold whitespace-nowrap text-[var(--btn-primary-text)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] sm:px-4"
        >
          <span className="hidden sm:inline">{navigation.primaryCta.label}</span>
          <span className="sm:hidden">Diagnóstico</span>
        </AppLink>
        <button
          type="button"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] text-[var(--text-heading)] transition-colors duration-200 hover:bg-[var(--bg-alt)] lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        >
          <MenuIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </HeaderBar>
  );
}

interface HeaderBarProps {
  /** Espaçamento com a página no topo; ao rolar, a barra fica mais compacta. */
  paddingAtTop: string;
  drawer?: ReactNode;
  children: ReactNode;
}

function HeaderBar({ paddingAtTop, drawer, children }: HeaderBarProps) {
  const hasScrolled = useHasScrolled();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-sm">
      <div
        className={`wf-container flex items-center justify-between gap-4 transition-[padding] duration-200 md:gap-8 ${
          hasScrolled ? 'py-2.5' : paddingAtTop
        }`}
      >
        {children}
      </div>
      {drawer}
    </header>
  );
}

function HomeLink({ onClick }: { onClick?: () => void }) {
  return (
    <AppLink
      to="/"
      onClick={onClick}
      className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap"
      aria-label="Wolflower - Página inicial"
    >
      <WolflowerLogo />
    </AppLink>
  );
}
