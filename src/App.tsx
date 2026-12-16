import { useEffect, useState } from 'react';
import type { PageId } from './data/securityData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { TeamPage } from './pages/TeamPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'team',
  'careers',
  'contact',
  'privacy',
  'terms',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [contactMode, setContactMode] = useState<'quote' | 'contact'>('quote');
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [focusedServiceId, setFocusedServiceId] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (page !== 'services') {
      setFocusedServiceId(null);
    }
    if (page === 'contact') {
      setContactMode('contact');
    }
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestQuote = (serviceTitle?: string) => {
    setContactMode('quote');
    setPreselectedService(serviceTitle || '');
    setActivePage('contact');
    window.history.replaceState(null, '', '#contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (serviceId: string) => {
    setFocusedServiceId(serviceId);
    setActivePage('services');
    window.history.replaceState(null, '', '#services');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B132B]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onRequestQuote={() => handleRequestQuote()}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onRequestQuote={handleRequestQuote}
            onSelectService={handleSelectService}
          />
        )}
        {activePage === 'about' && (
          <AboutPage onNavigate={navigateTo} onRequestQuote={() => handleRequestQuote()} />
        )}
        {activePage === 'services' && (
          <ServicesPage
            focusedServiceId={focusedServiceId}
            onRequestQuote={(svc) => handleRequestQuote(svc)}
          />
        )}
        {activePage === 'team' && <TeamPage onNavigate={navigateTo} />}
        {activePage === 'careers' && <CareersPage />}
        {activePage === 'contact' && (
          <ContactPage initialMode={contactMode} preselectedService={preselectedService} />
        )}
        {(activePage === 'privacy' || activePage === 'terms') && (
          <LegalPage mode={activePage} onNavigate={navigateTo} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
