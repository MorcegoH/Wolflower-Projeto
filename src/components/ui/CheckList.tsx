import { Check } from 'lucide-react';

interface CheckListProps {
  items: string[];
  className?: string;
}

export function CheckList({ items, className = '' }: CheckListProps) {
  return (
    <ul className={`text-[15px] text-[var(--text-primary)] ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check
            className="mt-1 h-4 w-4 shrink-0 text-[var(--text-link)]"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
