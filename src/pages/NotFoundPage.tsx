import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '@/src/components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Alpha Team Installers & Finishers LLC"
        description="The requested page could not be found. Browse drywall services, Portland metro service areas, or contact Alpha Team Installers & Finishers LLC."
        canonicalPath="/404/"
      />
      <section className="bg-hero-mist py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-mono-spec font-semibold text-[#365E84] mb-2 tabular-nums">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#162235]">Page Not Found</h1>
          <p className="mt-4 text-base text-[#546375]">
            The page you are looking for may have moved. Use the links below to browse our drywall
            services, service areas, or request an estimate.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services/"
              className="inline-flex items-center px-5 py-3 text-sm font-semibold bg-white text-[#162235] border border-[#DCE4EE] rounded-full hover:border-[#365E84] transition-colors"
            >
              View Drywall Services
            </Link>
            <Link
              to="/contact-us/"
              className="inline-flex items-center px-5 py-3 text-sm font-semibold bg-white text-[#162235] border border-[#DCE4EE] rounded-full hover:border-[#365E84] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
