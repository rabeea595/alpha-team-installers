import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Mail,
  Paperclip,
  Phone,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { BUSINESS_INFO, CONTACT_FAQS } from '@/src/data/business';
import { SERVICES } from '@/src/data/services';
import { CITIES } from '@/src/data/cities';
import { SeoHead, buildBreadcrumbSchema, buildFaqSchema } from '@/src/components/SeoHead';
import { HeroSection } from '@/src/components/HeroSection';
import { ContactInfoSection } from '@/src/components/ContactInfoSection';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import { MotionCard3D } from '@/src/components/MotionCard3D';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  urgency: 'standard' | 'soon' | 'emergency';
  preferredContact: 'phone' | 'email';
  message: string;
  website: string; // Honeypot
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

interface SubmissionReceipt {
  referenceCode: string;
  createdAt: string;
  photoCount: number;
  emailNotified: boolean;
  summary: FormValues;
}

const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    service: '',
    urgency: 'standard',
    preferredContact: 'phone',
    message: '',
    website: '',
  });
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    const preService = searchParams.get('service');
    const preCity = searchParams.get('city');
    if (preService || preCity) {
      setValues((prev) => ({
        ...prev,
        service: preService || prev.service,
        city: preCity || prev.city,
      }));
    }
  }, [searchParams]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please describe your drywall project or repair (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleFileChange = (filesList: FileList | null) => {
    setServerError(null);
    if (!filesList) return;
    const incoming = Array.from(filesList);
    const valid: File[] = [];

    for (const file of incoming) {
      if (!ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
        setServerError('Only JPG, PNG, and WebP image files are accepted.');
        continue;
      }
      if (file.size > MAX_PHOTO_BYTES) {
        setServerError(`"${file.name}" exceeds the 5 MB limit per photo.`);
        continue;
      }
      valid.push(file);
    }

    setSelectedFiles((prev) => [...prev, ...valid].slice(0, MAX_PHOTOS));
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('fullName', values.fullName.trim());
      formData.append('phone', values.phone.trim());
      formData.append('email', values.email.trim());
      formData.append('city', values.city);
      formData.append('service', values.service);
      formData.append('urgency', values.urgency);
      formData.append('preferredContact', values.preferredContact);
      formData.append('message', values.message.trim());
      formData.append('website', values.website);

      for (const file of selectedFiles) {
        formData.append('photos', file);
      }

      const response = await fetch('/api/estimates', {
        method: 'POST',
        body: formData,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        createdAt?: string;
        photoCount?: number;
        emailNotified?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setServerError(
          payload.error || 'Could not submit your estimate request. Please call (503) 607-5440.',
        );
        return;
      }

      setReceipt({
        referenceCode: payload.referenceCode || 'AT-SUBMITTED',
        createdAt: payload.createdAt || new Date().toISOString(),
        photoCount: payload.photoCount ?? selectedFiles.length,
        emailNotified: Boolean(payload.emailNotified),
        summary: { ...values },
      });
      setSelectedFiles([]);
    } catch {
      setServerError(
        'Network error while submitting your request. Please check your connection or call (503) 607-5440.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setServerError(null);
    setValues({
      fullName: '',
      phone: '',
      email: '',
      city: '',
      service: '',
      urgency: 'standard',
      preferredContact: 'phone',
      message: '',
      website: '',
    });
  };

  return (
    <>
      <SeoHead
        title="Contact Alpha Team Installers & Finishers | Aloha"
        description="Request a drywall estimate or report urgent water damage in Aloha and the Portland metro. Call (503) 607-5440 or email alphateamor@gmail.com."
        canonicalPath="/contact-us/"
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact Alpha Team Installers & Finishers LLC',
            url: `${BUSINESS_INFO.domain}/contact-us/`,
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact-us/' },
          ]),
          buildFaqSchema(CONTACT_FAQS),
        ]}
      />

      <HeroSection
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        kicker="Aloha, Oregon · Estimates & Urgent Calls"
        h1="Contact Alpha Team Installers & Finishers"
        quickAnswer="Call (503) 607-5440, email alphateamor@gmail.com, or submit your project details and photos below for a written drywall estimate. Regular hours are Monday through Saturday, 8:00 AM to 6:00 PM, with Sunday emergency calls available."
        showCallButton
      />

      {/* Form & Business Details */}
      <section className="bg-[#F3F6FA] py-16 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Estimate Request Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE4EE] rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#162235]">Request an Estimate</h2>
            <p className="mt-2 text-sm text-[#546375]">
              Share your location, service needed, and up to 5 project photos. For fastest response
              or Sunday emergencies, call{' '}
              <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[#365E84] underline">
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>

            {receipt ? (
              <div className="mt-6 bg-[#F3F6FA] border border-[#DCE4EE] rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#365E84] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-mono-spec font-semibold text-[#365E84]">
                      Reference #{receipt.referenceCode}
                    </p>
                    <h3 className="text-lg font-bold text-[#162235]">
                      Estimate Request Received
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#546375]">
                      Thank you, {receipt.summary.fullName}. Your inquiry
                      {receipt.photoCount > 0 ? ` and ${receipt.photoCount} photo(s)` : ''} have
                      been saved for Julio Armando Navarro Hernandez and the Alpha Team crew.
                      {receipt.emailNotified
                        ? ' An instant notification was also sent to our estimator inbox.'
                        : ''}
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-[#DCE4EE] rounded-lg p-4">
                  <div>
                    <dt className="font-semibold text-[#162235]">Reference ID</dt>
                    <dd className="text-[#546375] font-mono-spec">{receipt.referenceCode}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#162235]">Preferred Follow-Up</dt>
                    <dd className="text-[#546375] capitalize">
                      {receipt.summary.preferredContact} ({receipt.summary.phone})
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#162235]">City &amp; Service</dt>
                    <dd className="text-[#546375]">
                      {receipt.summary.city || 'Portland Metro'} ·{' '}
                      {receipt.summary.service || 'General Estimate'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#162235]">Uploaded Photos</dt>
                    <dd className="text-[#546375]">{receipt.photoCount} attached</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold bg-white text-[#162235] border border-[#DCE4EE] rounded-full hover:border-[#365E84]"
                  >
                    <Mail className="w-4 h-4 text-[#365E84]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs font-semibold text-[#365E84] hover:text-[#162235] underline ml-auto"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => setValues({ ...values, website: e.target.value })}
                  />
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#162235] mb-1.5"
                    >
                      Full Name <span className="text-[#365E84]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#162235] mb-1.5"
                    >
                      Phone Number <span className="text-[#365E84]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      placeholder="(503) 555-0199"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#162235] mb-1.5"
                    >
                      Email Address <span className="text-[#365E84]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#B42318]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-sm font-semibold text-[#162235] mb-1.5"
                    >
                      City
                    </label>
                    <select
                      id="contact-city"
                      value={values.city}
                      onChange={(e) => setValues({ ...values, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                    >
                      <option value="">Select city (optional)</option>
                      <option value="Aloha">Aloha</option>
                      {CITIES.map((c) => (
                        <option key={c.slug} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      {BUSINESS_INFO.additionalServiceAreas.map((a) => (
                        <option key={a.name} value={a.name}>
                          {a.name} (Confirm Availability)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-[#162235] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      value={values.service}
                      onChange={(e) => setValues({ ...values, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                    >
                      <option value="">Select a drywall service</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.shortTitle}>
                          {s.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-urgency"
                      className="block text-sm font-semibold text-[#162235] mb-1.5"
                    >
                      Timeline / Urgency
                    </label>
                    <select
                      id="contact-urgency"
                      value={values.urgency}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          urgency: e.target.value as FormValues['urgency'],
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                    >
                      <option value="standard">Standard Scheduling (1–3 Weeks)</option>
                      <option value="soon">Soon / This Week</option>
                      <option value="emergency">Urgent Leak or Ceiling Safety</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#162235] mb-1.5">
                    Preferred Contact Method
                  </span>
                  <div className="flex flex-wrap gap-4 text-sm text-[#546375]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="phone"
                        checked={values.preferredContact === 'phone'}
                        onChange={() => setValues({ ...values, preferredContact: 'phone' })}
                        className="accent-[#365E84]"
                      />
                      <span>Phone Call / Text</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="preferredContact"
                        value="email"
                        checked={values.preferredContact === 'email'}
                        onChange={() => setValues({ ...values, preferredContact: 'email' })}
                        className="accent-[#365E84]"
                      />
                      <span>Email</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#162235] mb-1.5"
                  >
                    Project Description <span className="text-[#365E84]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="Describe wall/ceiling locations, rough size, existing texture (smooth, orange peel, knockdown), or timeline..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#DCE4EE] rounded-lg bg-white text-[#162235] focus:outline-none focus:border-[#365E84]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#B42318]">{errors.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-photos"
                    className="block text-sm font-semibold text-[#162235] mb-1.5"
                  >
                    Project Photos (optional · up to 5 JPG, PNG, or WebP files, max 5 MB each)
                  </label>
                  <label
                    htmlFor="contact-photos"
                    className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm border border-dashed border-[#DCE4EE] rounded-lg bg-[#F3F6FA] text-[#546375] cursor-pointer hover:border-[#365E84]"
                  >
                    <Paperclip className="w-4 h-4 text-[#365E84] shrink-0" aria-hidden="true" />
                    <span>
                      {selectedFiles.length >= MAX_PHOTOS
                        ? 'Maximum of 5 photos attached'
                        : 'Attach photos from your phone or computer'}
                    </span>
                  </label>
                  <input
                    id="contact-photos"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    disabled={selectedFiles.length >= MAX_PHOTOS}
                    className="sr-only"
                    onChange={(e) => {
                      handleFileChange(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  {selectedFiles.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {selectedFiles.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-3 px-3 py-2 text-xs bg-[#F3F6FA] border border-[#DCE4EE] rounded-lg text-[#162235]"
                        >
                          <span className="truncate font-medium">
                            {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="text-[#546375] hover:text-[#B42318] p-0.5"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] disabled:opacity-60 transition-colors"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{submitting ? 'Submitting Request...' : 'Submit Estimate Request'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Information & Map */}
          <div className="lg:col-span-5 space-y-6">
            <MotionCard3D>
              <ContactInfoSection />
            </MotionCard3D>

            <MotionCard3D>
              <div className="bg-white border border-[#DCE4EE] rounded-xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[#DCE4EE]">
                  <h3 className="text-base font-bold text-[#162235]">
                    Aloha Shop Location (35-Mile Service Hub)
                  </h3>
                  <p className="text-xs text-[#546375]">{BUSINESS_INFO.fullAddress}, USA</p>
                </div>
                <div className="aspect-[16/10] bg-[#E6EDF5]">
                  <iframe
                    title="Map of Alpha Team Installers & Finishers LLC in Aloha"
                    src="https://maps.google.com/maps?q=4095+SW+173rd+Ave,+Aloha,+OR+97007&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </MotionCard3D>
          </div>
        </div>
      </section>

      {/* All Service Areas Reference */}
      <section className="bg-white py-14 border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#162235] mb-3">
            Cities Served Within &amp; Around Our 35-Mile Radius
          </h2>
          <p className="text-sm text-[#546375] mb-6">
            Primary cities served from Aloha plus nearby towns by schedule confirmation:
          </p>
          <div className="flex flex-wrap gap-2.5">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.path}
                className="px-4 py-2 bg-[#F3F6FA] border border-[#DCE4EE] rounded-full text-sm font-semibold text-[#162235] hover:border-[#365E84] hover:text-[#365E84] transition-colors"
              >
                {city.name}
              </a>
            ))}
            {BUSINESS_INFO.additionalServiceAreas.map((extra) => (
              <span
                key={extra.name}
                className="px-4 py-2 bg-white border border-dashed border-[#DCE4EE] rounded-full text-sm text-[#546375]"
              >
                {extra.name} (By Request)
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6FA] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={CONTACT_FAQS} />
        </div>
      </section>
    </>
  );
}
