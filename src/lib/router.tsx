import { createContext, startTransition, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { scrollToSection } from './motion';
import { isAppRoute } from './routes';
import type { AppRoute } from './routes';
import { updateSeoMetadata } from './seo';

interface AppLocation {
  route: AppRoute;
  /** Id da seção de destino, sem o "#". */
  hash: string;
}

interface RouterContextValue {
  location: AppLocation;
  navigate: (to: string) => void;
}

/** Caminho em que o site está hospedado, sem barra final. Vazio quando está na raiz do domínio. */
const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

const RouterContext = createContext<RouterContextValue>({
  location: { route: '/', hash: '' },
  navigate: () => {},
});

/** Converte um caminho interno ("/contato") no endereço real, considerando o caminho base. */
export function appHref(to: string): string {
  return `${BASE_PATH}${to}`;
}

function stripBasePath(pathname: string): string {
  const isUnderBase = pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`);
  return isUnderBase ? pathname.slice(BASE_PATH.length) : pathname;
}

/** Endereços desconhecidos levam à página inicial. */
function resolveRoute(path: string): AppRoute {
  const clean = path.replace(/\/+$/, '') || '/';
  return isAppRoute(clean) ? clean : '/';
}

function readBrowserLocation(): AppLocation {
  const { pathname, hash } = window.location;
  return { route: resolveRoute(stripBasePath(pathname)), hash: hash.slice(1) };
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(readBrowserLocation);

  useEffect(() => {
    updateSeoMetadata(location.route, `${window.location.origin}${appHref(location.route)}`);
  }, [location.route]);

  // A transição mantém a página atual visível enquanto o código da próxima é baixado.
  const updateLocation = (next: AppLocation) => startTransition(() => setLocation(next));

  useEffect(() => {
    const onPopState = () => updateLocation(readBrowserLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    const [path = '/', hash = ''] = to.split('#');
    const route = resolveRoute(path);
    const url = appHref(hash ? `${route}#${hash}` : route);

    if (url !== window.location.pathname + window.location.hash) {
      window.history.pushState({}, '', url);
    }
    updateLocation({ route, hash });
  };

  return <RouterContext value={{ location, navigate }}>{children}</RouterContext>;
}

export function useRouter() {
  return useContext(RouterContext);
}

/**
 * Posiciona a rolagem a cada navegação. Deve ficar dentro do mesmo <Suspense> da página,
 * para agir somente depois que a seção de destino existir no documento.
 */
export function ScrollToLocation() {
  const { location } = useRouter();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const isInitialLoad = isFirstRender.current;
    isFirstRender.current = false;

    if (location.hash && scrollToSection(location.hash)) return;
    // Na carga inicial, o próprio navegador restaura a posição de rolagem.
    if (!isInitialLoad) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return null;
}
