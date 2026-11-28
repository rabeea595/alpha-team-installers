import { Phone, Mail, MapPin, Clock, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '@/src/data/business';

export function ContactInfoSection() {
  return (
    <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-8 space-y-6">
      <div>
        <h3 className="text-xl font-bold text-[#162235]">{BUSINESS_INFO.legalName}</h3>
        <p className="mt-1 text-sm text-[#546375]">
          Drywall contractor serving Aloha and properties within approximately 35 miles.
        </p>
      </div>

      <dl className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <UserCheck className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#162235]">Main Contact</dt>
            <dd className="text-[#546375]">{BUSINESS_INFO.owner}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#162235]">Phone</dt>
            <dd>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#162235] font-semibold hover:text-[#365E84] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <span className="block text-xs text-[#546375] mt-0.5">
                Fastest option for urgent leaks or scheduling questions.
              </span>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#162235]">Email</dt>
            <dd>
              <a
                href={BUSINESS_INFO.emailHref}
                className="text-[#162235] font-semibold hover:text-[#365E84] transition-colors"
              >
                {BUSINESS_INFO.email}
              </a>
              <span className="block text-xs text-[#546375] mt-0.5">
                Send photos, rough dimensions, or architectural plans.
              </span>
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#162235]">Shop Address</dt>
            <dd className="text-[#546375]">{BUSINESS_INFO.fullAddress}, USA</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#365E84] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <dt className="font-semibold text-[#162235]">Business Hours</dt>
            <dd className="text-[#546375]">
              <p>{BUSINESS_INFO.hoursSummary}</p>
              <p>{BUSINESS_INFO.sundayHours}</p>
              <p className="text-xs mt-1 text-[#546375]">
                Monday exact opening time pending final confirmation.
              </p>
            </dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
