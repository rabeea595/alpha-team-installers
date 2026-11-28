import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { ProjectImageAsset } from '@/src/assets/images';
import { BUSINESS_INFO } from '@/src/data/business';
import { Breadcrumbs, BreadcrumbItem } from './Breadcrumbs';
import { SmoothImage } from './SmoothImage';

interface HeroSectionProps {
  breadcrumbs?: BreadcrumbItem[];
  kicker?: string;
  h1: string;
  quickAnswer: string;
  image?: ProjectImageAsset;
  imageAlt?: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  showCallButton?: boolean;
}

export function HeroSection({
  breadcrumbs,
  kicker,
  h1,
  quickAnswer,
  image,
  imageAlt,
  primaryCtaLabel = 'Request an Estimate',
  primaryCtaTo = '/contact-us/',
  showCallButton = true,
}: HeroSectionProps) {
  return (
    <section className="relative bg-hero-mist text-[#162235] border-b border-[#DCE4EE] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} variant="light" />}

        <div className={`grid grid-cols-1 ${image ? 'lg:grid-cols-12 lg:items-center' : ''} gap-10`}>
          {image && imageAlt && (
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE4EE] bg-white shadow-[0_20px_50px_-20px_rgba(22,34,53,0.22)]">
                <SmoothImage
                  asset={image}
                  alt={imageAlt}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          <div className={image ? 'lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center' : 'max-w-3xl'}>
            {kicker && <p className="text-xs font-mono-spec font-semibold text-[#365E84] mb-2.5">{kicker}</p>}
            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.1] text-[#162235]">
              {h1}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#546375] max-w-2xl">
              {quickAnswer}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to={primaryCtaTo}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors whitespace-nowrap"
              >
                {primaryCtaLabel}
              </Link>
              {showCallButton && (
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#162235] bg-white border border-[#DCE4EE] rounded-full hover:border-[#365E84] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#365E84]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
