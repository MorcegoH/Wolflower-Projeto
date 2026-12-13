import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { useRouter } from '@/lib/router';

/** Altura do cabeçalho fixo: acima dela, o hero da página inicial já saiu de vista. */
const HEADER_HEIGHT_PX = 90;

/** Botão fixo de contato. Na página inicial, só aparece depois do hero, que já tem o mesmo link. */
export function WhatsAppFloatingButton() {
  const { location } = useRouter();
  const isHome = location.route === '/';
  const [isPastHero, setIsPastHero] = useState(false);
  const isVisible = !isHome || isPastHero;

  useEffect(() => {
    if (!isHome) return;

    const checkHeroPosition = () => {
      const hero = document.getElementById('home-hero');
      setIsPastHero(hero !== null && hero.getBoundingClientRect().bottom <= HEADER_HEIGHT_PX);
    };

    checkHeroPosition();
    window.addEventListener('scroll', checkHeroPosition, { passive: true });
    window.addEventListener('resize', checkHeroPosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkHeroPosition);
      window.removeEventListener('resize', checkHeroPosition);
    };
  }, [isHome]);

  return (
    <WhatsAppLink
      origin="botao_flutuante"
      aria-label="Falar com a Wolflower no WhatsApp"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-[48px] w-[48px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm transition-all duration-200 hover:bg-[var(--btn-primary-hover)] md:right-6 md:bottom-6 ${
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
    </WhatsAppLink>
  );
}
