import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { FAQS } from '../data/siteData';
import { FaqItem, PageId } from '../types';
import { ScrollReveal } from '../components/ScrollReveal';
import { FaqAccordion } from '../components/FaqAccordion';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
}

type FaqCategory = 'All' | FaqItem['category'];

const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Installation',
  'Maintenance',
  'Resin Media',
  'Valve & Tank Repairs',
];

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#3B4953] text-white py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#C5DAC1] mb-3">
            Technical Support · Knowledge Base
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-[#EBF4DD]/85 max-w-2xl leading-relaxed">
            Straightforward engineering answers on grain capacity sizing, salt efficiency, cation
            exchange resin longevity, and control valve troubleshooting.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white border-b border-[#3B4953]/12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBF4DD] rounded-lg">
            {FAQ_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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

          <div className="relative w-full md:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-[#51626D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter questions..."
              aria-label="Filter frequently asked questions"
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#F5F9EE] border border-[#3B4953]/20 rounded-lg text-[#3B4953] placeholder:text-[#51626D] focus:outline-none focus:ring-2 focus:ring-[#5A7863] focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {filteredFaqs.length > 0 ? (
              <FaqAccordion
                key={`${selectedCategory}-${searchQuery}`}
                items={filteredFaqs}
                defaultOpenId={filteredFaqs[0].id}
              />
            ) : (
              <div className="bg-white rounded-xl border border-[#3B4953]/12 p-10 text-center">
                <p className="font-display text-lg font-bold text-[#3B4953] mb-2">
                  No matching technical questions found
                </p>
                <p className="text-sm text-[#51626D] mb-5">
                  Try clearing your search filter or send your water system question directly to our
                  engineering desk.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#5A7863] hover:bg-[#45604D] rounded-lg transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </ScrollReveal>

          {/* Direct Support Escalation Card */}
          <ScrollReveal className="mt-12">
            <div className="bg-white rounded-xl border border-[#3B4953]/12 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#3B4953] mb-2">
                  Still diagnosing a specific softener or hard water symptom?
                </h2>
                <p className="text-sm text-[#51626D] max-w-xl leading-relaxed">
                  Share your control valve model (Clack, Fleck, Autotrol, or Culligan) and symptoms
                  with our service desk for an accurate diagnostic recommendation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#5A7863] hover:bg-[#45604D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ask a Technician</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
