import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageId } from '../types';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#2A353D] text-[#D5E3CE] border-t border-[#90AB8B]/20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-display text-xl font-bold text-white tracking-tight">
                Water Softner
              </p>
              <p className="text-sm text-[#90AB8B] font-medium mt-1">
                Clean Water · Engineered Residential &amp; Commercial Softening
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#D5E3CE]/85 max-w-sm">
              Certified water softener installation, scheduled preventative maintenance, 10%
              cross-linked cation resin media replacement, and OEM control valve or mineral tank
              repairs.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Water Softner on LinkedIn"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-[#EBF4DD] hover:bg-[#5A7863] hover:border-[#5A7863] transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Water Softner on Facebook"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-[#EBF4DD] hover:bg-[#5A7863] hover:border-[#5A7863] transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Water Softner on X"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-[#EBF4DD] hover:bg-[#5A7863] hover:border-[#5A7863] transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Water Softner on YouTube"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-[#EBF4DD] hover:bg-[#5A7863] hover:border-[#5A7863] transition-colors duration-150"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.5v-7l6.25 3.5-6.25 3.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Company</h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'services', label: 'Services' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'about', label: 'About Us' },
                  { id: 'faq', label: 'Technical FAQ' },
                  { id: 'contact', label: 'Book Service' },
                ] as { id: PageId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-[#D5E3CE]/85 hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Treatment Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                'Water Softener Installation',
                'Routine Maintenance Programs',
                'Resin Media Replacement',
                'Control Valve & Tank Repairs',
                'Commercial Duplex Engineering',
              ].map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-[#D5E3CE]/85 hover:text-white transition-colors duration-150 text-left cursor-pointer"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Dispatch & Operations */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">
              Service Dispatch
            </h2>
            <ul className="space-y-3 text-sm text-[#D5E3CE]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#90AB8B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <a href="tel:+18005550194" className="text-white font-medium hover:underline tabular-nums">
                    (800) 555-0194
                  </a>
                  <p className="text-xs text-[#D5E3CE]/70 mt-0.5">
                    Mon–Fri 7:00 AM – 7:00 PM · Sat 8:00 AM – 2:00 PM
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#90AB8B] shrink-0 mt-0.5" aria-hidden="true" />
                <a href="mailto:service@watersoftner.com" className="hover:text-white transition-colors">
                  service@watersoftner.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#90AB8B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>4180 Rivergate Parkway, Suite 210, Portland, OR 97203</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D5E3CE]/70">
          <p>© {new Date().getFullYear()} Water Softner Corp. All rights reserved.</p>
          <p>WQA Certified Water Specialists · NSF/ANSI 44 &amp; 61 Compliant Media</p>
        </div>
      </div>
    </footer>
  );
};
