import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { SERVICES } from '@/src/data/services';
import { BUSINESS_INFO } from '@/src/data/business';
import { SeoHead, buildBreadcrumbSchema } from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { ProjectGalleryGrid } from '@/src/components/ProjectGalleryGrid';
import { EstimateCTA } from '@/src/components/EstimateCTA';

export function GalleryPage() {
  return (
    <>
      <SeoHead
        title="Drywall Project Gallery | Alpha Team Installers & Finishers"
        description="Browse illustrative drywall repair, Level 5 smooth finishing, commercial metal stud framing, remodel and restoration work examples from Alpha Team."
        canonicalPath="/gallery/"
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Alpha Team Drywall Project Gallery',
            url: `${BUSINESS_INFO.domain}/gallery/`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Gallery', path: '/gallery/' },
          ]),
        ]}
      />

      <HeroSection
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        kicker="Work Scope Visual Reference"
        h1="Drywall Project Gallery"
        quickAnswer="Filter by drywall discipline to review patching, Level 5 smooth finishing, commercial steel stud partitions, basement build-outs, and water-damage ceiling restoration scopes. Click any image to inspect details in the lightbox."
      />

      <section className="bg-[#F3F6FA] py-14 sm:py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 bg-white border border-[#DCE4EE] rounded-xl p-4 sm:p-5 flex items-start gap-3 text-sm text-[#546375]">
            <Info className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#162235]">Photography Note:</strong> The visual examples
              below are illustrative representations of our five core drywall and metal stud
              framing scopes. Completed field photos from specific Alpha Team jobs can be shared
              during your estimate consultation upon request.
            </p>
          </div>

          <ProjectGalleryGrid showFilters />
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#162235] mb-5">
            Explore Our Core Services
          </h2>
          <div className="flex flex-wrap gap-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F3F6FA] border border-[#DCE4EE] rounded-full text-sm font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84] transition-colors"
              >
                <span>{service.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EstimateCTA />
    </>
  );
}
