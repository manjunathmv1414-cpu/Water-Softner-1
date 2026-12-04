import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { PageId } from '../types';
import { ScrollReveal } from '../components/ScrollReveal';
import { ResilientImage } from '../components/ResilientImage';
import { TechnicalDiagram } from '../components/TechnicalDiagrams';

interface ServicesPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

type ServiceFilter = 'all' | 'installation' | 'maintenance' | 'resin-replacement' | 'valve-tank-repairs';

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');

  // Deterministic Water Softener Sizing Estimator state
  const [occupants, setOccupants] = useState<number>(4);
  const [hardnessGpg, setHardnessGpg] = useState<number>(18);
  const [ironPpm, setIronPpm] = useState<number>(0.5);

  const filteredServices = useMemo(() => {
    if (activeFilter === 'all') return SERVICES;
    return SERVICES.filter((s) => s.id === activeFilter);
  }, [activeFilter]);

  const sizingEstimate = useMemo(() => {
    // Standard WQA sizing math: 75 gal/person/day * (Hardness GPG + 4 * Iron ppm)
    const compensatedHardness = hardnessGpg + ironPpm * 4;
    const dailyGallons = occupants * 75;
    const dailyGrains = Math.round(dailyGallons * compensatedHardness);
    const sevenDayDemand = dailyGrains * 7;

    let recommendedCapacity = '32,000 Grains';
    let resinVolume = '1.0 cu. ft. (10% Cross-Linked)';
    let vesselSize = '9" × 48" FRP Mineral Tank';
    let cadence = 'Every 12 Months';

    if (sevenDayDemand > 85000) {
      recommendedCapacity = 'Twin Alternating 96,000+ Grains';
      resinVolume = '3.0+ cu. ft. Duplex Plant';
      vesselSize = 'Twin 14" × 65" Commercial Vessels';
      cadence = 'Quarterly Commercial Maintenance';
    } else if (sevenDayDemand > 56000) {
      recommendedCapacity = '64,000 – 80,000 Grains';
      resinVolume = '2.0 – 2.5 cu. ft. (10% Cross-Linked)';
      vesselSize = '12" × 52" or 13" × 54" FRP Tank';
      cadence = 'Every 6 Months';
    } else if (sevenDayDemand > 36000) {
      recommendedCapacity = '48,000 Grains';
      resinVolume = '1.5 cu. ft. (10% Cross-Linked)';
      vesselSize = '10" × 54" FRP Mineral Tank';
      cadence = 'Every 6 – 12 Months';
    }

    return {
      compensatedHardness: compensatedHardness.toFixed(1),
      dailyGallons,
      dailyGrains,
      sevenDayDemand,
      recommendedCapacity,
      resinVolume,
      vesselSize,
      cadence,
    };
  }, [occupants, hardnessGpg, ironPpm]);

  return (
    <div className="pb-16">
      {/* Page Header */}
      <section className="bg-[#3B4953] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#C5DAC1] mb-3">
            Water Softner · Technical Service Lines
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Installation, Routine Maintenance, Resin Replacement, and Valve Repairs
          </h1>
          <p className="text-base sm:text-lg text-[#EBF4DD]/85 max-w-2xl leading-relaxed">
            Every system we install or service is calibrated against measured grains per gallon
            (GPG), peak fixture demand, and NSF/ANSI 44 &amp; 61 material standards.
          </p>
        </div>
      </section>

      {/* Interactive Service Filter Bar */}
      <section className="bg-white border-b border-[#3B4953]/12 sticky top-14 md:top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto">
          <div className="inline-flex items-center gap-1 p-1 bg-[#EBF4DD] rounded-lg">
            {(
              [
                { id: 'all', label: 'All Services (4)' },
                { id: 'installation', label: '01. Installation' },
                { id: 'maintenance', label: '02. Maintenance' },
                { id: 'resin-replacement', label: '03. Resin Media' },
                { id: 'valve-tank-repairs', label: '04. Valve & Tank Repairs' },
              ] as { id: ServiceFilter; label: string }[]
            ).map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3B4953] text-white shadow-xs'
                      : 'text-[#3B4953] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredServices.map((service) => (
            <ScrollReveal key={service.id}>
              <article className="bg-white rounded-xl border border-[#3B4953]/12 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Media / Engineering Schematic */}
                <div className="lg:col-span-5 min-h-[260px] lg:min-h-full bg-[#F5F9EE] border-b lg:border-b-0 lg:border-r border-[#3B4953]/10">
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

                {/* Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#51626D] mb-2">
                    <span>{service.turnaround}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.warranty}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3B4953] tracking-tight mb-4">
                    {service.number}. {service.title}
                  </h2>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#51626D] mb-6">
                    {service.description}
                  </p>

                  {/* Scope of Work */}
                  <h3 className="font-display text-sm font-semibold text-[#3B4953] mb-3">
                    Included Service Deliverables
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#3B4953] mb-8">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#5A7863] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technical Specification Table */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#3B4953]/12 mb-7">
                    {service.specs.map((spec) => (
                      <div key={spec.label}>
                        <p className="text-xs text-[#51626D] mb-1">{spec.label}</p>
                        <p className="font-mono-tech text-xs sm:text-sm font-semibold text-[#3B4953]">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-[#51626D]">
                      Fixed written estimate provided after on-site titration.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', service.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#5A7863] hover:bg-[#45604D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Schedule {service.shortTitle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Interactive System Capacity & Grain Sizing Estimator */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-xl border border-[#3B4953]/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#45604D] mb-2">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>WQA Sizing Calculator</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3B4953] tracking-tight mb-3">
                  Estimate Your Water Softener Grain Capacity
                </h2>
                <p className="text-sm text-[#51626D] leading-relaxed mb-8">
                  Adjust household occupancy, incoming water hardness (GPG), and dissolved iron to
                  calculate weekly grain load and recommended mineral vessel size.
                </p>

                <div className="space-y-6">
                  {/* Occupants */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="calc-occupants" className="font-medium text-[#3B4953]">
                        Occupants / Daily Users
                      </label>
                      <span className="font-mono-tech font-semibold text-[#45604D]">
                        {occupants} {occupants === 1 ? 'Person' : 'People'}
                      </span>
                    </div>
                    <input
                      id="calc-occupants"
                      type="range"
                      min={1}
                      max={12}
                      step={1}
                      value={occupants}
                      onChange={(e) => setOccupants(Number(e.target.value))}
                      className="w-full accent-[#5A7863] cursor-pointer"
                    />
                  </div>

                  {/* Hardness GPG */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="calc-hardness" className="font-medium text-[#3B4953]">
                        Raw Water Hardness (GPG)
                      </label>
                      <span className="font-mono-tech font-semibold text-[#45604D]">
                        {hardnessGpg} GPG
                      </span>
                    </div>
                    <input
                      id="calc-hardness"
                      type="range"
                      min={5}
                      max={40}
                      step={1}
                      value={hardnessGpg}
                      onChange={(e) => setHardnessGpg(Number(e.target.value))}
                      className="w-full accent-[#5A7863] cursor-pointer"
                    />
                  </div>

                  {/* Ferrous Iron */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="calc-iron" className="font-medium text-[#3B4953]">
                        Dissolved Ferrous Iron (ppm)
                      </label>
                      <span className="font-mono-tech font-semibold text-[#45604D]">
                        {ironPpm.toFixed(1)} ppm
                      </span>
                    </div>
                    <input
                      id="calc-iron"
                      type="range"
                      min={0}
                      max={3}
                      step={0.5}
                      value={ironPpm}
                      onChange={(e) => setIronPpm(Number(e.target.value))}
                      className="w-full accent-[#5A7863] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Output Panel */}
              <div className="lg:col-span-6 bg-[#3B4953] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#C5DAC1] mb-2">
                    Recommended System Specification
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
                    {sizingEstimate.recommendedCapacity}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-white/15">
                    <div>
                      <dt className="text-xs text-[#C5DAC1]">Compensated Hardness</dt>
                      <dd className="font-mono-tech text-lg font-semibold mt-1">
                        {sizingEstimate.compensatedHardness} GPG
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#C5DAC1]">7-Day Regeneration Load</dt>
                      <dd className="font-mono-tech text-lg font-semibold mt-1">
                        {sizingEstimate.sevenDayDemand.toLocaleString()} gr
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#C5DAC1]">Resin Media Volume</dt>
                      <dd className="text-sm font-medium mt-1">{sizingEstimate.resinVolume}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#C5DAC1]">Mineral Vessel Sizing</dt>
                      <dd className="text-sm font-medium mt-1">{sizingEstimate.vesselSize}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#C5DAC1]">Suggested Service Plan</p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {sizingEstimate.cadence}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', 'Water Softener Installation')}
                    className="px-5 py-2.5 text-sm font-semibold text-[#2A353D] bg-[#EBF4DD] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Confirm With Free Test
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
