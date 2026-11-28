import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '@/src/data/business';
import { SERVICES } from '@/src/data/services';
import { CITIES } from '@/src/data/cities';

export function Footer() {
  return (
    <footer className="bg-[#162235] text-[#D0DEEC] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Info & Hours */}
          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-white">{BUSINESS_INFO.legalName}</h2>
            <p className="text-sm leading-relaxed text-[#D0DEEC]">
              Focused drywall installation, repair, Level 4 and 5 finishing, commercial metal stud framing, remodels, and damage restoration led by {BUSINESS_INFO.owner}.
            </p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7EB0DE] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.fullAddress}, USA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7EB0DE] shrink-0" aria-hidden="true" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-white transition-colors font-semibold text-white">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7EB0DE] shrink-0" aria-hidden="true" />
                <a href={BUSINESS_INFO.emailHref} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#7EB0DE] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.hoursSummary}
                  <br />
                  {BUSINESS_INFO.sundayHours}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 2: All Five Services */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Drywall Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={service.path} className="hover:text-[#7EB0DE] transition-colors">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/services/" className="text-white font-semibold hover:text-[#7EB0DE] transition-colors">
                  View All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: All 10 Primary Service Areas + Additional */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Primary Service Areas</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <Link to={city.path} className="hover:text-[#7EB0DE] transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#9DB0C4]">
              Additional areas by availability confirmation: Cornelius, Woodburn, and Salem. Coverage extends roughly 35 miles around Aloha.
            </p>
          </div>

          {/* Column 4: Quick Navigation & Verification */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white">Quick Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#7EB0DE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us/" className="hover:text-[#7EB0DE] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/service-areas/" className="hover:text-[#7EB0DE] transition-colors">
                  Service Areas Hub
                </Link>
              </li>
              <li>
                <Link to="/gallery/" className="hover:text-[#7EB0DE] transition-colors">
                  Drywall Project Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="hover:text-[#7EB0DE] transition-colors">
                  Drywall Tips & Guides
                </Link>
              </li>
              <li>
                <Link to="/contact-us/" className="hover:text-[#7EB0DE] transition-colors">
                  Request an Estimate
                </Link>
              </li>
              <li>
                <Link to="/admin/" className="hover:text-[#7EB0DE] transition-colors">
                  Estimator Portal
                </Link>
              </li>
            </ul>

            <div className="pt-3 border-t border-white/10 text-xs space-y-2 text-[#9DB0C4]">
              <p>{BUSINESS_INFO.ccbPlaceholder}</p>
              <a
                href={BUSINESS_INFO.bbbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D0DEEC] hover:text-[#7EB0DE] transition-colors"
              >
                <span>Better Business Bureau Profile</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9DB0C4]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalName}. All rights reserved.
          </p>
          <p>Serving Aloha and the Portland Metro Area · Monday opening time pending final confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
