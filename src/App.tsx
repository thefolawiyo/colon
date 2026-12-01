import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailsPage } from './pages/BlogDetailsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, NotFoundPage } from './pages/LegalAndNotFoundPages';
import { ScrollProgressBar, usePageMotionEngine } from './components/MotionPrimitives';
import { CookieConsentBanner } from './components/CookieConsentBanner';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  usePageMotionEngine();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <BrowserRouter>
      <ScrollProgressBar />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage onNotify={notify} />} />
        <Route path="/about" element={<AboutPage onNotify={notify} />} />
        <Route path="/services" element={<ServicesPage onNotify={notify} />} />
        <Route path="/projects" element={<ProjectsPage onNotify={notify} />} />
        <Route path="/project-details" element={<ProjectDetailsPage onNotify={notify} />} />
        <Route path="/blog" element={<BlogPage onNotify={notify} />} />
        <Route path="/news" element={<BlogPage onNotify={notify} />} />
        <Route path="/blog-details" element={<BlogDetailsPage onNotify={notify} />} />
        <Route path="/contact" element={<ContactPage onNotify={notify} />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage onNotify={notify} />} />
        <Route path="/404" element={<NotFoundPage onNotify={notify} />} />
        <Route path="*" element={<NotFoundPage onNotify={notify} />} />
      </Routes>

      <CookieConsentBanner onNotify={notify} />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{toast}</span>
        </div>
      )}
    </BrowserRouter>
  );
};
