import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  COMPANY_METRICS,
  FAQS,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from '../data/siteData';
import { PageId } from '../types';
import { HeroVideoCanvas } from '../components/HeroVideoCanvas';
import { ScrollReveal } from '../components/ScrollReveal';
import { ResilientImage } from '../components/ResilientImage';
import { TechnicalDiagram } from '../components/TechnicalDiagrams';
import { FaqAccordion } from '../components/FaqAccordion';

interface HomePageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredProjects = PROJECTS.slice(0, 2);
  const previewFaqs = FAQS.slice(0, 4);

  return (
    <div>
      {/* 1. Video-Background Hero Section */}
      <section
        aria-label="Hero"
        className="relative min-h-[600px] lg:min-h-[660px] flex items-center overflow-hidden"
      >
        <HeroVideoCanvas />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#C5DAC1] tracking-wide mb-4">
              Clean Water · WQA Certified Residential &amp; Commercial Service
            </p>
            <h1
              className="font-display font-bold text-white tracking-tight leading-[1.1] mb-6"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Clean Water, Engineered for Every Pipe and Fixture.
            </h1>
            <p className="text-base sm:text-lg text-[#EBF4DD]/90 leading-relaxed max-w-2xl mb-9">
              Water Softner designs, installs, and maintains commercial-grade ion-exchange systems.
              From new metered installations to 10% cross-linked resin media replacement and same-day
              control valve repairs, we keep your water consistently below 0.5 GPG.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#2A353D] bg-[#EBF4DD] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A353D] focus-visible:ring-[#EBF4DD]"
              >
                <span>Schedule Water Assessment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View Service Capabilities</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Quantitative Proof Strip */}
      <section
        aria-label="Verified Performance Metrics"
        className="bg-white border-b border-[#3B4953]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-[#3B4953]/12">
            {COMPANY_METRICS.map((metric, idx) => (
              <ScrollReveal
                key={metric.label}
                delay={idx * 0.05}
                className={idx > 0 ? 'lg:pl-8' : ''}
              >
                <p className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#3B4953] tabular-nums">
                  {metric.value}
                </p>
                <p className="font-display text-sm font-semibold text-[#45604D] mt-1.5">
                  {metric.label}
                </p>
                <p className="text-xs text-[#51626D] mt-1 leading-relaxed">{metric.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Card-Based Bento Grid: Core Capabilities */}
      <section id="capabilities" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#45604D] mb-2">Core Capabilities</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#3B4953] tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Full-Lifecycle Water Softening for Homes and Commercial Facilities
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B4953] hover:text-[#5A7863] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Technical Specifications</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </ScrollReveal>

          {/* Asymmetric 12-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {SERVICES.map((service, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <ScrollReveal key={service.id} delay={index * 0.06} className={spanClass}>
                  <article className="h-full bg-white rounded-xl border border-[#3B4953]/12 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
                    {/* Media Header */}
                    <div className="h-56 sm:h-64 w-full overflow-hidden border-b border-[#3B4953]/10 bg-[#F5F9EE]">
                      {service.imageSrc ? (
                        <ResilientImage
                          src={service.imageSrc}
                          alt={service.imageAlt || service.title}
                          fallbackTitle={service.title}
                          className="w-full h-full object-cover"
                        />
                      ) : service.diagramType ? (
                        <TechnicalDiagram type={service.diagramType} />
                      ) : null}
                    </div>

                    {/* Content Body */}
                    <div className="p-6 sm:p-7 flex flex-col flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#51626D] mb-2">
                        <span>{service.turnaround}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.warranty}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3B4953] tracking-tight mb-3">
                        {service.number}. {service.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#51626D] mb-6">
                        {service.summary}
                      </p>

                      <ul className="space-y-2 mb-7 text-sm text-[#3B4953]">
                        {service.deliverables.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#5A7863] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-5 border-t border-[#3B4953]/10 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onNavigate('services')}
                          className="text-sm font-semibold text-[#3B4953] hover:text-[#5A7863] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Technical Specs</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', service.title)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#5A7863] hover:bg-[#45604D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Request Service
                        </button>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Engineering Methodology / How We Work */}
      <section className="py-16 md:py-24 bg-[#F5F9EE] border-y border-[#3B4953]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#45604D] mb-2">Service Standard</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#3B4953] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Measured Water Chemistry Before Every Recommendation
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.05}>
                <div className="h-full bg-white rounded-xl border border-[#3B4953]/12 p-6">
                  <span className="font-mono-tech text-sm font-semibold text-[#5A7863] block mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#3B4953] mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#51626D]">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Claim-to-Proof Adjacency: Documented Projects & Attributable Testimonials */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#45604D] mb-2">Verified Field Results</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#3B4953] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Documented Hardness Reduction and Salt Efficiency
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B4953] hover:text-[#5A7863] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All 6 Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
            {featuredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.07}>
                <article className="h-full bg-white rounded-xl border border-[#3B4953]/12 overflow-hidden flex flex-col">
                  <div className="h-56 w-full border-b border-[#3B4953]/10 overflow-hidden bg-[#F5F9EE]">
                    {project.imageSrc ? (
                      <ResilientImage
                        src={project.imageSrc}
                        alt={project.imageAlt || project.title}
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : project.diagramType ? (
                      <TechnicalDiagram type={project.diagramType} />
                    ) : null}
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#51626D] mb-2">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#3B4953] mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#45604D] mb-4">
                      {project.outcomeHeadline}
                    </p>
                    <p className="text-sm text-[#51626D] leading-relaxed mb-6">
                      {project.solution}
                    </p>

                    {/* Clean Tabular Before / After Strip */}
                    <div className="mt-auto grid grid-cols-3 gap-4 pt-5 border-t border-[#3B4953]/12">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="text-xs text-[#51626D] mb-1">{m.label}</p>
                          <p className="font-mono-tech text-xs text-[#51626D] line-through opacity-75">
                            {m.before}
                          </p>
                          <p className="font-mono-tech text-sm font-semibold text-[#3B4953] mt-0.5">
                            {m.after}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Attributable Client Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.05}>
                <figure className="h-full bg-[#F5F9EE] rounded-xl border border-[#3B4953]/12 p-6 flex flex-col justify-between">
                  <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#3B4953] mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="pt-4 border-t border-[#3B4953]/10">
                    <p className="font-display text-sm font-bold text-[#3B4953]">{item.author}</p>
                    <p className="text-xs text-[#51626D] mt-0.5">
                      {item.role} · {item.organization}
                    </p>
                    <p className="text-xs font-medium text-[#45604D] mt-1">
                      {item.serviceContext}
                    </p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion Preview */}
      <section className="py-16 md:py-24 bg-[#F5F9EE] border-t border-[#3B4953]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-[#45604D] mb-2">Common Questions</p>
              <h2 className="font-display text-3xl font-bold text-[#3B4953] tracking-tight">
                Water Softening &amp; Maintenance FAQ
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B4953] hover:text-[#5A7863] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read All 10 Technical FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </ScrollReveal>

          <ScrollReveal>
            <FaqAccordion items={previewFaqs} defaultOpenId={previewFaqs[0].id} />
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Conversion Action Band */}
      <section className="py-16 md:py-20 bg-[#3B4953] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#C5DAC1] mb-2">
                Clean Water Starts With Accurate Diagnostics
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Need a New System, Resin Re-Bedding, or Valve Repair?
              </h2>
              <p className="text-sm sm:text-base text-[#EBF4DD]/85 mt-3 leading-relaxed">
                Schedule an on-site hardness titration and mechanical inspection with a certified
                Water Softner specialist. Clear written estimates before any work begins.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 text-sm sm:text-base font-semibold text-[#2A353D] bg-[#EBF4DD] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book On-Site Assessment
              </button>
              <a
                href="tel:+18005550194"
                className="px-5 py-3.5 text-sm sm:text-base font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                Call (800) 555-0194
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
