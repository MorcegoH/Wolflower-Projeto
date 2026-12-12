import React, { useEffect, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import {
  applyConsentScripts,
  ConsentPreferences,
  getStoredConsent,
} from './lib/analytics';
import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/theme';
import { ContatoPage } from './pages/ContatoPage';
import { DiagnosticoPage } from './pages/DiagnosticoPage';
import { HomePage } from './pages/HomePage';
import { PrivacidadePage } from './pages/PrivacidadePage';
import { SobrePage } from './pages/SobrePage';
import { SolucoesPage } from './pages/SolucoesPage';
import { TreinamentosPage } from './pages/TreinamentosPage';

const AppShell: React.FC = () => {
  const { currentPath } = useRouter();
  const [consent, setConsent] = useState<ConsentPreferences | null>(() => getStoredConsent());
  const [bannerVisible, setBannerVisible] = useState<boolean>(() => getStoredConsent() === null);

  useEffect(() => {
    applyConsentScripts(consent);
  }, [consent]);

  const isFocusedDiagnosisPage = currentPath === '/diagnostico';

  const renderPage = () => {
    switch (currentPath) {
      case '/solucoes':
        return <SolucoesPage />;
      case '/treinamentos':
        return <TreinamentosPage />;
      case '/sobre':
        return <SobrePage />;
      case '/diagnostico':
        return <DiagnosticoPage />;
      case '/contato':
        return <ContatoPage />;
      case '/privacidade':
        return <PrivacidadePage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-[var(--btn-surface-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--btn-surface-text)]"
      >
        Pular para o conteúdo principal
      </a>

      <Header focusedMode={isFocusedDiagnosisPage} />

      <main id="conteudo-principal" className="flex-1">
        {renderPage()}
      </main>

      <Footer onOpenCookiePreferences={() => setBannerVisible(true)} />

      <WhatsAppFloatingButton />

      <CookieBanner
        visible={bannerVisible}
        currentConsent={consent}
        onClose={(updated) => {
          setConsent(updated);
          setBannerVisible(false);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </ThemeProvider>
  );
}
