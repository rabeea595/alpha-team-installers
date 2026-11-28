import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, BookOpen } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '@/src/data/services';
import { CITIES } from '@/src/data/cities';
import { VERIFIED_REVIEWS } from '@/src/data/testimonials';
import { getBlogPostBySlug } from '@/src/data/blogPosts';
import { BUSINESS_INFO } from '@/src/data/business';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { TestimonialCard } from '@/src/components/TestimonialCard';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <NotFoundPage />;
  }

  const relevantReviews = VERIFIED_REVIEWS.filter((r) =>
    r.tags.includes(service.reviewTag),
  ).slice(0, 3);
  const relatedPosts = service.relatedBlogSlugs
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.shortTitle,
    serviceType: service.shortTitle,
    description: service.metaDescription,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: BUSINESS_INFO.legalName,
      telephone: '+1-503-607-5440',
      url: `${BUSINESS_INFO.domain}/`,
    },
    areaServed: 'Portland metropolitan area, Oregon',
    url: `${BUSINESS_INFO.domain}${service.path}`,
  };

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.metaDescription}
        canonicalPath={service.path}
        schemas={[
          serviceSchema,
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: service.shortTitle, path: service.path },
          ]),
          buildFaqSchema(service.faqs),
        ]}
      />

      <HeroSection
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services/' },
          { label: service.shortTitle },
        ]}
        kicker={service.category}
        h1={service.h1}
        quickAnswer={service.quickAnswer}
        image={service.heroImage}
        imageAlt={service.heroAlt}
        primaryCtaTo={`/contact-us/?service=${encodeURIComponent(service.shortTitle)}`}
      />

      {/* Intro & Service-Specific Technical Sections */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <p className="text-lg leading-relaxed text-[#162235] font-medium">
              {service.introParagraph}
            </p>

            {service.sections.map((section) => (
              <div key={section.heading} className="space-y-4 pt-6 border-t border-[#DCE4EE]">
                <h2 className="text-2xl font-extrabold text-[#162235]">{section.heading}</h2>
                {section.intro && (
                  <p className="text-base leading-relaxed text-[#546375]">{section.intro}</p>
                )}
                {section.paragraphs?.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#546375]">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 pt-1">
                    {section.bullets.map((b) => (
                      <li key={b.label} className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-4 h-4 text-[#365E84] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div className="text-[15px] leading-relaxed text-[#546375]">
                          <strong className="text-[#162235]">{b.label}:</strong> {b.text}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Sidebar: Pricing Factors, Materials, Related Guides */}
          <aside className="lg:col-span-4 space-y-6">
            <MotionCard3D>
              <div className="bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 space-y-4">
                <h2 className="text-lg font-extrabold text-[#162235]">
                  Pricing Factors &amp; Estimates
                </h2>
                <ul className="space-y-2.5 text-sm text-[#546375]">
                  {service.pricingFactors.map((factor) => (
                    <li key={factor} className="flex items-start gap-2">
                      <span className="text-[#365E84] font-bold">·</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs leading-relaxed text-[#546375] pt-3 border-t border-[#DCE4EE]">
                  {service.pricingExamplesNote}
                </p>
                <Link
                  to={`/contact-us/?service=${encodeURIComponent(service.shortTitle)}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors"
                >
                  Request Written Estimate
                </Link>
              </div>
            </MotionCard3D>

            <MotionCard3D>
              <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-[#162235]">
                  Materials &amp; Techniques
                </h2>
                <ul className="space-y-2 text-sm text-[#546375]">
                  {service.materialsAndTechniques.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionCard3D>

            {relatedPosts.length > 0 && (
              <MotionCard3D>
                <div className="bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono-spec font-semibold text-[#365E84]">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>Helpful Reading</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#162235]">Related Guides</h2>
                  <ul className="space-y-2.5">
                    {relatedPosts.map((post) => (
                      <li key={post.slug}>
                        <Link
                          to={post.path}
                          className="text-sm font-semibold text-[#162235] hover:text-[#365E84] transition-colors inline-flex items-start gap-1.5"
                        >
                          <ArrowRight className="w-4 h-4 shrink-0 mt-0.5 text-[#365E84]" aria-hidden="true" />
                          <span>{post.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionCard3D>
            )}
          </aside>
        </div>
      </section>

      {/* Benefits & Work Process */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235] mb-8">
              Key Benefits of Working With Alpha Team
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.benefits.map((benefit) => (
                <MotionCard3D key={benefit.title} className="flex">
                  <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-5">
                    <h3 className="text-base font-bold text-[#162235]">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#546375]">{benefit.detail}</p>
                  </div>
                </MotionCard3D>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235] mb-8">
              Our {service.shortTitle} Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {service.processSteps.map((ps, index) => (
                <MotionCard3D key={ps.step} className="flex">
                  <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-5 space-y-2">
                    <span className="text-xl font-mono-spec font-semibold text-[#365E84] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-base font-bold text-[#162235]">{ps.step}</h3>
                    <p className="text-sm leading-relaxed text-[#546375]">{ps.detail}</p>
                  </div>
                </MotionCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews + 10-City Areas We Serve Grid */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {relevantReviews.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold text-[#162235] mb-6">
                Verified Customer Reviews
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relevantReviews.map((review) => (
                  <TestimonialCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-extrabold text-[#162235] mb-3">
              Portland Metro Cities Where We Provide {service.shortTitle}
            </h2>
            <p className="text-[#546375] mb-6">
              Dispatching from Aloha within roughly a 35-mile service radius:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {CITIES.map((city) => (
                <Link
                  key={city.slug}
                  to={city.path}
                  className="flex items-center gap-2 px-4 py-3 bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl text-sm font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#365E84] shrink-0" aria-hidden="true" />
                  <span>{city.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-[#162235] mb-4">
              Other Services From Alpha Team
            </h2>
            <div className="flex flex-wrap gap-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#DCE4EE] rounded-full text-sm font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84] transition-colors"
                >
                  <span>{s.shortTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F3F6FA] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      <EstimateCTA preselectedService={service.shortTitle} />
    </>
  );
}
