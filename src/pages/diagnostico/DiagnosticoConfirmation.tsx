import { Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { PlaceholderText } from '@/components/ui/Placeholder';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { contact } from '@/content/contact';
import { diagnostico } from '@/content/diagnostico';
import { isPlaceholder } from '@/lib/placeholder';

export function DiagnosticoConfirmation() {
  const { title, description, calendarLabel } = diagnostico.thankYou;

  return (
    <div className="space-y-6" role="status">
      <div className="flex items-start gap-3">
        <CheckCircle2
          className="mt-1 h-7 w-7 shrink-0 text-[var(--text-link)]"
          aria-hidden="true"
        />
        <div>
          <h2 className="font-display text-2xl font-semibold text-[var(--text-heading)]">
            {title}
          </h2>
          <p className="mt-2 text-[var(--text-secondary)]">{description}</p>
        </div>
      </div>

      <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-heading)]">
          <Calendar className="h-4 w-4 text-[var(--text-link)]" aria-hidden="true" />
          <span>{calendarLabel}</span>
        </div>

        {isPlaceholder(contact.calendarEmbedUrl) ? (
          <div className="mt-3">
            <PlaceholderText text={contact.calendarEmbedUrl} />
          </div>
        ) : (
          <div className="mt-4 overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-page)]">
            <iframe
              src={contact.calendarEmbedUrl}
              title="Agenda Diagnóstico Flow"
              className="h-[420px] w-full sm:h-[520px]"
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <WhatsAppLink origin="pos_diagnostico" className={buttonStyles({ size: 'lg' })}>
          <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Falar agora no WhatsApp</span>
        </WhatsAppLink>
        <AppLink to="/" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
          Voltar ao início
        </AppLink>
      </div>
    </div>
  );
}
