import { MotionConfig } from 'motion/react';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LogoMark } from './components/Logo';
import { ContentProvider } from './hooks/usePortfolio';
import { LanguageProvider, useLang } from './i18n/LanguageContext';
import Home from './pages/Home';

const AdminApp = lazy(() => import('./pages/admin/AdminApp'));

function NotFound() {
  const { t } = useLang();
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <LogoMark className="mx-auto h-16 w-16 text-white" />
        <h1 className="mt-6 font-display text-4xl font-bold">404</h1>
        <p className="mt-2 text-soft">{t('not_found')}</p>
        <Link to="/" className="btn-lime mt-8">{t('go_home')}</Link>
      </div>
    </main>
  );
}

const Spinner = () => <div className="grid min-h-screen place-items-center"><LogoMark className="h-14 w-14 animate-pulse text-white" /></div>;

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <BrowserRouter>
            <Suspense fallback={<Spinner />}>
              <Routes>
                <Route path="/" element={<ContentProvider><Home /></ContentProvider>} />
                <Route path="/admin/*" element={<AdminApp />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </LanguageProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
