import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ASSETS, COMPANY_METRICS, TEAM_MEMBERS, TESTIMONIALS } from '../data/siteData';
import { PageId } from '../types';
import { ScrollReveal } from '../components/ScrollReveal';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const STANDARDS = [
  {
    title: 'Repair Before Replace',
    detail:
      'If a fiberglass vessel and digital control head are structurally sound, we recommend resin re-bedding or OEM piston rebuilds instead of pushing unnecessary full-system replacements.',
  },
  {
    title: 'NSF/ANSI 44 & 61 Certified Media',
    detail:
      'We install exclusively 10% cross-linked cation exchange resin and washed quartz gravel underbeds certified for potable drinking water contact and long-term chlorine resistance.',
  },
  {
    title: 'Documented Water Chemistry',
    detail:
      'Every technician carries digital TDS meters, drop-count EDTA hardness titration kits, and chlorine/iron photometers so sizing and post-service verification rely on measurements, never guesswork.',
  },
  {
    title: 'Code-Compliant Mechanical Plumbing',
    detail:
      'All manifold tie-ins use lead-free brass full-port isolation bypasses, rigid pipe strapping, upstream/downstream pressure test ports, and compliant drain air gaps.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#3B4953] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#C5DAC1] mb-3">
            About Water Softner · Founded 2009
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Built Around One Engineering Promise: Clean Water That Protects Your Infrastructure
          </h1>
          <p className="text-base sm:text-lg text-[#EBF4DD]/85 max-w-2xl leading-relaxed">
            Water Softner is a dedicated residential and commercial ion-exchange specialist. We
            focus strictly on water softening installation, preventative maintenance, resin media
            replacement, and control valve or tank repairs—never generic plumbing side jobs.
          </p>
        </div>
      </section>

      {/* Editorial Story + Balanced 2-Column Photo Split */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 bg-white rounded-xl border border-[#3B4953]/12 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-[#45604D] mb-2">Our Practice</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3B4953] tracking-tight mb-5">
                    Specialist Water Treatment Without Sales Pressure
                  </h2>
                  <div className="space-y-4 text-[15px] leading-relaxed text-[#51626D]">
                    <p>
                      Since 2009, homeowners, facility engineers, and hospitality managers have
                      relied on Water Softner to solve stubborn calcium scale, iron staining, and
                      premature water-heater failure. Hard water silently reduces boiler heat
                      transfer efficiency by up to 24% and shortens appliance lifespans by years.
                    </p>
                    <p>
                      Unlike commission-driven door-to-door dealers who push proprietary sealed
                      units that cannot be serviced later, we install and service open-platform,
                      industry-standard valves (Clack, Fleck, and Autotrol) using stocked OEM parts
                      and NSF-certified 10% cross-linked resin media.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#3B4953]/12 grid grid-cols-2 gap-6">
                  {COMPANY_METRICS.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono-tech text-2xl font-semibold text-[#3B4953] tabular-nums">
                        {metric.value}
                      </p>
                      <p className="text-xs font-semibold text-[#45604D] mt-1">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#3B4953]/12 bg-[#F5F9EE] min-h-[300px]">
                <ResilientImage
                  src={ASSETS.waterClarity}
                  alt="Crystal-clear softened water pouring cleanly from a stainless kitchen tap into a clear glass"
                  fallbackTitle="Clean Water Standard"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Operating Standards */}
      <section className="py-14 md:py-20 bg-[#F5F9EE] border-y border-[#3B4953]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#45604D] mb-2">Engineering Principles</p>
            <h2 className="font-display text-3xl font-bold text-[#3B4953] tracking-tight">
              How We Uphold Our Clean Water Standard
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STANDARDS.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.05}>
                <div className="h-full bg-white rounded-xl border border-[#3B4953]/12 p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 text-[#5A7863] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#3B4953] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#51626D]">{item.detail}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certified Leadership & Specialists */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#45604D] mb-2">Technical Leadership</p>
            <h2 className="font-display text-3xl font-bold text-[#3B4953] tracking-tight">
              Certified Water Specialists Behind Every Dispatch
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {TEAM_MEMBERS.map((member, idx) => {
              const initials = member.name
                .split(' ')
                .slice(0, 2)
                .map((n) => n[0])
                .join('');
              return (
                <ScrollReveal key={member.id} delay={idx * 0.05}>
                  <article className="h-full bg-white rounded-xl border border-[#3B4953]/12 p-6 sm:p-7 flex flex-col">
                    <div className="flex items-center gap-4 mb-5">
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-lg bg-[#3B4953] text-[#EBF4DD] font-display font-bold text-base flex items-center justify-center shrink-0"
                      >
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-[#3B4953] truncate">
                          {member.name}
                        </h3>
                        <p className="text-xs font-medium text-[#45604D] truncate">{member.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#51626D] mb-3">{member.credential}</p>
                    <p className="text-sm leading-relaxed text-[#51626D] mb-5">{member.bio}</p>
                    <p className="mt-auto pt-4 border-t border-[#3B4953]/10 text-xs font-medium text-[#3B4953]">
                      Specialty: {member.experience}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Client Proof */}
          <ScrollReveal className="bg-[#3B4953] text-white rounded-xl p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium text-[#C5DAC1] mb-3">
                  Client Perspective · {TESTIMONIALS[0].serviceContext}
                </p>
                <blockquote className="font-display text-xl sm:text-2xl font-medium leading-relaxed text-white mb-4">
                  &ldquo;{TESTIMONIALS[0].quote}&rdquo;
                </blockquote>
                <p className="text-sm text-[#EBF4DD]">
                  <span className="font-semibold">{TESTIMONIALS[0].author}</span> —{' '}
                  {TESTIMONIALS[0].role}, {TESTIMONIALS[0].organization}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#2A353D] bg-[#EBF4DD] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Speak With an Engineer</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
