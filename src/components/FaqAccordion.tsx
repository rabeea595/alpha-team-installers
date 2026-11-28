import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '@/src/data/business';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  intro?: string;
}

export function FaqAccordion({ items, heading = 'Frequently Asked Questions', intro }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">{heading}</h2>
        {intro && <p className="mt-2 text-[#546375] max-w-2xl">{intro}</p>}
      </div>
      <div className="divide-y divide-[#DCE4EE] border border-[#DCE4EE] rounded-xl overflow-hidden bg-white">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#162235] hover:bg-[#F3F6FA] transition-colors focus-visible:outline-2 focus-visible:outline-[#365E84]"
              >
                <span>{faq.question}</span>
                <span
                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded-md border border-[#DCE4EE] text-[#365E84]"
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-[15px] leading-relaxed text-[#546375]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
