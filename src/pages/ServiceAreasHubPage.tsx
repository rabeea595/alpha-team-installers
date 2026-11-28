import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, CheckCircle2 } from 'lucide-react';
import { SITE_IMAGES } from '@/src/assets/images';
import { CITIES } from '@/src/data/cities';
import { SERVICES } from '@/src/data/services';
import { VERIFIED_REVIEWS } from '@/src/data/testimonials';
import { BUSINESS_INFO, FaqItem } from '@/src/data/business';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { ServiceAreaCard } from '@/src/components/ServiceAreaCard';
import { TestimonialCard } from '@/src/components/TestimonialCard';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';

const SERVICE_AREAS_FAQS: FaqItem[] = [
  {
    question: 'Do you charge a travel fee within your Portland metro service area?',
    answer:
      'Projects inside our primary ~35-mile radius from Aloha (including Portland, Beaverton, Hillsboro, Tigard, Lake Oswego, Tualatin, Wilsonville, West Linn, Happy Valley, and Oregon City) are quoted clearly upfront with any access or parking factors included in your written estimate.',
  },
  {
    question: 'Do you serve Cornelius, Woodburn, or Salem?',
    answer:
      'Yes, we take projects in Cornelius, Woodburn, and Salem depending on project scope and schedule. Call (503) 607-5440 or send your address and photos so we can confirm availability.',
  },
  {
    question: 'Are all five drywall services available in every city listed?',
    answer:
      'Yes. We provide drywall repair and installation, commercial metal stud framing, Level 4 and Level 5 finishing, remodel drywall, and water/fire damage restoration across every primary service-area city.',
  },
];

export function ServiceAreasHubPage() {
  const areaReviews = VERIFIED_REVIEWS.filter((r) => r.tags.includes('areas')).slice(0, 3);

  return (
    <>
      <SeoHead
        title="Drywall Service Areas | Aloha & Portland Metro | Alpha Team"
        description="Serving Aloha, Portland, Beaverton, Hillsboro, Tigard, Lake Oswego, Tualatin, Wilsonville, West Linn, Happy Valley & Oregon City."
        canonicalPath="/service-areas/"
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Drywall Service Areas Across the Portland Metro',
            url: `${BUSINESS_INFO.domain}/service-areas/`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Service Areas', path: '/service-areas/' },
          ]),
          buildFaqSchema(SERVICE_AREAS_FAQS),
        ]}
      />

      <HeroSection
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Service Areas' }]}
        kicker="35-Mile Radius Around Aloha"
        h1="Drywall Service Areas Across the Portland Metro"
        quickAnswer="From our shop at 4095 SW 173rd Ave in Aloha, Oregon, Alpha Team Installers & Finishers LLC serves homeowners, property managers, and commercial contractors across a roughly 35-mile radius in Washington, Multnomah, and Clackamas counties."
        image={SITE_IMAGES.remodelBasement}
        imageAlt="Completed basement remodel drywall installation serving Portland metro communities"
      />

      {/* 10 Primary Service Areas */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              10 Primary Cities Served
            </h2>
            <p className="mt-2 text-[#546375]">
              Select your city to view local drywall notes, neighborhoods served, common wall and
              ceiling issues, and project planning tips.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {CITIES.map((city) => (
              <ServiceAreaCard key={city.slug} city={city} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Service Areas + Travel Radius */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              Additional Areas by Availability Confirmation
            </h2>
            <p className="text-[#546375]">
              Our core daily routes stay within roughly 35 miles of Aloha. For neighboring and
              Willamette Valley communities listed below, please contact us to confirm schedule
              openings:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {BUSINESS_INFO.additionalServiceAreas.map((area) => (
                <MotionCard3D key={area.name} className="flex">
                  <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-5 space-y-2">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#162235]">
                      <MapPin className="w-4 h-4 text-[#365E84]" aria-hidden="true" />
                      <span>{area.name}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#546375]">{area.note}</p>
                  </div>
                </MotionCard3D>
              ))}
            </div>
          </div>

          <MotionCard3D className="lg:col-span-5 flex">
            <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 sm:p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#162235]">
                Five Services Available in Every City
              </h2>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-2 font-semibold text-[#162235] hover:text-[#365E84] transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#365E84] shrink-0" aria-hidden="true" />
                      <span>{service.shortTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#546375]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-relaxed text-[#546375] pt-3 border-t border-[#DCE4EE]">
                Dispatch address: {BUSINESS_INFO.fullAddress}. Emergency calls answered Sundays at{' '}
                <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[#365E84] underline">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </MotionCard3D>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#162235] mb-6">
            Verified Portland Metro Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areaReviews.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={SERVICE_AREAS_FAQS} />
        </div>
      </section>

      <EstimateCTA />
    </>
  );
}
