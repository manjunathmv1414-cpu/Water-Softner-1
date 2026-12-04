/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { PageId } from './types';
import { PAGE_METADATA } from './data/siteData';
import { Navbar } from './components/Navbar';
import { SiteFooter } from './components/SiteFooter';
import { StickyBottomBar } from './components/StickyBottomBar';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = ['home', 'services', 'projects', 'about', 'faq', 'contact'];

function resolvePageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => resolvePageFromHash());
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  // Sync browser back/forward navigation with hash routes
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(resolvePageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document title and SEO meta tags dynamically per route
  useEffect(() => {
    const meta = PAGE_METADATA[currentPage];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  const navigate = useCallback((page: PageId, servicePrefill?: string) => {
    if (servicePrefill) {
      setPreselectedService(servicePrefill);
    }
    setCurrentPage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#EBF4DD] text-[#3B4953]">
      {/* Fixed Top Navigation Bar */}
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      {/* Main Content Area padded for fixed top header */}
      <main id="main-content" className="flex-1 pt-14 md:pt-16">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={navigate} />}
        {currentPage === 'projects' && <ProjectsPage onNavigate={navigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'faq' && <FaqPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage preselectedService={preselectedService} />}
      </main>

      {/* Quiet Corporate Footer */}
      <SiteFooter onNavigate={navigate} />

      {/* Sticky Bottom Quick-Action Bar */}
      <StickyBottomBar currentPage={currentPage} onNavigate={navigate} />
    </div>
  );
}
