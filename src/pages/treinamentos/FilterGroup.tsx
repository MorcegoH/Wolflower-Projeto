interface FilterGroupProps<Option extends string> {
  label: string;
  /** A primeira opção é a que remove o filtro. */
  options: Option[];
  allLabel: string;
  selected: Option;
  onSelect: (option: Option) => void;
  selectedStyles: string;
}

export function FilterGroup<Option extends string>({
  label,
  options,
  allLabel,
  selected,
  onSelect,
  selectedStyles,
}: FilterGroupProps<Option>) {
  return (
    <div
      className="inline-flex w-full flex-wrap gap-1 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-1 sm:w-auto"
      role="group"
      aria-label={label}
    >
      {options.map((option, index) => {
        const isSelected = option === selected;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(option)}
            className={`min-h-[40px] rounded-[6px] px-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
              isSelected
                ? selectedStyles
                : 'text-[var(--text-primary)] hover:text-[var(--text-link)]'
            }`}
          >
            {index === 0 ? allLabel : option}
          </button>
        );
      })}
    </div>
  );
}
