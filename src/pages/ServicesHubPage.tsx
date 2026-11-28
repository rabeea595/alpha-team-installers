import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_IMAGES } from '@/src/assets/images';
import { SERVICES } from '@/src/data/services';
import { CITIES } from '@/src/data/cities';
import { VERIFIED_REVIEWS } from '@/src/data/testimonials';
import { BUSINESS_INFO, FaqItem } from '@/src/data/business';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { ServiceCard } from '@/src/components/ServiceCard';
import { TestimonialCard } from '@/src/components/TestimonialCard';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { EstimateCTA } from '@/src/components/EstimateCTA';
import { MotionCard3D } from '@/src/components/MotionCard3D';

const FINISH_LEVELS = [
  { level: 'Level 0–1', coat: 'No tape or single tape embed only', useCase: 'Temporary enclosures or concealed plenum walls above ceilings' },
  { level: 'Level 2', coat: 'Tape + 1 thin skim over joints/fasteners', useCase: 'Garages, utility rooms, or surfaces receiving ceramic tile' },
  { level: 'Level 3', coat: 'Tape + 2 compound coats, light sand', useCase: 'Walls scheduled for heavy orange peel or knockdown texture' },
  { level: 'Level 4', coat: 'Tape + 3 coats, full smooth sanding', useCase: 'Standard residential & commercial flat/eggshell paint walls' },
  { level: 'Level 5', coat: 'Level 4 + full-wall uniform skim coat', useCase: 'Bright window light, dark/satin paints, and premium smooth interiors' },
];

const ASSEMBLY_LAYERS = [
  {
    num: '01',
    title: 'Light-Gauge Galvanized Framing',
    detail: 'Steel runner tracks, C-studs, and lateral bridging aligned plumb for commercial partitions and soffits.',
  },
  {
    num: '02',
    title: 'Acoustic & Thermal Cavity Fill',
    detail: 'Sound-attenuating mineral wool or batt insulation placed cleanly when included in project scope.',
  },
  {
    num: '03',
    title: 'Gypsum & Moisture-Shield Board',
    detail: 'Standard, 5/8" Type X fire-rated, and moisture-resistant board fastened flush along stud lines.',
  },
  {
    num: '04',
    title: 'Taped Seams & Level 4/5 Skim Finish',
    detail: 'Feathered joint compound coats, architectural corner bead, and raking-light inspection ready for paint.',
  },
];

const SERVICES_HUB_FAQS: FaqItem[] = [
  {
    question: 'Which finish level do most Portland-area homes need?',
    answer:
      'Textured walls usually receive Level 3 prep prior to spray texture. Standard smooth painted walls use Level 4, while bright living spaces, tall hallways, and rooms with satin or semi-gloss paint benefit from Level 5 skim coating.',
  },
  {
    question: 'Can you combine framing, drywall hanging, finishing, and texture in one quote?',
    answer:
      'Yes. We regularly handle light-gauge metal stud framing alongside drywall installation, taping, Level 4 or Level 5 finishing, and texture matching so your project stays with one coordinated drywall crew.',
  },
  {
    question: 'Do you publish a fixed per-square-foot price list?',
    answer:
      'No—because ceiling height, framing condition, texture complexity, and access affect labor significantly. We provide clear written estimates before starting and offer flat-rate options on many straightforward small repairs.',
  },
];

export function ServicesHubPage() {
  const serviceReviews = VERIFIED_REVIEWS.filter((r) =>
    ['ellie-b', 'ian-m', 'patty-d'].includes(r.id),
  );

  return (
    <>
      <SeoHead
        title="Drywall Services in the Portland Metro Area | Alpha Team"
        description="Drywall repair, installation, commercial metal stud framing, Level 4 and 5 finishing, remodels and restoration in Aloha and the Portland metro."
        canonicalPath="/services/"
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Drywall Services in the Portland Metro Area',
            url: `${BUSINESS_INFO.domain}/services/`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
          ]),
          buildFaqSchema(SERVICES_HUB_FAQS),
        ]}
      />

      <HeroSection
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        kicker="Five Specialized Services · Aloha & Portland Metro"
        h1="Drywall Services in the Portland Metro Area"
        quickAnswer="Alpha Team Installers & Finishers LLC provides complete residential, multi-family, and commercial drywall services—from small hole repairs and leak restoration to Level 5 smooth finishing and light-gauge steel stud framing."
        image={SITE_IMAGES.heroInstallation}
        imageAlt="Freshly hung gypsum drywall sheets taped and prepped for finishing by Alpha Team"
      />

      {/* Five Service Cards */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235]">
              Our Five Core Drywall Services
            </h2>
            <p className="mt-2 text-[#546375]">
              Select any service below to review included scopes, materials, finish standards, and
              pricing factors, or request a written estimate directly.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} index={idx} featured={idx === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Four-Layer Wall Assembly Bento */}
      <section className="bg-[#162235] text-white py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono-spec font-semibold text-[#7EB0DE] mb-2">
              Wall System Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              How Framing, Board &amp; Finishing Work Together
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#CBD6E2]">
              Every smooth wall or ceiling starts behind the paint—with plumb framing alignment,
              proper cavity fill, rated gypsum panels, and feathered compound coats.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ASSEMBLY_LAYERS.map((layer) => (
              <MotionCard3D key={layer.num} className="flex">
                <div className="w-full bg-[#1E2E47] border border-white/10 rounded-xl p-5 space-y-2">
                  <span className="text-xs font-mono-spec font-semibold text-[#7EB0DE]">
                    {layer.num}
                  </span>
                  <h3 className="text-base font-bold text-white">{layer.title}</h3>
                  <p className="text-xs leading-relaxed text-[#CBD6E2]">{layer.detail}</p>
                </div>
              </MotionCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* Finish Levels Table + Materials */}
      <section className="bg-white py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162235] mb-4">
              GA-214 Drywall Finish Levels Explained
            </h2>
            <p className="text-[#546375] mb-6">
              Knowing the target finish level upfront keeps bids accurate and prevents joint
              shadowing under paint and daylight.
            </p>
            <div className="overflow-x-auto border border-[#DCE4EE] rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#162235] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Level</th>
                    <th className="px-4 py-3 font-semibold">Compound Scope</th>
                    <th className="px-4 py-3 font-semibold">Best Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4EE] bg-white">
                  {FINISH_LEVELS.map((row) => (
                    <tr key={row.level}>
                      <td className="px-4 py-3 font-mono-spec font-bold text-[#162235] whitespace-nowrap">
                        {row.level}
                      </td>
                      <td className="px-4 py-3 text-[#546375]">{row.coat}</td>
                      <td className="px-4 py-3 text-[#546375]">{row.useCase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <MotionCard3D className="lg:col-span-5 flex">
            <div className="w-full bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 sm:p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#162235]">
                Materials Installed &amp; Pricing Factors
              </h2>
              <ul className="space-y-3 text-sm text-[#546375]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Standard 1/2&quot; and 5/8&quot; Type X gypsum board, moisture-resistant green/purple board, and abuse-resistant wallboard.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Light-gauge galvanized metal studs, tracks, slip tracks, and acoustic/fire-rated assembly fasteners per architectural plans.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Corner bead (metal, paper-faced, or vinyl), control joints, paper/fiberglass tape, and staged setting/drying joint compounds.</span>
                </li>
              </ul>
              <div className="pt-4 border-t border-[#DCE4EE] text-sm text-[#546375]">
                <strong className="text-[#162235] block mb-1">What Drives Project Pricing</strong>
                Square footage, ceiling height, substrate condition, texture complexity, finish
                level, and job-site access. Verified Angi projects have spanned from $600 repairs to
                $25,000 full-home drywall packages.
              </div>
            </div>
          </MotionCard3D>
        </div>
      </section>

      {/* Cities Served & Reviews */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-extrabold text-[#162235] mb-4">
              Cities Where All Five Services Are Available
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {CITIES.map((city) => (
                <Link
                  key={city.slug}
                  to={city.path}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#DCE4EE] rounded-full text-sm font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84] transition-colors"
                >
                  <span>{city.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#162235] mb-6">
              Recent Customer Feedback
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {serviceReviews.map((review) => (
                <TestimonialCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={SERVICES_HUB_FAQS} />
        </div>
      </section>

      <EstimateCTA />
    </>
  );
}
