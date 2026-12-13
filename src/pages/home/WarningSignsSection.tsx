import {
  ArrowDown,
  ClipboardList,
  Ship,
  ShoppingBag,
  TrendingUp,
  UserCheck,
  UserMinus,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { Reveal } from '@/components/ui/Reveal';
import { TEXT_LINK_STYLES } from '@/components/ui/buttonStyles';
import { home } from '@/content/home';
import { FlowLine } from './FlowLine';

const ICONS: Record<string, LucideIcon> = {
  'compras-preco': ShoppingBag,
  'importacoes-atraso': Ship,
  'pessoa-chave': UserCheck,
  'projetos-nao-terminam': ClipboardList,
  'clientes-cancelam': UserMinus,
  'equipe-sem-preparo': TrendingUp,
};

export function WarningSignsSection() {
  const { title, items, closing, closingLinkLabel } = home.warningSigns;

  return (
    <section
      className="relative bg-[var(--bg-page)] pt-10 pb-16 md:pt-12 md:pb-24"
      aria-labelledby="sinais-title"
    >
      <FlowLine className="inset-y-0 bg-[var(--flow-line-soft)]" />

      <div className="wf-container relative z-10">
        <Reveal>
          <div className="mx-auto max-w-2xl bg-[var(--bg-page)] py-2 text-center">
            <h2 id="sinais-title" className="text-[var(--text-heading)]">
              {title}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const Icon = ICONS[item.id] ?? ClipboardList;
              return (
                <article
                  key={item.id}
                  className="wf-card relative z-10 flex flex-col p-6 transition-colors duration-200 hover:border-[var(--text-link)]"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card-alt)] text-[var(--text-link)]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[20px] font-semibold text-[var(--text-heading)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-4 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-6 py-5 sm:flex-row">
            <p className="text-base font-medium text-[var(--text-heading)]">{closing}</p>
            <AppLink
              to="#metodo-flow"
              className={`${TEXT_LINK_STYLES} shrink-0 whitespace-nowrap`}
            >
              <span>{closingLinkLabel}</span>
              <ArrowDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
