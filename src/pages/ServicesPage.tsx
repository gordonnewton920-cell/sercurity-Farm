import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { SECURITY_SERVICES } from '../data/securityData';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  focusedServiceId: string | null;
  onRequestQuote: (serviceTitle: string) => void;
}

export function ServicesPage({ focusedServiceId, onRequestQuote }: ServicesPageProps) {
  useEffect(() => {
    if (!focusedServiceId) return;
    const el = document.getElementById(`service-${focusedServiceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusedServiceId]);

  const jumpToService = (id: string) => {
    const el = document.getElementById(`service-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="bg-[#070B14] text-white py-16 lg:py-20 border-b border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-semibold text-[#D4AF37] mb-3">Our Services</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Specialized Protection Across Every Site and Risk Profile
          </h1>
          <p className="mt-5 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            Ten dedicated physical, electronic, and advisory security services engineered to work together seamlessly under one accountable management team.
          </p>

          {/* Quick Jump Index */}
          <div className="mt-8 pt-6 border-t border-[#1E293B] flex flex-wrap gap-2">
            {SECURITY_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => jumpToService(service.id)}
                className="px-3 py-1.5 text-xs font-medium text-[#E2E8F0] hover:text-[#070B14] bg-[#0B132B] hover:bg-[#D4AF37] border border-[#1E293B] hover:border-[#D4AF37] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="font-mono mr-1.5 opacity-75">{service.number}</span>
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Separate Sections for All 10 Services */}
      <div className="divide-y divide-[#E2E8F0] bg-[#FFFFFF]">
        {SECURITY_SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={service.id}
              id={`service-${service.id}`}
              className={`py-14 lg:py-20 scroll-mt-20 ${isEven ? 'bg-[#FFFFFF]' : 'bg-[#F8FAFC]'}`}
            >
              <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className={`lg:col-span-7 space-y-5 ${!isEven && service.imageUrl ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3 text-xs font-mono font-medium text-[#9A7409]">
                    <span>Service {service.number}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132B]">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base leading-[1.7] text-[#334155]">
                    {service.fullDesc}
                  </p>

                  <div className="pt-2">
                    <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#475569] mb-3">
                      Key Operational Deliverables
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B132B]">
                          <CheckCircle2
                            className="w-4 h-4 text-[#9A7409] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-[#475569] pt-2">
                    <span className="font-semibold text-[#0B132B]">Typical Deployment: </span>
                    {service.deploymentContext}
                  </p>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(service.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Request Quote for This Service</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-5 ${!isEven && service.imageUrl ? 'lg:order-1' : ''}`}>
                  {service.imageUrl ? (
                    <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B132B]">
                      <ResilientImage
                        src={service.imageUrl}
                        alt={service.imageAlt || service.title}
                        fallbackTitle={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#0B132B] text-white p-8 lg:p-10 flex flex-col justify-between min-h-[260px]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-semibold text-[#D4AF37]">
                          {service.number}
                        </span>
                        <Shield className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
                      </div>
                      <div className="space-y-2 mt-8">
                        <p className="font-display text-lg font-semibold text-white">
                          {service.title}
                        </p>
                        <p className="text-xs leading-relaxed text-[#CBD5E1]">
                          Site-specific Standard Operating Procedures (SOPs), briefed personnel, and direct supervisor accountability.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
