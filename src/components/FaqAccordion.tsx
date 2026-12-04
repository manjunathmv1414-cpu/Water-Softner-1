import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenId?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, defaultOpenId }) => {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId ?? (items.length > 0 ? items[0].id : null)
  );

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#3B4953]/12 border-y border-[#3B4953]/12 bg-white rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(59,73,83,0.04)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors duration-150">
            <h3>
              <button
                type="button"
                id={`faq-trigger-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left hover:bg-[#F5F9EE]/80 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5A7863] cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[#45604D] mb-1">
                    {item.category}
                  </span>
                  <span className="block text-base md:text-lg font-display font-semibold text-[#3B4953] leading-snug">
                    {item.question}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center border border-[#3B4953]/15 text-[#3B4953] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-[#EBF4DD] border-[#5A7863]/30' : 'bg-white'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${item.id}`}
              className={isOpen ? 'block' : 'hidden'}
            >
              <div className="px-6 pb-6 pt-1 text-[15px] md:text-base leading-relaxed text-[#51626D] max-w-3xl">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
