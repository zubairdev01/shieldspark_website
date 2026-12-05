import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageMeta } from './components/PageMeta';
import { Layout } from './components/layout/Layout';
import { PageLoader } from './components/ui';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage })),
);
const TeamPage = lazy(() =>
  import('./pages/TeamPage').then((mod) => ({ default: mod.TeamPage })),
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((mod) => ({ default: mod.EventsPage })),
);
const CollaborationsPage = lazy(() =>
  import('./pages/CollaborationsPage').then((mod) => ({ default: mod.CollaborationsPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage })),
);
const PrivacyNoticePage = lazy(() =>
  import('./pages/PrivacyNoticePage').then((mod) => ({ default: mod.PrivacyNoticePage })),
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((mod) => ({ default: mod.AdminPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
);

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <PageMeta />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="collaborations" element={<CollaborationsPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy" element={<PrivacyNoticePage />} />
              <Route path="admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
