import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '@/src/data/services';
import { CITIES } from '@/src/data/cities';

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'areas' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'services' | 'areas' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 bg-white/95 text-[#162235] border-b border-[#DCE4EE]">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6"
      >
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-lg font-display font-extrabold tracking-tight text-[#162235] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#365E84]"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" fill="#162235" />
            <path
              d="M7 16L12 6.5L17 16"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M9.4 12.8H14.6" stroke="#75A1CA" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>Alpha Team</span>
        </Link>

        {/* Zone 2: Desktop single-line navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/')
                ? 'border-[#365E84] text-[#162235] font-semibold'
                : 'border-transparent text-[#546375] hover:text-[#162235]'
            }`}
          >
            Home
          </Link>

          <Link
            to="/about-us/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/about-us')
                ? 'border-[#365E84] text-[#162235] font-semibold'
                : 'border-transparent text-[#546375] hover:text-[#162235]'
            }`}
          >
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive('/services')
                  ? 'border-[#365E84] text-[#162235] font-semibold'
                  : 'border-transparent text-[#546375] hover:text-[#162235]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-72">
                <div className="bg-white text-[#162235] rounded-xl shadow-xl border border-[#DCE4EE] py-2">
                  <Link
                    to="/services/"
                    className="block px-4 py-2 text-xs font-bold text-[#365E84] hover:bg-[#F3F6FA] border-b border-[#DCE4EE]"
                  >
                    All Drywall Services Overview
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="block px-4 py-2.5 text-sm font-medium text-[#162235] hover:bg-[#F3F6FA] hover:text-[#365E84] transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Service Areas Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('areas')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'areas'}
              onClick={() => setOpenDropdown(openDropdown === 'areas' ? null : 'areas')}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isActive('/service-areas')
                  ? 'border-[#365E84] text-[#162235] font-semibold'
                  : 'border-transparent text-[#546375] hover:text-[#162235]'
              }`}
            >
              <span>Service Areas</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'areas' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'areas' && (
              <div className="absolute left-0 top-full pt-2 w-80">
                <div className="bg-white text-[#162235] rounded-xl shadow-xl border border-[#DCE4EE] py-2">
                  <Link
                    to="/service-areas/"
                    className="block px-4 py-2 text-xs font-bold text-[#365E84] hover:bg-[#F3F6FA] border-b border-[#DCE4EE]"
                  >
                    All Portland Metro Service Areas
                  </Link>
                  <div className="grid grid-cols-2 py-1">
                    {CITIES.map((city) => (
                      <Link
                        key={city.slug}
                        to={city.path}
                        className="px-4 py-2 text-sm font-medium text-[#162235] hover:bg-[#F3F6FA] hover:text-[#365E84] transition-colors"
                      >
                        {city.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/gallery/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/gallery')
                ? 'border-[#365E84] text-[#162235] font-semibold'
                : 'border-transparent text-[#546375] hover:text-[#162235]'
            }`}
          >
            Gallery
          </Link>

          <Link
            to="/blog/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/blog')
                ? 'border-[#365E84] text-[#162235] font-semibold'
                : 'border-transparent text-[#546375] hover:text-[#162235]'
            }`}
          >
            Blog
          </Link>

          <Link
            to="/contact-us/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/contact-us')
                ? 'border-[#365E84] text-[#162235] font-semibold'
                : 'border-transparent text-[#546375] hover:text-[#162235]'
            }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact-us/"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors whitespace-nowrap shrink-0"
          >
            Request an Estimate
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE4EE] text-[#162235] hover:bg-[#F3F6FA] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#DCE4EE] max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            <Link
              to="/"
              className="block px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
            >
              Home
            </Link>
            <Link
              to="/about-us/"
              className="block px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
            >
              About Us
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'services'}
                onClick={() =>
                  setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
                }
                className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'services' && (
                <div className="pl-4 pb-2 space-y-1">
                  <Link
                    to="/services/"
                    className="block px-3 py-2.5 text-sm font-semibold text-[#365E84]"
                  >
                    All Drywall Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="block px-3 py-2.5 text-sm text-[#546375] hover:text-[#162235]"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'areas'}
                onClick={() => setMobileAccordion(mobileAccordion === 'areas' ? null : 'areas')}
                className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
              >
                <span>Service Areas</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'areas' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'areas' && (
                <div className="pl-4 pb-2 grid grid-cols-2 gap-1">
                  <Link
                    to="/service-areas/"
                    className="col-span-2 block px-3 py-2.5 text-sm font-semibold text-[#365E84]"
                  >
                    All Service Areas
                  </Link>
                  {CITIES.map((city) => (
                    <Link
                      key={city.slug}
                      to={city.path}
                      className="block px-3 py-2.5 text-sm text-[#546375] hover:text-[#162235]"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/gallery/"
              className="block px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
            >
              Gallery
            </Link>
            <Link
              to="/blog/"
              className="block px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
            >
              Blog
            </Link>
            <Link
              to="/contact-us/"
              className="block px-3 py-3 text-base font-semibold text-[#162235] rounded-lg hover:bg-[#F3F6FA]"
            >
              Contact Us
            </Link>

            <div className="pt-3 border-t border-[#DCE4EE]">
              <Link
                to="/contact-us/"
                className="block w-full text-center px-4 py-3 text-base font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B]"
              >
                Request an Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
