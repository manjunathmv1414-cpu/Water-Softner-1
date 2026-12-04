import React, { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { PageId } from '../types';

interface StickyBottomBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Quick actions and navigation bar"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#3B4953] text-[#EBF4DD] border-t border-[#90AB8B]/25 shadow-[0_-2px_10px_rgba(31,41,48,0.16)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 md:h-12 flex items-center justify-between gap-4">
        {/* Left: Quick navigation links on desktop, direct dispatch phone on mobile */}
        <div className="flex items-center gap-5 min-w-0">
          <a
            href="tel:+18005550194"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#EBF4DD] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBF4DD] rounded-sm"
          >
            <Phone className="w-3.5 h-3.5 text-[#90AB8B]" aria-hidden="true" />
            <span className="tabular-nums">(800) 555-0194</span>
          </a>

          <span className="hidden lg:inline text-[#90AB8B]/40" aria-hidden="true">
            |
          </span>

          <nav
            aria-label="Sticky Quick Links"
            className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#D5E3CE]"
          >
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'services' ? 'text-white underline underline-offset-4' : ''
              }`}
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'projects' ? 'text-white underline underline-offset-4' : ''
              }`}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'faq' ? 'text-white underline underline-offset-4' : ''
              }`}
            >
              Technical FAQ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'about' ? 'text-white underline underline-offset-4' : ''
              }`}
            >
              About Us
            </button>
          </nav>
        </div>

        {/* Right: Social links (desktop) + Back to Top + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 pr-2 border-r border-[#90AB8B]/25">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Water Softner on LinkedIn"
              className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D5E3CE] hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Water Softner on Facebook"
              className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D5E3CE] hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Water Softner on YouTube"
              className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D5E3CE] hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.5v-7l6.25 3.5-6.25 3.5z" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[#90AB8B]/35 text-[#EBF4DD] hover:bg-white/10 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBF4DD] ${
              showBackToTop ? 'opacity-100' : 'opacity-65 hover:opacity-100'
            }`}
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Top</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-semibold text-[#3B4953] bg-[#EBF4DD] hover:bg-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Schedule Assessment
          </button>
        </div>
      </div>
    </aside>
  );
};
