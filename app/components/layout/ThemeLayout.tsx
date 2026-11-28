import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useUser } from '@salla.sa/twilight-theme-engine/hooks/useUser';
import { Header } from './Header';
import { Footer } from './Footer';

const SallaLoginModal = lazy(() =>
  import('@salla.sa/twilight-components-react/login-modal').then((m) => ({
    default: m.SallaLoginModal,
  }))
);
const SallaScopes = lazy(() =>
  import('@salla.sa/twilight-components-react/scopes').then((m) => ({
    default: m.SallaScopes,
  }))
);
const SallaOfferModal = lazy(() =>
  import('@salla.sa/twilight-components-react/offer-modal').then((m) => ({
    default: m.SallaOfferModal,
  }))
);
const SallaLocalizationModal = lazy(() =>
  import('@salla.sa/twilight-components-react/localization-modal').then((m) => ({
    default: m.SallaLocalizationModal,
  }))
);

export interface ThemeLayoutProps {
  children: ReactNode;
}

function readSettingValue(raw: unknown): string {
  const first = Array.isArray(raw) ? raw[0] : raw;
  if (typeof first === 'string') return first;
  if (first && typeof first === 'object' && 'value' in first) {
    return String((first as { value?: unknown }).value ?? '');
  }
  return '';
}

function GlobalModals() {
  const { store, currency } = useTwilight();
  const { locale } = useTranslation();
  const { isLoggedIn } = useUser();

  const showLocalization =
    !!store?.settings?.is_multilingual || !!store?.settings?.currencies_enabled;

  return (
    <>
      <Suspense fallback={null}>
        <SallaOfferModal />
      </Suspense>
      {showLocalization && (
        <Suspense fallback={null}>
          <SallaLocalizationModal
            language={locale}
            currency={currency?.code || 'SAR'}
            suppressHydrationWarning
          />
        </Suspense>
      )}
      {!isLoggedIn && (
        <Suspense fallback={null}>
          <SallaLoginModal
            isEmailAllowed={store?.settings?.auth?.email_allowed}
            isMobileAllowed={store?.settings?.auth?.mobile_allowed}
            suppressHydrationWarning
          />
        </Suspense>
      )}
      {store?.scope && (
        <Suspense fallback={null}>
          <SallaScopes
            selection={store?.scope?.display_as === 'popup' ? 'mandatory' : 'optional'}
            suppressHydrationWarning
          />
        </Suspense>
      )}
    </>
  );
}

export function ThemeLayout({ children }: ThemeLayoutProps) {
  const { theme } = useTwilight();
  const [navOpen, setNavOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  const surfaceMode = readSettingValue(theme?.settings?.surface_mode) || 'light';
  const isDark = surfaceMode === 'dark';

  return (
    <>
      <div
        className={`app-inner flex flex-col min-h-screen ${isDark ? 'surface-dark dark' : ''}`}
        suppressHydrationWarning
      >
        <Header navOpen={navOpen} onNavOpenChange={setNavOpen} isDark={isDark} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
      <GlobalModals />
    </>
  );
}
