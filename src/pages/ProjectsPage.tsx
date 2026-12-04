import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import { PageId, ProjectCaseStudy } from '../types';
import { ScrollReveal } from '../components/ScrollReveal';
import { ResilientImage } from '../components/ResilientImage';
import { TechnicalDiagram } from '../components/TechnicalDiagrams';

interface ProjectsPageProps {
  onNavigate: (page: PageId, preselectService?: string) => void;
}

type CategoryFilter = 'All' | ProjectCaseStudy['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Installation',
  'Resin Re-Bedding',
  'Valve & Tank Repair',
  'Commercial',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0].id);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#3B4953] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#C5DAC1] mb-3">
            Case Studies · Verified Engineering Outcomes
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Documented Installations, Re-Bedding, and Repairs
          </h1>
          <p className="text-base sm:text-lg text-[#EBF4DD]/85 max-w-2xl leading-relaxed">
            Every residential estate and commercial facility project is verified with before-and-after
            hardness titrations, dynamic pressure readings, and salt-efficiency logs.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-[#3B4953]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBF4DD] rounded-lg">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3B4953] text-white shadow-xs'
                      : 'text-[#3B4953] hover:bg-white/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs sm:text-sm text-[#51626D] tabular-nums">
            Showing {filteredProjects.length} of {PROJECTS.length} documented projects
          </p>
        </div>
      </section>

      {/* Card Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => {
              const isExpanded = expandedId === project.id;
              return (
                <ScrollReveal key={project.id} delay={index * 0.05}>
                  <article className="h-full bg-white rounded-xl border border-[#3B4953]/12 overflow-hidden flex flex-col">
                    <div className="h-60 w-full bg-[#F5F9EE] border-b border-[#3B4953]/10 overflow-hidden">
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
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#3B4953] leading-snug mb-2">
                        {project.title}
                      </h2>
                      <p className="text-xs font-medium text-[#51626D] mb-3">
                        Client: {project.client}
                      </p>
                      <p className="text-sm font-semibold text-[#45604D] mb-5">
                        {project.outcomeHeadline}
                      </p>

                      {/* Quantified Before/After Grid */}
                      <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#3B4953]/12 mb-5">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="text-xs text-[#51626D] mb-1">{metric.label}</p>
                            <p className="font-mono-tech text-xs text-[#51626D] line-through opacity-75">
                              {metric.before}
                            </p>
                            <p className="font-mono-tech text-sm font-semibold text-[#3B4953] mt-0.5">
                              {metric.after}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Expandable Field Report */}
                      {isExpanded && (
                        <div className="space-y-3 mb-5 text-sm leading-relaxed text-[#51626D] bg-[#F5F9EE] p-4 rounded-lg">
                          <div>
                            <p className="font-display text-xs font-semibold text-[#3B4953] mb-1">
                              Site Challenge
                            </p>
                            <p>{project.challenge}</p>
                          </div>
                          <div>
                            <p className="font-display text-xs font-semibold text-[#3B4953] mb-1">
                              Engineered Resolution
                            </p>
                            <p>{project.solution}</p>
                          </div>
                        </div>
                      )}

                      <div className="mt-auto pt-2 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((curr) => (curr === project.id ? null : project.id))
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B4953] hover:text-[#5A7863] transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Field Report' : 'Read Field Report'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onNavigate('contact', project.category)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#45604D] hover:text-[#3B4953] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Request Similar Scope</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
    </div>
  );
};
