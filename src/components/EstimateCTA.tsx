import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';
import { BUSINESS_INFO } from '@/src/data/business';

interface EstimateCTAProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  preselectedService?: string;
  preselectedCity?: string;
}

export function EstimateCTA({
  heading = 'Request a Drywall Estimate',
  description = 'If you have a repair, remodel, or commercial framing project in Aloha or the Portland metro area, Julio Armando Navarro Hernandez and our crew are happy to talk it through and provide a written estimate.',
  buttonLabel = 'Request a Written Estimate',
  preselectedService,
  preselectedCity,
}: EstimateCTAProps) {
  const params = new URLSearchParams();
  if (preselectedService) params.set('service', preselectedService);
  if (preselectedCity) params.set('city', preselectedCity);
  const query = params.toString();
  const targetUrl = query ? `/contact-us/?${query}` : '/contact-us/';

  return (
    <section className="bg-[#365E84] text-white py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{heading}</h2>
            <p className="mt-3 text-base leading-relaxed text-[#E6EDF5] max-w-2xl">{description}</p>
            <p className="mt-4 text-sm text-[#D0DEEC]">
              {BUSINESS_INFO.legalName} · {BUSINESS_INFO.fullAddress} · {BUSINESS_INFO.hoursSummary} ·{' '}
              {BUSINESS_INFO.sundayHours}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              to={targetUrl}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold bg-white text-[#162235] rounded-full hover:bg-[#F3F6FA] transition-colors whitespace-nowrap"
            >
              {buttonLabel}
            </Link>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-white" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
