import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, AlertCircle } from 'lucide-react';
import { getCityBySlug, CITIES } from '@/src/data/cities';
import { VERIFIED_REVIEWS } from '@/src/data/testimonials';
import { BUSINESS_INFO } from '@/src/data/business';
import {
  SeoHead,
  buildLocalBusinessSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { TestimonialCard } from '@/src/components/TestimonialCard';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';
import { NotFoundPage } from './NotFoundPage';

export function CityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const city = slug ? getCityBySlug(slug) : undefined;

  if (!city) {
    return <NotFoundPage />;
  }

  const cityReviews = VERIFIED_REVIEWS.filter((r) => r.tags.includes(city.reviewTag)).slice(0, 3);
  const nearbyCities = CITIES.filter((c) => c.slug !== city.slug).slice(0, 5);

  return (
    <>
      <SeoHead
        title={city.seoTitle}
        description={city.metaDescription}
        canonicalPath={city.path}
        schemas={[
          buildLocalBusinessSchema(`${city.name}, Oregon`),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Service Areas', path: '/service-areas/' },
            { name: city.name, path: city.path },
          ]),
          buildFaqSchema(city.faqs),
        ]}
      />

      <HeroSection
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Service Areas', to: '/service-areas/' },
          { label: city.name },
        ]}
        kicker={`Serving ${city.name} From Our Aloha Shop`}
        h1={city.h1}
        quickAnswer={city.quickAnswer}
        image={city.heroImage}
        imageAlt={city.heroAlt}
        primaryCtaTo={`/contact-us/?city=${encodeURIComponent(city.name)}`}
      />

      {/* City Intro + 5 Tailored Service Sections */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <p className="text-lg leading-relaxed text-[#162235] font-medium">
              {city.introParagraph}
            </p>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235] mb-6">
                Drywall Services We Provide in {city.name}
              </h2>
              <div className="space-y-6">
                {city.serviceSummaries.map((item) => (
                  <MotionCard3D key={item.serviceSlug}>
                    <div className="bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6">
                      <h3 className="text-xl font-bold text-[#162235]">{item.heading}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#546375]">
                        {item.description}
                      </p>
                      <div className="mt-4">
                        <Link
                          to={`/services/${item.serviceSlug}/`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235] transition-colors"
                        >
                          <span>Explore {item.serviceName}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </MotionCard3D>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Neighborhoods, Distance, Pricing Factors */}
          <aside className="lg:col-span-4 space-y-6">
            <MotionCard3D>
              <div className="bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono-spec font-semibold text-[#365E84]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{city.name}, Oregon Coverage</span>
                </div>
                <h2 className="text-lg font-extrabold text-[#162235]">
                  Neighborhoods &amp; Districts
                </h2>
                <p className="text-sm text-[#546375]">
                  Regularly serving areas including {city.neighborhoods.join(', ')}, and nearby
                  blocks.
                </p>
                <p className="text-xs leading-relaxed text-[#546375] pt-3 border-t border-[#DCE4EE]">
                  {city.distanceFromAloha}
                </p>
                <Link
                  to={`/contact-us/?city=${encodeURIComponent(city.name)}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors"
                >
                  Request {city.name} Estimate
                </Link>
              </div>
            </MotionCard3D>

            <MotionCard3D>
              <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-[#162235]">
                  Pricing Factors in {city.name}
                </h2>
                <ul className="space-y-2 text-sm text-[#546375]">
                  {city.pricingFactors.map((factor) => (
                    <li key={factor} className="flex items-start gap-2">
                      <span className="text-[#365E84] font-bold">·</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#546375] pt-2 border-t border-[#DCE4EE]">
                  Written estimates provided before work begins. Call {BUSINESS_INFO.phoneDisplay}.
                </p>
              </div>
            </MotionCard3D>
          </aside>
        </div>
      </section>

      {/* Local Context, Common Problems & Planning Tips */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              {city.localContextHeading}
            </h2>
            <p className="mt-2 text-[#546375] max-w-3xl">{city.localContextIntro}</p>
            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              {city.localPropertyHighlights.map((highlight) => (
                <MotionCard3D key={highlight.title} className="flex">
                  <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-6">
                    <h3 className="text-base font-bold text-[#162235]">{highlight.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#546375]">{highlight.detail}</p>
                  </div>
                </MotionCard3D>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <MotionCard3D className="flex">
              <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-7">
                <h2 className="text-xl font-bold text-[#162235] mb-4">
                  Common Drywall Problems in {city.name}
                </h2>
                <ul className="space-y-3 text-sm text-[#546375]">
                  {city.commonProblems.map((prob) => (
                    <li key={prob} className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{prob}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionCard3D>

            <MotionCard3D className="flex">
              <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-7">
                <h2 className="text-xl font-bold text-[#162235] mb-4">
                  Project Planning Tips for {city.name} Properties
                </h2>
                <ul className="space-y-3 text-sm text-[#546375]">
                  {city.planningTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionCard3D>
          </div>
        </div>
      </section>

      {/* City Reviews & Nearby Cities */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {cityReviews.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#162235] mb-6">
                Verified Portland Metro Customer Feedback
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cityReviews.map((review) => (
                  <TestimonialCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-xl font-extrabold text-[#162235] mb-4">
              Nearby Service Areas
            </h2>
            <div className="flex flex-wrap gap-3">
              {nearbyCities.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F3F6FA] border border-[#DCE4EE] rounded-full text-sm font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84] transition-colors"
                >
                  <span>{other.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
              <Link
                to="/service-areas/"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#DCE4EE] rounded-full text-sm font-semibold text-[#365E84] hover:border-[#365E84]"
              >
                <span>All 10 Primary Cities</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6FA] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={city.faqs} />
        </div>
      </section>

      <EstimateCTA
        heading={`Request a Drywall Estimate in ${city.name}`}
        preselectedCity={city.name}
      />
    </>
  );
}
