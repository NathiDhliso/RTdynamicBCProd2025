import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import BackgroundAnimation from '@/components/BackgroundAnimation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileCtaBar from '@/components/MobileCtaBar';
import ScrollManager from '@/components/ScrollManager';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import ContactPage from '@/pages/ContactPage';
import QuestionnairePage from '@/pages/QuestionnairePage';
import NotFoundPage from '@/pages/NotFoundPage';
import DebugPanel from '@/components/DebugPanel';

const Pages: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <main id="content" key={pathname} tabIndex={-1} className="flex-1">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/questionnaire" element={<QuestionnairePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
};

function App() {
  return (
    <Router>
      <BackgroundAnimation />
      <div className="flex min-h-screen flex-col">
        <a
          href="#content"
          className="btn absolute left-4 top-3 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <Pages />
        <Footer />
        <MobileCtaBar />
      </div>
      <ScrollManager />
      {(import.meta.env.DEV || import.meta.env.VITE_SHOW_DEBUG_PANEL === 'true') && <DebugPanel />}
    </Router>
  );
}

export default App;
