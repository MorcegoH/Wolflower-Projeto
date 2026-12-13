import { lazy, Suspense, useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { CookieBanner } from './components/layout/CookieBanner';
import { Footer } from './components/layout/Footer';
import { FocusedHeader, Header } from './components/layout/Header';
import { WhatsAppFloatingButton } from './components/layout/WhatsAppFloatingButton';
import { applyConsent, getStoredConsent, saveConsent } from './lib/analytics';
import type { ConsentChoices } from './lib/analytics';
import { RouterProvider, ScrollToLocation, useRouter } from './lib/router';
import type { AppRoute } from './lib/routes';
import { ThemeProvider } from './lib/theme';

// Cada página é baixada só quando visitada. O nome da pasta deve ser igual ao da rota: é assim
// que build-tools/staticPages.ts encontra o código a pré-carregar.
const PAGES: Record<AppRoute, ComponentType> = {
  '/': lazy(() => import('./pages/home/HomePage')),
  '/solucoes': lazy(() => import('./pages/solucoes/SolucoesPage')),
  '/treinamentos': lazy(() => import('./pages/treinamentos/TreinamentosPage')),
  '/sobre': lazy(() => import('./pages/sobre/SobrePage')),
  '/diagnostico': lazy(() => import('./pages/diagnostico/DiagnosticoPage')),
  '/contato': lazy(() => import('./pages/contato/ContatoPage')),
  '/privacidade': lazy(() => import('./pages/privacidade/PrivacidadePage')),
};

export function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ThemeProvider>
  );
}

function AppShell() {
  const { location } = useRouter();
  const [consent, setConsent] = useState(getStoredConsent);
  const [isCookieBannerOpen, setIsCookieBannerOpen] = useState(consent === null);

  useEffect(() => applyConsent(consent), [consent]);

  const handleSaveConsent = (choices: ConsentChoices) => {
    setConsent(saveConsent(choices));
    setIsCookieBannerOpen(false);
  };

  const Page = PAGES[location.route];

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[var(--btn-surface-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--btn-surface-text)]"
      >
        Pular para o conteúdo principal
      </a>

      {location.route === '/diagnostico' ? <FocusedHeader /> : <Header />}

      <main id="conteudo-principal" className="flex-1">
        <Suspense fallback={<div className="min-h-dvh" />}>
          <Page />
          <ScrollToLocation />
        </Suspense>
      </main>

      <Footer onOpenCookiePreferences={() => setIsCookieBannerOpen(true)} />
      <WhatsAppFloatingButton />
      {isCookieBannerOpen && <CookieBanner currentChoices={consent} onSave={handleSaveConsent} />}
    </div>
  );
}
