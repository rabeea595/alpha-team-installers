import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceData } from '@/src/data/services';
import { SmoothImage } from './SmoothImage';
import { MotionCard3D } from './MotionCard3D';

interface ServiceCardProps {
  service: ServiceData;
  index?: number;
  featured?: boolean;
}

export function ServiceCard({ service, index, featured = false }: ServiceCardProps) {
  const numLabel = typeof index === 'number' ? String(index + 1).padStart(2, '0') : undefined;

  return (
    <MotionCard3D className={featured ? 'md:col-span-2 flex' : 'flex'}>
      <article
        className={`group w-full bg-white border border-[#DCE4EE] rounded-xl overflow-hidden flex flex-col hover:border-[#365E84]/55 transition-colors ${
          featured ? 'lg:flex-row' : ''
        }`}
      >
        <Link
          to={service.path}
          className={`block overflow-hidden bg-[#E6EDF5] shrink-0 ${
            featured ? 'lg:w-1/2 aspect-[16/10] lg:aspect-auto' : 'aspect-[4/3]'
          }`}
        >
          <SmoothImage
            asset={service.heroImage}
            alt={service.heroAlt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="p-6 flex flex-col justify-between flex-1 gap-4">
          <div>
            <p className="text-xs font-mono-spec font-medium text-[#546375] mb-1.5">
              {numLabel ? `${numLabel}. ` : ''}
              {service.category}
            </p>
            <h3 className="text-xl font-bold text-[#162235] leading-snug">
              <Link to={service.path} className="hover:text-[#365E84] transition-colors">
                {service.shortTitle}
              </Link>
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#546375]">{service.hubSummary}</p>
          </div>

          <div className="pt-4 border-t border-[#DCE4EE] flex flex-wrap items-center justify-between gap-3">
            <Link
              to={service.path}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162235] hover:text-[#365E84] transition-colors whitespace-nowrap"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              to={`/contact-us/?service=${encodeURIComponent(service.shortTitle)}`}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors whitespace-nowrap shrink-0"
            >
              Request Estimate
            </Link>
          </div>
        </div>
      </article>
    </MotionCard3D>
  );
}
