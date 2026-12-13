import net from 'node:net';

const BLOCKED_HOSTS = new Set(['localhost', '0.0.0.0', '::', '::1']);
const BLOCKED_SUFFIXES = ['.local', '.internal'];

/** Faixas privadas e locais (RFC 1918, loopback e link-local, que inclui metadados de nuvem). */
function isPrivateIPv4(host: string): boolean {
  const [a, b] = host.split('.').map(Number);
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

function isPrivateIPv6(host: string): boolean {
  return /^(f[cd]|fe80|::ffff:)/.test(host);
}

function isBlockedHost(hostname: string): boolean {
  // A classe URL mantém os colchetes de endereços IPv6: "[::1]".
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  return (
    BLOCKED_HOSTS.has(host) ||
    BLOCKED_SUFFIXES.some((suffix) => host.endsWith(suffix)) ||
    (net.isIPv4(host) && isPrivateIPv4(host)) ||
    (net.isIPv6(host) && isPrivateIPv6(host))
  );
}

/** Aceita apenas HTTPS para endereços públicos. Retorna null se a URL não for segura. */
export function parseSafeWebhookUrl(rawUrl: string): URL | null {
  if (!URL.canParse(rawUrl)) return null;
  const url = new URL(rawUrl);
  return url.protocol === 'https:' && !isBlockedHost(url.hostname) ? url : null;
}
