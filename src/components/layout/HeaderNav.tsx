import { MessageCircle } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { navigation } from '@/content/navigation';
import { useRouter } from '@/lib/router';
import { ThemeToggle } from './ThemeToggle';

export function DesktopNav() {
  const { location } = useRouter();

  return (
    <nav
      className="hidden items-center gap-7 text-[15px] font-medium lg:flex"
      aria-label="Navegação principal"
    >
      {navigation.links.map(({ href, label }) => {
        const isActive = location.route === href;
        return (
          <AppLink
            key={href}
            to={href}
            aria-current={isActive ? 'page' : undefined}
            className={`relative inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap transition-colors duration-200 hover:text-[var(--text-link)] ${
              isActive ? 'font-bold text-[var(--text-heading)]' : 'text-[var(--text-primary)]'
            }`}
          >
            <span>{label}</span>
            {isActive && (
              <span
                className="absolute inset-x-0 bottom-1 h-[2px] bg-[var(--flow-accent)]"
                aria-hidden="true"
              />
            )}
          </AppLink>
        );
      })}
    </nav>
  );
}

export function MobileNav({ onNavigate }: { onNavigate: () => void }) {
  const { location } = useRouter();

  return (
    <nav
      id="mobile-nav-drawer"
      className="max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain border-t border-[var(--border-subtle)] bg-[var(--bg-page)] lg:hidden"
      aria-label="Menu móvel"
    >
      <div className="wf-container flex flex-col pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {navigation.links.map(({ href, label }) => {
          const isActive = location.route === href;
          return (
            <AppLink
              key={href}
              to={href}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center border-b border-[var(--border-subtle)] text-base transition-colors ${
                isActive
                  ? 'font-bold text-[var(--text-heading)]'
                  : 'font-medium text-[var(--text-primary)]'
              }`}
            >
              {label}
            </AppLink>
          );
        })}

        <ThemeToggle layout="row" className="mt-3" />

        <WhatsAppLink
          origin="menu_mobile"
          className={buttonStyles({ variant: 'outlineLink', className: 'mt-3' })}
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Falar no WhatsApp</span>
        </WhatsAppLink>
      </div>
    </nav>
  );
}
