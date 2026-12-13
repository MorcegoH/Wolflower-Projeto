interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
}

/** Limita requisições por chave (ex.: IP) em uma janela deslizante, em memória. */
export function createRateLimiter({ windowMs, maxRequests }: RateLimiterOptions) {
  const hitsByKey = new Map<string, number[]>();

  const recentHits = (key: string, now: number) =>
    (hitsByKey.get(key) ?? []).filter((time) => now - time < windowMs);

  // Descarta quem parou de enviar, para o mapa não crescer indefinidamente.
  const removeInactiveKeys = () => {
    const now = Date.now();
    for (const key of hitsByKey.keys()) {
      if (recentHits(key, now).length === 0) hitsByKey.delete(key);
    }
  };
  setInterval(removeInactiveKeys, windowMs).unref();

  return function isRateLimited(key: string): boolean {
    const now = Date.now();
    const hits = recentHits(key, now);
    const isLimited = hits.length >= maxRequests;

    if (!isLimited) hits.push(now);
    hitsByKey.set(key, hits);
    return isLimited;
  };
}
