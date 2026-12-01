import React from 'react';
import { FaqItem } from '../data/siteConfig';
import { ChevronDownIcon } from './Icons';

interface FaqListProps {
  eyebrow?: string;
  heading: string;
  items: FaqItem[];
}

export const FaqList: React.FC<FaqListProps> = ({
  eyebrow = 'Common Questions',
  heading,
  items,
}) => {
  return (
    <section className="py-14 sm:py-18 border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FFBF00] mb-2">
            {eyebrow}
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-xl bg-[#141418] border border-white/10 open:border-[#FFBF00]/35 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer select-none min-h-[56px]">
                <h3 className="font-heading font-semibold text-base sm:text-lg text-white leading-snug">
                  {item.question}
                </h3>
                <ChevronDownIcon className="faq-chevron w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-200" />
              </summary>
              <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-zinc-300 leading-relaxed border-t border-white/[0.06]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
