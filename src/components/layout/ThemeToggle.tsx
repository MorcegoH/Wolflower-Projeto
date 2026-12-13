import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';

interface ThemeToggleProps {
  /** "icon": botão quadrado do cabeçalho. "row": linha do menu móvel, com o tema atual por extenso. */
  layout?: 'icon' | 'row';
  className?: string;
}

const LAYOUTS = {
  icon: 'inline-flex h-[44px] w-[44px] items-center justify-center transition-colors duration-200 hover:bg-[var(--bg-alt)]',
  row: 'inline-flex min-h-[44px] items-center justify-between bg-[var(--bg-alt)] px-4 py-2.5 text-sm font-semibold text-[var(--text-heading)]',
};

export function ThemeToggle({ layout = 'icon', className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Alternar tema"
      title="Alternar tema"
      className={`rounded-[8px] border border-[var(--border-subtle)] ${LAYOUTS[layout]} ${className}`}
    >
      {layout === 'row' && <span>{isDark ? 'Tema escuro ativo' : 'Tema claro ativo'}</span>}
      <Icon className="h-5 w-5 text-[var(--text-link)]" strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
