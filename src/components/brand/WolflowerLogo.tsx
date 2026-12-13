const BRAND_PATH = `${import.meta.env.BASE_URL}brand/`;

/** Símbolo (loba no globo) e nome da marca, para o cabeçalho. */
export function WolflowerLogo() {
  return (
    <span className="inline-flex items-center gap-[10px] select-none max-[359px]:gap-[8px]">
      <picture>
        <source
          srcSet={`${BRAND_PATH}wolflower-simbolo-negativo.svg`}
          media="(prefers-color-scheme: dark)"
        />
        <img
          src={`${BRAND_PATH}wolflower-simbolo.svg`}
          alt=""
          width={40}
          height={40}
          className="size-[34px] max-[359px]:size-[28px] sm:size-[40px]"
        />
      </picture>
      <span
        className="font-display inline-flex items-baseline text-[21px] max-[359px]:text-[17px] sm:text-[24px] md:text-[26px] font-semibold tracking-[-0.02em] leading-none whitespace-nowrap text-[var(--logo-base)]"
        aria-label="Wolflower"
      >
        <span>Wol</span>
        <span className="text-[var(--logo-flow)]">flow</span>
        <span>er</span>
      </span>
    </span>
  );
}
