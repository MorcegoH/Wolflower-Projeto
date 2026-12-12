import React, { createContext, useContext, useEffect, useState } from 'react';
import { siteContent } from '../content/siteContent';

export type AppRoute =
  | '/'
  | '/solucoes'
  | '/treinamentos'
  | '/sobre'
  | '/diagnostico'
  | '/contato'
  | '/privacidade';

interface RouterContextValue {
  currentPath: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  currentPath: '/',
  navigate: () => {},
});

const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export function appHref(to: string): string {
  if (!to.startsWith('/')) return to;
  if (!BASE_PATH) return to;
  return to === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${to}`;
}

function normalizePath(pathname: string): string {
  let clean = pathname || '/';
  if (BASE_PATH && clean.startsWith(BASE_PATH)) {
    clean = clean.slice(BASE_PATH.length) || '/';
  }
  clean = clean.replace(/\/+$/, '');
  return clean || '/';
}

function updateSeoMetadata(pathname: string) {
  const seo = siteContent.seo[pathname] ?? siteContent.seo['/'];
  document.title = seo.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, value);
    }
  };

  setMeta('meta[name="description"]', 'content', seo.description);
  setMeta('meta[property="og:title"]', 'content', seo.title);
  setMeta('meta[property="og:description"]', 'content', seo.description);
  setMeta('meta[name="twitter:title"]', 'content', seo.title);
  setMeta('meta[name="twitter:description"]', 'content', seo.description);

  const canonicalUrl = `${window.location.origin}${BASE_PATH}${pathname}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);

  const existingCoursesSchema = document.getElementById('wolflower-schema-courses');
  if (pathname === '/treinamentos') {
    const courseItems = siteContent.courses.map((course, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Course',
        name: course.title,
        description: course.topics.join('. '),
        provider: {
          '@type': 'Organization',
          name: 'Wolflower Business Consulting',
        },
        educationalLevel: course.audience,
      },
    }));

    const script =
      existingCoursesSchema ||
      Object.assign(document.createElement('script'), {
        id: 'wolflower-schema-courses',
        type: 'application/ld+json',
      });

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Wolflower Academy - Treinamentos Corporativos',
      itemListElement: courseItems,
    });

    if (!existingCoursesSchema) {
      document.head.appendChild(script);
    }
  } else if (existingCoursesSchema) {
    existingCoursesSchema.remove();
  }
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  const scrollToHashOrTop = (hash: string) => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    updateSeoMetadata(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      scrollToHashOrTop(window.location.hash);
    };
    window.addEventListener('popstate', onPopState);
    if (window.location.hash) {
      scrollToHashOrTop(window.location.hash);
    }
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    const [rawPath, rawHash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const nextHash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${BASE_PATH}${nextPath}${nextHash}`;

    if (nextPath !== currentPath || window.location.hash !== nextHash) {
      window.history.pushState({}, '', fullUrl);
    }

    setCurrentPath(nextPath);
    scrollToHashOrTop(nextHash);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  return useContext(RouterContext);
}
