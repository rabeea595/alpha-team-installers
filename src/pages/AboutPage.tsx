import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '@/src/assets/images';
import { BUSINESS_INFO, FIVE_STEP_PROCESS, ABOUT_FAQS } from '@/src/data/business';
import { VERIFIED_REVIEWS } from '@/src/data/testimonials';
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

const WORK_STANDARDS = [
  {
    title: 'Proper Moisture & Substrate Checks',
    detail:
      'Before replacing water-damaged drywall, we confirm leaks are resolved and framing is dry. On older Portland homes, we verify plaster adhesion before choosing a patch method.',
  },
  {
    title: 'Correct Compound Drying & Sanding Care',
    detail:
      'We respect coat drying windows—especially in damp Oregon winters—and use dust-controlled sanding plus protective masking over floors, cabinets, and vents.',
  },
  {
    title: 'Honest Referral Boundaries',
    detail:
      'We do not perform mold remediation or asbestos/lead abatement. When hazardous materials or active mold are present, we refer homeowners to licensed specialists first.',
  },
  {
    title: 'Clean Handover & Final Walkthrough',
    detail:
      'Julio inspects finished walls and ceilings under room and raking light with you so any minor touch-ups happen before painters arrive.',
  },
];

export function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'About Us' },
  ];

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Alpha Team Installers & Finishers LLC',
    url: `${BUSINESS_INFO.domain}/about-us/`,
    mainEntity: buildLocalBusinessSchema(),
  };

  return (
    <>
      <SeoHead
        title="About Alpha Team Installers & Finishers | Aloha"
        description="Meet Julio Armando Navarro Hernandez and Alpha Team Installers & Finishers LLC in Aloha, Oregon. Residential, multi-family and commercial drywall contractor."
        canonicalPath="/about-us/"
        schemas={[
          aboutSchema,
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about-us/' },
          ]),
          buildFaqSchema(ABOUT_FAQS),
        ]}
      />

      <HeroSection
        breadcrumbs={breadcrumbs}
        kicker="Aloha, Oregon · Drywall & Metal Framing Specialist"
        h1="About Alpha Team Installers & Finishers"
        quickAnswer="Alpha Team Installers & Finishers LLC is a dedicated drywall and light-gauge metal stud framing contractor based in Aloha, Oregon, led by Julio Armando Navarro Hernandez. We serve residential homeowners, multi-family properties, and commercial projects across the Portland metro area."
        image={SITE_IMAGES.levelFiveFinish}
        imageAlt="Smooth Level 5 drywall finishing inside a daylight living space by Alpha Team"
      />

      {/* Company Location, Background & Owner Section */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              Focused Drywall Craft from Our Aloha Shop
            </h2>
            <p className="text-base leading-relaxed text-[#546375]">
              Operating from {BUSINESS_INFO.fullAddress} between Beaverton and Hillsboro, Alpha Team
              Installers &amp; Finishers LLC focuses exclusively on drywall and the light-gauge
              metal stud framing behind it. Specializing in one craft allows our crew to keep
              schedules predictable, seams invisible once painted, and job sites orderly.
            </p>
            <p className="text-base leading-relaxed text-[#546375]">
              Whether you need a single bathroom ceiling repaired after a plumbing leak, seamless
              Level 5 walls for a bright remodeling project, or metal stud framing and gypsum board
              for multi-family apartments and commercial offices, we bring consistent craftsmanship
              across roughly a 35-mile radius around Aloha.
            </p>

            <div className="pt-4 border-t border-[#DCE4EE]">
              <h3 className="text-xl font-bold text-[#162235]">
                Meet {BUSINESS_INFO.owner}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#546375]">
                {BUSINESS_INFO.owner} serves as owner and primary point of contact for every
                project. Customers work directly with Julio from the initial estimate through site
                walks, progress check-ins, and the final inspection—avoiding layers of sales reps
                who never visit the work site.
              </p>
            </div>
          </div>

          <MotionCard3D className="lg:col-span-5 flex">
            <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono-spec font-semibold text-[#365E84]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Licensing &amp; Public Listings</span>
              </div>
              <h3 className="text-lg font-bold text-[#162235]">
                Business Verification &amp; Credentials
              </h3>
              <ul className="space-y-3 text-sm text-[#546375]">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#162235]">Registered Address:</strong>{' '}
                    {BUSINESS_INFO.fullAddress}, USA
                  </span>
                </li>
                <li>
                  <strong className="text-[#162235]">Oregon CCB Status:</strong>{' '}
                  {BUSINESS_INFO.ccbPlaceholder}
                </li>
                <li>
                  <strong className="text-[#162235]">Coverage Status:</strong>{' '}
                  {BUSINESS_INFO.insurancePlaceholder}
                </li>
              </ul>
              <div className="pt-3 border-t border-[#DCE4EE] flex flex-wrap gap-4 text-sm font-semibold">
                <a
                  href={BUSINESS_INFO.bbbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#365E84] hover:text-[#162235]"
                >
                  <span>Better Business Bureau Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  to="/services/"
                  className="inline-flex items-center gap-1.5 text-[#162235] hover:text-[#365E84]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionCard3D>
        </div>
      </section>

      {/* Residential, Multi-Family & Commercial Experience */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              Residential, Multi-Family &amp; Commercial Experience
            </h2>
            <p className="mt-2 text-[#546375]">
              Practical workflows tailored to occupied homes, managed apartment communities, and
              active commercial job sites.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MotionCard3D className="flex">
              <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-6">
                <h3 className="text-lg font-bold text-[#162235]">Residential Homes</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#546375]">
                  Hole patching, utility cut-out repairs, turn-of-the-century plaster ceiling
                  repairs, basement build-outs, texture matching, and Level 5 smooth wall upgrades.
                </p>
              </div>
            </MotionCard3D>
            <MotionCard3D className="flex">
              <div className="w-full bg-[#162235] text-white rounded-xl p-6">
                <h3 className="text-lg font-bold text-white">Multi-Family Properties</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD6E2]">
                  Coordinated drywall turnarounds and large multi-building projects planned around
                  resident schedules to keep disruption minimal.
                </p>
              </div>
            </MotionCard3D>
            <MotionCard3D className="flex">
              <div className="w-full bg-[#365E84] text-white rounded-xl p-6">
                <h3 className="text-lg font-bold text-white">Commercial Build-Outs</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E6EDF5]">
                  Light-gauge steel stud walls, ceiling soffits, abuse-resistant corridors, and
                  rated partitions installed strictly per approved architectural plans.
                </p>
              </div>
            </MotionCard3D>
          </div>
        </div>
      </section>

      {/* How We Work + Work Standards */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235] mb-8">
              How Alpha Team Works on Every Job
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {FIVE_STEP_PROCESS.map((step) => (
                <MotionCard3D key={step.stepNumber} className="flex">
                  <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-5 space-y-2">
                    <span className="text-xl font-mono-spec font-semibold text-[#365E84] tabular-nums">
                      {step.stepNumber}
                    </span>
                    <h3 className="text-base font-bold text-[#162235]">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-[#546375]">{step.description}</p>
                  </div>
                </MotionCard3D>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235] mb-8">
              Our Work Standards
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WORK_STANDARDS.map((item) => (
                <MotionCard3D key={item.title} className="flex">
                  <div className="w-full flex items-start gap-3.5 bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-[#162235]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#546375]">{item.detail}</p>
                    </div>
                  </div>
                </MotionCard3D>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Verified Customer Testimonials */}
      <section id="reviews" className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              Verified Customer Reviews
            </h2>
            <p className="mt-2 text-[#546375]">
              All 12 verified customer reviews documented from Angi (May–June 2026) covering
              residential drywall installs, plaster ceiling repairs, mitigation closures, and
              multi-family projects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_REVIEWS.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={ABOUT_FAQS} />
        </div>
      </section>

      <EstimateCTA />
    </>
  );
}
