import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  COMPANY_PROFILE,
  HERO_MEDIA,
  SECURITY_SERVICES,
  TESTIMONIAL_PLACEHOLDERS,
  WHY_CHOOSE_US,
  type PageId,
} from '../data/securityData';
import { BrandLogoMark } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onRequestQuote: (serviceTitle?: string) => void;
  onSelectService: (serviceId: string) => void;
}

export function HomePage({
  onNavigate,
  onRequestQuote,
  onSelectService,
}: HomePageProps) {
  const whatsappUrl = `https://wa.me/${COMPANY_PROFILE.whatsappNumberRaw}?text=${encodeURIComponent(
    'Hello, I would like to request a security quotation.'
  )}`;

  const featuredServices = SECURITY_SERVICES.slice(0, 2);
  const additionalServices = SECURITY_SERVICES.slice(2);

  return (
    <div className="animate-fade-up">
      {/* 1. Large Hero Banner showing professional security guards */}
      <section className="relative bg-[#070B14] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_MEDIA.url}
            alt={HERO_MEDIA.alt}
            fallbackTitle={COMPANY_PROFILE.brandName}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#0B132B]/80 to-[#070B14]/35"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28 min-h-[540px] lg:min-h-[620px] flex flex-col justify-center">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3">
              <BrandLogoMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-sm sm:text-base font-semibold tracking-wide text-[#D4AF37]">
                {COMPANY_PROFILE.brandName}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.35rem,4.5vw,4rem)] leading-[1.06] font-bold tracking-tight text-white">
              {COMPANY_PROFILE.tagline}
            </h1>

            <p className="text-base sm:text-lg leading-[1.65] text-[#E2E8F0] max-w-[56ch]">
              Disciplined private security for corporate headquarters, commercial estates, private residences, and high-profile events. We combine vetted guarding personnel, 24/7 operations oversight, and proactive risk consultancy to protect your people and premises.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#0B132B]/80 hover:bg-[#111C38] border border-[#475569] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Structural Operational Standards Strip below Hero */}
        <div className="relative bg-[#0B132B] border-t border-[#1E293B]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="font-display text-sm font-semibold text-[#D4AF37]">24/7 Control Desk</p>
              <p className="mt-1 text-xs text-[#CBD5E1]">Continuous shift oversight and live alarm verification</p>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-[#D4AF37]">Vetted Personnel</p>
              <p className="mt-1 text-xs text-[#CBD5E1]">Structured screening, uniform discipline, and site inductions</p>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-[#D4AF37]">10 Core Disciplines</p>
              <p className="mt-1 text-xs text-[#CBD5E1]">From manned guarding and VIP escort to risk consultancy</p>
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-[#D4AF37]">Custom Post Orders</p>
              <p className="mt-1 text-xs text-[#CBD5E1]">Tailored security procedures built around each site</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview of Security Services */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9A7409] mb-2">
                Our Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0B132B]">
                Comprehensive Private Security Services
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B132B] hover:text-[#9A7409] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore All 10 Services</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Featured visual pair */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="group bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#0B132B] rounded-xl overflow-hidden transition-colors duration-150 flex flex-col"
              >
                {service.imageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B132B]">
                    <ResilientImage
                      src={service.imageUrl}
                      alt={service.imageAlt || service.title}
                      fallbackTitle={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="p-6 lg:p-7 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#9A7409]">
                      Service {service.number}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B132B]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.65] text-[#475569]">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#9A7409] cursor-pointer"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestQuote(service.title)}
                      className="text-xs font-semibold text-[#9A7409] hover:text-[#0B132B] cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Remaining 8 specialized services in clean editorial grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {additionalServices.map((service) => (
              <article
                key={service.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B132B] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors duration-150"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#9A7409]">{service.number}</p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0B132B]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-[1.6] text-[#475569]">
                    {service.shortDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B132B] hover:text-[#9A7409] self-start cursor-pointer"
                >
                  <span>Service Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="py-16 lg:py-24 bg-[#0B132B] text-white border-t border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#D4AF37]">
                Why Choose Us
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Accountable Protection Backed by Operational Discipline
              </h2>
              <p className="text-sm sm:text-base leading-[1.65] text-[#CBD5E1]">
                Dependable private security depends on preparation, clear post orders, and active supervision. We pair thoroughly vetted officers with transparent client reporting so nothing is left to chance.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
                >
                  <span>About Our Practice</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#1E293B] border-t border-b border-[#1E293B]">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.number} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-sm font-medium text-[#D4AF37]">
                      {item.number}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-7 text-sm leading-[1.6] text-[#CBD5E1]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Client Testimonials (Editable Placeholders — No Invented Claims) */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wide text-[#9A7409] mb-2">
              Client Testimonials
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132B]">
              Verified Client Feedback
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Placeholder slots ready to display approved client endorsements and contract references once supplied.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIAL_PLACEHOLDERS.map((item) => (
              <figure
                key={item.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 lg:p-7 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm leading-[1.65] text-[#334155]">
                  “{item.quote}”
                </blockquote>

                <figcaption className="pt-4 border-t border-[#E2E8F0] space-y-1">
                  <p className="text-sm font-semibold text-[#0B132B]">{item.clientName}</p>
                  <p className="text-xs text-[#475569]">
                    {item.role} · {item.organization}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Homepage Contact Information & Quick Conversion Band */}
      <section className="py-14 lg:py-20 bg-[#FFFFFF] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="bg-[#070B14] text-white rounded-2xl p-8 lg:p-12 border border-[#1E293B] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#D4AF37]">
                24/7 Security Enquiries
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Speak Directly With Our Operations &amp; Risk Team
              </h2>
              <p className="text-sm text-[#CBD5E1] max-w-xl leading-relaxed">
                Request a tailored site assessment or immediate guarding deployment quotation. Our team responds promptly across phone, email, and WhatsApp.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#E2E8F0]">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Telephone</p>
                    <p className="font-mono mt-0.5 text-[#CBD5E1]">{COMPANY_PROFILE.phonePlaceholder}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="mt-0.5 text-[#CBD5E1]">{COMPANY_PROFILE.emailPlaceholder}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Office</p>
                    <p className="mt-0.5 text-[#CBD5E1]">{COMPANY_PROFILE.addressPlaceholder}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Get a Free Quote</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#111C38] hover:bg-[#1E293B] border border-[#334155] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp Contact</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
