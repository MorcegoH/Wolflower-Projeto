import type { ReactNode } from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { CompanyLocation } from '@/components/ui/CompanyLocation';
import { ContactLink } from '@/components/ui/ContactLink';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { contact } from '@/content/contact';

const LINK_STYLES = 'font-semibold text-[var(--text-link)] underline';

export function ContactChannels() {
  return (
    <div className="space-y-5">
      <ChannelCard icon={MessageCircle} title="WhatsApp comercial">
        <WhatsAppLink
          origin="pagina_contato"
          className={buttonStyles({ size: 'lg', className: 'w-full !justify-between !px-4 text-left' })}
        >
          <span>
            <span className="block text-xs font-semibold">Iniciar conversa</span>
            <span className="block text-base whitespace-nowrap tabular-nums sm:text-lg">{contact.whatsappNumber}</span>
          </span>
          <ArrowIcon />
        </WhatsAppLink>
      </ChannelCard>

      <ChannelCard icon={Mail} title="E-mail e LinkedIn">
        <div className="space-y-3">
          <div>
            <ChannelLabel>E-mail</ChannelLabel>
            <ContactLink kind="email" value={contact.email} className={LINK_STYLES} />
          </div>
          <div>
            <ChannelLabel>LinkedIn</ChannelLabel>
            <ContactLink
              kind="url"
              value={contact.linkedinUrl}
              label="LinkedIn oficial"
              className={LINK_STYLES}
            />
          </div>
        </div>
      </ChannelCard>

      <ChannelCard icon={MapPin} title="Endereço e atuação">
        <CompanyLocation />
      </ChannelCard>
    </div>
  );
}

interface ChannelCardProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}

function ChannelCard({ icon: Icon, title, children }: ChannelCardProps) {
  return (
    <div className="wf-card p-6">
      <div className="flex items-center gap-2.5 text-[var(--text-heading)]">
        <Icon className="h-5 w-5 text-[var(--text-link)]" aria-hidden="true" />
        <h2 className="font-display text-xl font-semibold">{title}</h2>
      </div>
      <div className="mt-3 text-sm text-[var(--text-primary)]">{children}</div>
    </div>
  );
}

function ChannelLabel({ children }: { children: string }) {
  return (
    <span className="block text-xs font-semibold text-[var(--text-gold)] uppercase">
      {children}
    </span>
  );
}
