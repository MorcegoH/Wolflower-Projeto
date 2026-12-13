const PLACEHOLDER_PREFIXES = ['[PREENCHER:', '[PLACEHOLDER:'];

/** Indica se um texto do conteúdo ainda aguarda preenchimento antes da publicação. */
export function isPlaceholder(text: string): boolean {
  const trimmed = text.trim();
  return trimmed === '' || PLACEHOLDER_PREFIXES.some((prefix) => trimmed.startsWith(prefix));
}
