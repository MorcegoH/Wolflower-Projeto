/** Acesso ao localStorage tolerante a navegação privada, em que a leitura ou a escrita pode falhar. */

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Sem armazenamento disponível, a preferência vale só para a visita atual.
  }
}
