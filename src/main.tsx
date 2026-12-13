import React from 'react';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import {LanguageProvider} from './i18n/LanguageContext';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  if (import.meta.env.PROD) {
    try {
      registerSW({
        immediate: true,
        onRegisterError(err) {
          console.warn('Service worker registration skipped:', err);
        },
      });
    } catch (err) {
      console.warn('Service worker initialization skipped:', err);
    }
  } else {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) =>
        Promise.all(
          registrations
            .filter((reg) => reg.active?.scriptURL.includes('dev-sw.js'))
            .map((reg) => reg.unregister()),
        ),
      )
      .catch(() => {});
  }
}

class RootErrorBoundary extends React.Component<
  {children: React.ReactNode},
  {errorMessage: string | null}
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {errorMessage: null};
  }

  static getDerivedStateFromError(error: unknown) {
    return {
      errorMessage: error instanceof Error ? error.message : 'Unexpected application error.',
    };
  }

  render() {
    if (this.state.errorMessage) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-slate-900">
          <div className="max-w-md rounded-xl border border-slate-200 bg-white p-6">
            <h1 className="font-display text-lg font-bold text-slate-900">
              Unable to load Ledgerwise
            </h1>
            <p className="mt-2 text-sm text-slate-600">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </RootErrorBoundary>,
);
