interface BulletListProps {
  items: string[];
  className?: string;
}

export function BulletList({ items, className = '' }: BulletListProps) {
  return (
    <ul className={`text-[15px] text-[var(--text-primary)] ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--flow-accent)]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
