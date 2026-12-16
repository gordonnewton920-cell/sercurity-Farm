import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY_PROFILE, SECURITY_SERVICES } from '../data/securityData';
import { OfficeMap } from '../components/OfficeMap';

interface ContactPageProps {
  initialMode?: 'quote' | 'contact';
  preselectedService?: string;
}

interface QuoteFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  siteLocation: string;
  coverage: string;
  details: string;
}

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({
  initialMode = 'quote',
  preselectedService = '',
}: ContactPageProps) {
  const [activeTab, setActiveTab] = useState<'quote' | 'contact'>(initialMode);

  const [quoteForm, setQuoteForm] = useState<QuoteFormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: preselectedService || SECURITY_SERVICES[0].title,
    siteLocation: '',
    coverage: '24/7 Continuous Coverage',
    details: '',
  });
  const [quoteErrors, setQuoteErrors] = useState<Partial<Record<keyof QuoteFormState, string>>>({});
  const [submittedQuote, setSubmittedQuote] = useState<{ data: QuoteFormState; refId: string } | null>(
    null
  );

  const [contactForm, setContactForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [contactErrors, setContactErrors] = useState<
    Partial<Record<keyof ContactFormState, string>>
  >({});
  const [submittedContact, setSubmittedContact] = useState<{
    data: ContactFormState;
    refId: string;
  } | null>(null);

  useEffect(() => {
    setActiveTab(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (preselectedService) {
      setQuoteForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedQuote(null);
    }
  }, [preselectedService]);

  const whatsappUrl = `https://wa.me/${COMPANY_PROFILE.whatsappNumberRaw}?text=${encodeURIComponent(
    'Hello, I would like to discuss private security services and request a quotation.'
  )}`;

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof QuoteFormState, string>> = {};
    if (quoteForm.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!EMAIL_RE.test(quoteForm.email.trim())) errs.email = 'Please enter a valid email address.';
    if (quoteForm.phone.trim().length < 7) errs.phone = 'Please enter a contact phone number.';
    if (quoteForm.siteLocation.trim().length < 2) {
      errs.siteLocation = 'Please enter the site city or postcode.';
    }
    if (quoteForm.details.trim().length < 10) {
      errs.details = 'Please describe your security requirements (at least 10 characters).';
    }

    if (Object.keys(errs).length > 0) {
      setQuoteErrors(errs);
      return;
    }

    setQuoteErrors({});
    setSubmittedQuote({
      data: { ...quoteForm },
      refId: `QT-${Math.floor(100000 + Math.random() * 900000)}`,
    });
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof ContactFormState, string>> = {};
    if (contactForm.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!EMAIL_RE.test(contactForm.email.trim())) errs.email = 'Please enter a valid email address.';
    if (contactForm.message.trim().length < 10) {
      errs.message = 'Please enter your enquiry message (at least 10 characters).';
    }

    if (Object.keys(errs).length > 0) {
      setContactErrors(errs);
      return;
    }

    setContactErrors({});
    setSubmittedContact({
      data: { ...contactForm },
      refId: `ENQ-${Math.floor(100000 + Math.random() * 900000)}`,
    });
  };

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <section className="bg-[#070B14] text-white py-16 lg:py-20 border-b border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-semibold text-[#D4AF37] mb-3">Contact Us</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Request a Security Quotation or Speak With Our Team
          </h1>
          <p className="mt-5 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            Reach our operations and client consultancy desk by phone, email, WhatsApp, or via the quotation and enquiry forms below.
          </p>
        </div>
      </section>

      {/* Direct Contact Details + Dual Forms */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Phone, WhatsApp, Email, Physical Office */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B132B] text-white border border-[#1E293B] rounded-xl p-6 lg:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Direct Contact Channels
                </h2>
                <p className="mt-1.5 text-xs text-[#CBD5E1]">
                  Replace placeholder contact coordinates below with your live office details.
                </p>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#D4AF37]">Company Phone</p>
                    <p className="font-mono text-sm text-white mt-0.5">
                      {COMPANY_PROFILE.phonePlaceholder}
                    </p>
                    <p className="font-mono text-xs text-[#94A3B8] mt-1">
                      {COMPANY_PROFILE.emergencyPhonePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#D4AF37]">Company Email</p>
                    <p className="text-sm text-white mt-0.5">
                      {COMPANY_PROFILE.emailPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#D4AF37]">Physical Office Location</p>
                    <p className="text-sm text-white mt-0.5 leading-relaxed">
                      {COMPANY_PROFILE.addressPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1E293B]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Segmented Switcher for Request a Quotation vs General Contact */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 lg:p-8">
            <div
              role="tablist"
              aria-label="Enquiry form type"
              className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg border border-[#E2E8F0] mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'quote'}
                onClick={() => setActiveTab('quote')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'quote'
                    ? 'bg-[#0B132B] text-white'
                    : 'text-[#475569] hover:text-[#0B132B]'
                }`}
              >
                Request a Quotation
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'contact'}
                onClick={() => setActiveTab('contact')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'contact'
                    ? 'bg-[#0B132B] text-white'
                    : 'text-[#475569] hover:text-[#0B132B]'
                }`}
              >
                General Contact Form
              </button>
            </div>

            {activeTab === 'quote' ? (
              submittedQuote ? (
                <div className="py-4 space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#9A7409] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B132B]">
                        Quotation Request Received
                      </h3>
                      <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                        Thank you, {submittedQuote.data.name}. Your quotation request for{' '}
                        <span className="font-semibold text-[#0B132B]">
                          {submittedQuote.data.service}
                        </span>{' '}
                        has been logged under reference{' '}
                        <span className="font-mono font-medium text-[#0B132B]">
                          {submittedQuote.refId}
                        </span>.
                      </p>
                    </div>
                  </div>
                  <dl className="border-t border-b border-[#E2E8F0] py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="text-[#475569]">Site Location</dt>
                      <dd className="font-medium text-[#0B132B] mt-0.5">
                        {submittedQuote.data.siteLocation}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#475569]">Coverage Pattern</dt>
                      <dd className="font-medium text-[#0B132B] mt-0.5">
                        {submittedQuote.data.coverage}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => setSubmittedQuote(null)}
                    className="px-4 py-2 text-sm font-semibold text-[#0B132B] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Quotation Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} noValidate className="space-y-4">
                  <h2 className="font-display text-xl font-bold text-[#0B132B]">
                    Request a Tailored Security Quotation
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-semibold text-[#0B132B] mb-1">
                        Full Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        value={quoteForm.name}
                        onChange={(e) => {
                          setQuoteForm((prev) => ({ ...prev, name: e.target.value }));
                          if (quoteErrors.name) setQuoteErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Alex Morgan"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                          quoteErrors.name ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {quoteErrors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{quoteErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-company" className="block text-xs font-semibold text-[#0B132B] mb-1">
                        Company / Property Name
                      </label>
                      <input
                        id="quote-company"
                        type="text"
                        value={quoteForm.company}
                        onChange={(e) => setQuoteForm((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Optional for residential clients"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-semibold text-[#0B132B] mb-1">
                        Email Address *
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        value={quoteForm.email}
                        onChange={(e) => {
                          setQuoteForm((prev) => ({ ...prev, email: e.target.value }));
                          if (quoteErrors.email) setQuoteErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                          quoteErrors.email ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {quoteErrors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{quoteErrors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#0B132B] mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        value={quoteForm.phone}
                        onChange={(e) => {
                          setQuoteForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (quoteErrors.phone) setQuoteErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+44 7000 000000"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                          quoteErrors.phone ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {quoteErrors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{quoteErrors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-service" className="block text-xs font-semibold text-[#0B132B] mb-1">
                        Required Service
                      </label>
                      <select
                        id="quote-service"
                        value={quoteForm.service}
                        onChange={(e) => setQuoteForm((prev) => ({ ...prev, service: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B]"
                      >
                        {SECURITY_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="quote-coverage" className="block text-xs font-semibold text-[#0B132B] mb-1">
                        Coverage Schedule
                      </label>
                      <select
                        id="quote-coverage"
                        value={quoteForm.coverage}
                        onChange={(e) => setQuoteForm((prev) => ({ ...prev, coverage: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B]"
                      >
                        <option value="24/7 Continuous Coverage">24/7 Continuous Coverage</option>
                        <option value="Night & Weekend Guarding">Night &amp; Weekend Guarding</option>
                        <option value="Business Hours Reception / Access">Business Hours Reception / Access</option>
                        <option value="Single Event / Short-Term Deployment">Single Event / Short-Term Deployment</option>
                        <option value="Risk Assessment / Consultancy Audit">Risk Assessment / Consultancy Audit</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-site" className="block text-xs font-semibold text-[#0B132B] mb-1">
                      Site Location / Postcode *
                    </label>
                    <input
                      id="quote-site"
                      type="text"
                      value={quoteForm.siteLocation}
                      onChange={(e) => {
                        setQuoteForm((prev) => ({ ...prev, siteLocation: e.target.value }));
                        if (quoteErrors.siteLocation) {
                          setQuoteErrors((prev) => ({ ...prev, siteLocation: undefined }));
                        }
                      }}
                      placeholder="City, district, or site postcode"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                        quoteErrors.siteLocation ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {quoteErrors.siteLocation && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{quoteErrors.siteLocation}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="quote-details" className="block text-xs font-semibold text-[#0B132B] mb-1">
                      Scope &amp; Requirements *
                    </label>
                    <textarea
                      id="quote-details"
                      rows={3}
                      value={quoteForm.details}
                      onChange={(e) => {
                        setQuoteForm((prev) => ({ ...prev, details: e.target.value }));
                        if (quoteErrors.details) setQuoteErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      placeholder="Number of guards or access points, expected start date, and any special site protocols."
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                        quoteErrors.details ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {quoteErrors.details && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{quoteErrors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Quotation Request
                    </button>
                  </div>
                </form>
              )
            ) : submittedContact ? (
              <div className="py-4 space-y-5" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#9A7409] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B132B]">
                      Enquiry Sent
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      Thank you, {submittedContact.data.name}. Your message has been logged under reference{' '}
                      <span className="font-mono font-medium text-[#0B132B]">
                        {submittedContact.refId}
                      </span>{' '}
                      and our office team will respond shortly.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedContact(null)}
                  className="px-4 py-2 text-sm font-semibold text-[#0B132B] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#0B132B]">
                  General Customer Enquiry
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="gen-name" className="block text-xs font-semibold text-[#0B132B] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="gen-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => {
                        setContactForm((prev) => ({ ...prev, name: e.target.value }));
                        if (contactErrors.name) setContactErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Morgan"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                        contactErrors.name ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {contactErrors.name && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{contactErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="gen-email" className="block text-xs font-semibold text-[#0B132B] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="gen-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => {
                        setContactForm((prev) => ({ ...prev, email: e.target.value }));
                        if (contactErrors.email) setContactErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                        contactErrors.email ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {contactErrors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{contactErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="gen-phone" className="block text-xs font-semibold text-[#0B132B] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="gen-phone"
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="gen-subject" className="block text-xs font-semibold text-[#0B132B] mb-1">
                      Subject
                    </label>
                    <input
                      id="gen-subject"
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="Contract enquiry, billing, or partnership"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B132B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="gen-message" className="block text-xs font-semibold text-[#0B132B] mb-1">
                    Message *
                  </label>
                  <textarea
                    id="gen-message"
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => {
                      setContactForm((prev) => ({ ...prev, message: e.target.value }));
                      if (contactErrors.message) setContactErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="How can our team assist you?"
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B132B] ${
                      contactErrors.message ? 'border-[#B91C1C]' : 'border-[#CBD5E1]'
                    }`}
                  />
                  {contactErrors.message && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{contactErrors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0B132B] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Google Maps Office Location */}
      <section className="py-14 lg:py-20 bg-[#FFFFFF] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#9A7409] mb-1.5">Headquarters Location</p>
              <h2 className="font-display text-2xl font-bold text-[#0B132B]">
                Find Our Main Office on Google Maps
              </h2>
            </div>
            <p className="text-xs text-[#475569]">
              {COMPANY_PROFILE.addressPlaceholder}
            </p>
          </div>

          <OfficeMap />
        </div>
      </section>
    </div>
  );
}
