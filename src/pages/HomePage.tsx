import { Link } from 'react-router-dom';
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Building2,
  Clock,
  Compass,
} from 'lucide-react';
import { SITE_IMAGES } from '@/src/assets/images';
import { BUSINESS_INFO, FIVE_STEP_PROCESS, HOME_FAQS } from '@/src/data/business';
import { SERVICES } from '@/src/data/services';
import { CITIES } from '@/src/data/cities';
import { VERIFIED_REVIEWS } from '@/src/data/testimonials';
import {
  SeoHead,
  buildLocalBusinessSchema,
  buildFaqSchema,
} from '@/src/components/SeoHead';
import { ServiceCard } from '@/src/components/ServiceCard';
import { TestimonialCard } from '@/src/components/TestimonialCard';
import { ProjectGalleryGrid } from '@/src/components/ProjectGalleryGrid';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';
import { SmoothImage } from '@/src/components/SmoothImage';

const WHY_CHOOSE_POINTS = [
  {
    title: 'Clear, Direct Communication',
    detail:
      'Julio Armando Navarro Hernandez stays directly involved from estimate through final walkthrough so scheduling and job expectations stay straightforward.',
  },
  {
    title: 'Clean, Protected Workspaces',
    detail:
      'Floors and nearby furnishings are masked before sanding or spraying texture, dust is managed carefully, and work areas are swept clean before handover.',
  },
  {
    title: 'Flexible Six-Day & Emergency Availability',
    detail:
      'Standard hours run Monday through Saturday from 8:00 AM to 6:00 PM, with Sunday emergency call support for urgent ceiling or leak damage.',
  },
];

export function HomePage() {
  const featuredReviews = VERIFIED_REVIEWS.filter((r) => r.tags.includes('home')).slice(0, 4);

  return (
    <>
      <SeoHead
        title="Drywall Contractor in Aloha | Alpha Team"
        description="Drywall repair, installation, Level 4 and 5 finishing, commercial metal stud framing and restoration in Aloha and the Portland metro area. Call (503) 607-5440."
        canonicalPath="/"
        schemas={[buildLocalBusinessSchema(), buildFaqSchema(HOME_FAQS)]}
      />

      {/* 1. Light Ice-Mist Hero matching reference composition */}
      <section className="relative bg-hero-mist text-[#162235] border-b border-[#DCE4EE] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE4EE] bg-white shadow-[0_24px_54px_-22px_rgba(22,34,53,0.24)]">
                <SmoothImage
                  asset={SITE_IMAGES.heroInstallation}
                  alt="Freshly installed and taped gypsum drywall panels in a bright Oregon interior"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="text-xs font-mono-spec font-semibold text-[#365E84] mb-3">
                Aloha, Oregon · Serving a 35-Mile Portland Metro Radius
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.09] text-[#162235]">
                Drywall Contractor in Aloha Serving the Portland Metro Area
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#546375] max-w-xl">
                Alpha Team Installers &amp; Finishers LLC delivers clean drywall installation,
                seamless hole and water-damage repairs, Level 4 and Level 5 finishing, drywall
                remodels, and commercial metal stud framing for homeowners, property managers, and
                general contractors.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact-us/"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors whitespace-nowrap"
                >
                  Request an Estimate
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#162235] bg-white border border-[#DCE4EE] rounded-full hover:border-[#365E84] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#365E84]" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Circular Icon Highlight Strip */}
      <section className="bg-white py-10 sm:py-12 border-b border-[#DCE4EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-[#365E84] text-white flex items-center justify-center shrink-0 shadow-[0_10px_24px_-8px_rgba(54,94,132,0.55)]">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#162235]">Direct Owner Oversight</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#546375]">
                Dispatched from {BUSINESS_INFO.streetAddress} in Aloha with{' '}
                {BUSINESS_INFO.owner} leading estimates, job scheduling, and your final
                walkthrough.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-[#E6EDF5] text-[#365E84] border border-[#DCE4EE] flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#162235]">Six-Day &amp; Emergency Hours</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#546375]">
                Open Monday–Saturday, 8:00 AM–6:00 PM across Washington, Multnomah, and Clackamas
                counties, with Sunday emergency calls for urgent leaks and ceilings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Modular Bento Section (Company Intro + Contrast Block + Tall Steel-Blue Feature Card) */}
      <section className="bg-white py-14 sm:py-18 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 8 columns: wide light mist banner + 2-card contrast split underneath */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            <MotionCard3D className="flex">
              <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-3">
                  <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#162235] leading-tight">
                    Focused Drywall &amp; Framing Craft Based in Aloha
                  </h2>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#546375]">
                    Based at {BUSINESS_INFO.fullAddress}, Alpha Team focuses strictly on drywall
                    and light-gauge metal stud framing—so repairs blend into surrounding rooms and
                    new walls stand ready for paint without ridges or messy cleanups.
                  </p>
                  <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-semibold">
                    <Link
                      to="/about-us/"
                      className="inline-flex items-center gap-1.5 text-[#365E84] hover:text-[#162235] transition-colors"
                    >
                      <span>About Our Company</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={BUSINESS_INFO.bbbUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#162235] hover:text-[#365E84] transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#365E84]" aria-hidden="true" />
                      <span>BBB Business Profile</span>
                    </a>
                  </div>
                </div>
                <div className="md:col-span-5">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#DCE4EE] bg-white">
                    <SmoothImage
                      asset={SITE_IMAGES.levelFiveFinish}
                      alt="Level 5 smooth drywall wall finish in natural light"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </MotionCard3D>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 flex-1">
              <MotionCard3D className="sm:col-span-5 flex">
                <div className="w-full bg-[#162235] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono-spec font-semibold text-[#7EB0DE]">
                      Written Estimates First
                    </p>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      Transparent Scope &amp; Pricing
                    </h3>
                    <p className="text-sm leading-relaxed text-[#CBD6E2]">
                      Before work starts, receive a clear written scope detailing board type, finish
                      level, texture plan, and timing—with flat-rate options on many smaller repairs.
                    </p>
                  </div>
                  <p className="text-xs text-[#9CB0C4] pt-3 border-t border-white/15">
                    {BUSINESS_INFO.ccbPlaceholder} · {BUSINESS_INFO.insurancePlaceholder}
                  </p>
                </div>
              </MotionCard3D>

              <MotionCard3D className="sm:col-span-7 flex">
                <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-center">
                  <h3 className="text-lg font-extrabold text-[#162235] mb-4">
                    Why Homeowners &amp; Contractors Choose Alpha Team
                  </h3>
                  <ul className="space-y-3.5">
                    {WHY_CHOOSE_POINTS.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-4 h-4 text-[#365E84] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-sm font-bold text-[#162235] block">
                            {item.title}
                          </span>
                          <span className="text-xs leading-relaxed text-[#546375] block mt-0.5">
                            {item.detail}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionCard3D>
            </div>
          </div>

          {/* Right 4 columns: Tall Steel-Blue Feature Card with white pill CTA */}
          <MotionCard3D className="lg:col-span-4 flex">
            <div className="w-full bg-[#365E84] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-spec font-semibold text-[#D6E4F0] mb-2.5">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Property Types Served</span>
                </div>
                <h2 className="text-2xl font-extrabold text-white leading-tight">
                  Residential, Multi-Family &amp; Commercial Experience
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#E6EDF5]">
                  <div>
                    <h3 className="font-bold text-white">Single-Family Homes</h3>
                    <p className="mt-0.5 text-[#D6E4F0]">
                      From plaster ceiling patches in older Portland homes to Level 5 smooth living
                      rooms, basement build-outs, and whole-house drywall packages.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Multi-Family Communities</h3>
                    <p className="mt-0.5 text-[#D6E4F0]">
                      Unit turnarounds, hallway patching, and multi-building schedules planned to
                      keep resident disruption low.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Commercial Offices &amp; Retail</h3>
                    <p className="mt-0.5 text-[#D6E4F0]">
                      Light-gauge metal stud partitions, dropped ceiling soffits, fire-rated assembly
                      board, and tenant improvements.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/20">
                <Link
                  to="/services/commercial-metal-stud-framing/"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-white text-[#162235] rounded-full hover:bg-[#E6EDF5] transition-colors w-full sm:w-auto"
                >
                  <span>Explore Commercial Framing</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionCard3D>
        </div>
      </section>

      {/* 4. Five Drywall Service Cards */}
      <section className="bg-[#F3F6FA] py-16 sm:py-20 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
                Core Drywall &amp; Framing Services
              </h2>
              <p className="mt-2 text-[#546375] max-w-2xl">
                Five specialized drywall services built around residential repairs, custom smooth
                finishes, remodels, damage restoration, and commercial tenant build-outs.
              </p>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235] whitespace-nowrap"
            >
              <span>Compare All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={index}
                featured={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
                Verified Customer Feedback
              </h2>
              <p className="mt-2 text-[#546375] max-w-2xl">
                Real feedback from verified Angi reviews across the Portland metro area describing
                communication, speed, budget clarity, and job-site cleanliness.
              </p>
            </div>
            <Link
              to="/about-us/#reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235] whitespace-nowrap"
            >
              <span>Read All 12 Verified Reviews</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredReviews.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Five-Step Project Process (3D Hover Cards) */}
      <section className="bg-[#F3F6FA] py-16 sm:py-20 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              How Every Drywall Project Works
            </h2>
            <p className="mt-2 text-[#546375]">
              A straightforward five-step workflow so you know what happens before tools come off
              the truck and before final payment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {FIVE_STEP_PROCESS.map((step) => (
              <MotionCard3D key={step.stepNumber} className="flex">
                <div className="w-full bg-white border border-[#DCE4EE] rounded-xl p-5 flex flex-col gap-3">
                  <span className="text-2xl font-mono-spec font-semibold text-[#365E84]">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-base font-bold text-[#162235]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#546375]">{step.description}</p>
                </div>
              </MotionCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Service Area Section (10 Cities + 3 Additional) */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
                Where We Work Across the Portland Metro
              </h2>
              <p className="mt-2 text-[#546375] max-w-2xl">
                Serving properties within roughly 35 miles of Aloha, Oregon—covering Washington,
                Multnomah, and Clackamas counties.
              </p>
            </div>
            <Link
              to="/service-areas/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235] whitespace-nowrap"
            >
              <span>All Service Areas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CITIES.map((city) => (
              <MotionCard3D key={city.slug} className="flex">
                <Link
                  to={city.path}
                  className="w-full group bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-4 hover:border-[#365E84] hover:bg-white transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#162235] group-hover:text-[#365E84] transition-colors">
                      {city.name}
                    </span>
                    <MapPin className="w-4 h-4 text-[#365E84] shrink-0" aria-hidden="true" />
                  </div>
                  <span className="text-xs text-[#546375] line-clamp-2">{city.hubTagline}</span>
                </Link>
              </MotionCard3D>
            ))}
          </div>

          <p className="mt-6 text-sm text-[#546375]">
            Also taking select projects in{' '}
            <strong className="text-[#162235]">Cornelius, Woodburn, and Salem</strong>—call{' '}
            <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[#365E84] underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>{' '}
            to confirm availability and scheduling.
          </p>
        </div>
      </section>

      {/* 8. Recent Work Gallery Preview */}
      <section className="bg-[#F3F6FA] py-16 sm:py-20 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
                Recent Drywall &amp; Framing Work Examples
              </h2>
              <p className="mt-2 text-[#546375] max-w-2xl">
                Illustrative scope examples representing our residential repairs, Level 5 finishes,
                basements, and steel-stud commercial work (completed field photos can be supplied upon
                request).
              </p>
            </div>
            <Link
              to="/gallery/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#365E84] hover:text-[#162235] whitespace-nowrap"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ProjectGalleryGrid limit={3} showFilters={false} />
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            items={HOME_FAQS}
            intro="Quick answers to common questions about our Aloha drywall service area, project types, estimates, and emergency calls."
          />
        </div>
      </section>

      {/* 10. Final Estimate CTA */}
      <EstimateCTA />
    </>
  );
}
