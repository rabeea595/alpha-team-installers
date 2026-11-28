import { ArrowUp, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '@/src/data/business';
import { useShowBackToTop } from '@/src/hooks/useScrollTop';

export function FloatingActions() {
  const showTop = useShowBackToTop(420);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-white text-[#162235] border border-[#DCE4EE] shadow-lg flex items-center justify-center hover:bg-[#F3F6FA] transition-colors focus-visible:outline-2 focus-visible:outline-[#365E84]"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={`Call Alpha Team at ${BUSINESS_INFO.phoneDisplay}`}
        className="h-11 px-4 rounded-full bg-[#365E84] text-white font-semibold text-sm shadow-lg inline-flex items-center gap-2 hover:bg-[#284A6B] transition-colors whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{BUSINESS_INFO.phoneDisplay}</span>
        <span className="sm:hidden">Call</span>
      </a>
    </div>
  );
}
