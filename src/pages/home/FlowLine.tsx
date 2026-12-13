/** "Fio do Flow": linha dourada que desce pelo centro e conecta as primeiras seções (só desktop). */
export function FlowLine({ className }: { className: string }) {
  return (
    <div
      className={`pointer-events-none absolute left-1/2 hidden w-[1.5px] -translate-x-1/2 lg:block ${className}`}
      aria-hidden="true"
    />
  );
}
