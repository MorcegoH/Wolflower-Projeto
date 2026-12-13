import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppHref, siteContent } from '../content/siteContent';
import { trackEvent } from '../lib/analytics';
import { useRouter } from '../lib/router';

export const WhatsAppFloatingButton: React.FC = () => {
  const { currentPath } = useRouter();
  const [visible, setVisible] = useState(currentPath !== '/');

  useEffect(() => {
    if (currentPath !== '/') {
      setVisible(true);
      return;
    }

    const checkHeroVisibility = () => {
      const heroEl = document.getElementById('home-hero');
      if (!heroEl) {
        setVisible(window.scrollY > 360);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setVisible(rect.bottom <= 90);
    };

    checkHeroVisibility();
    window.addEventListener('scroll', checkHeroVisibility, { passive: true });
    window.addEventListener('resize', checkHeroVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', checkHeroVisibility);
      window.removeEventListener('resize', checkHeroVisibility);
    };
  }, [currentPath]);

  const href = buildWhatsAppHref(
    siteContent.contact.whatsappNumber,
    siteContent.contact.whatsappMessage
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('clique_whatsapp', { origem: 'botao_flutuante' })}
      aria-label="Falar com a Wolflower no WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-[48px] w-[48px] items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm transition-all duration-200 hover:bg-[var(--btn-primary-hover)] md:right-6 md:bottom-6 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle
        className="h-5 w-5 text-[var(--btn-primary-text)] shrink-0"
        strokeWidth={2}
        aria-hidden="true"
      />
    </a>
  );
};
