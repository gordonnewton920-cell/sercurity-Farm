import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_PROFILE, type PageId } from '../data/securityData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onRequestQuote: () => void;
}

const CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity & Transparency',
    desc: 'Honest security assessments, accurate incident logs, and clear service agreements with zero hidden terms.',
  },
  {
    number: '02',
    title: 'Proactive Vigilance',
    desc: 'Identifying perimeter vulnerabilities and operational gaps early rather than merely reacting after an incident.',
  },
  {
    number: '03',
    title: 'Discretion & Composure',
    desc: 'Calm, respectful engagement with employees, residents, and guests—escalating assertively only when required.',
  },
  {
    number: '04',
    title: 'Operational Accountability',
    desc: 'Every shift is backed by supervisor audits, verifiable patrol checkpoints, and 24/7 control desk oversight.',
  },
];

export function AboutPage({ onNavigate, onRequestQuote }: AboutPageProps) {
  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="bg-[#070B14] text-white py-16 lg:py-20 border-b border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-semibold text-[#D4AF37] mb-3">About Us</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Built on Discipline, Vetted Personnel, and Client Trust
          </h1>
          <p className="mt-5 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            {COMPANY_PROFILE.brandName} delivers dependable private security services tailored to the operational realities of corporate offices, commercial properties, private estates, and public events.
          </p>
        </div>
      </section>

      {/* Company Background & Image */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#9A7409]">Company Background</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B132B]">
              Raising the Standard of Private Guarding and Risk Protection
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-[#475569]">
              Organizations often face a gap between basic static guarding and high-cost consultancy. We bridge that divide by combining thoroughly screened frontline officers with structured post orders, active field supervision, and 24/7 operations center coordination.
            </p>
            <p className="text-sm sm:text-base leading-[1.7] text-[#475569]">
              Every deployment begins with a site walkthrough so our guards understand your access points, emergency procedures, and organizational culture before their first shift begins.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B132B]">
              <ResilientImage
                src="/src/assets/images/security_team_supervisors_1797408750371.jpg"
                alt="Security management team reviewing site floor plans and safety procedures"
                fallbackTitle="Management & Operations Briefing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#9A7409]">Our Mission</p>
            <h2 className="font-display text-2xl font-bold text-[#0B132B]">
              Protect People, Assets, and Continuity
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-[#475569]">
              To deliver reliable, courteous, and rigorously supervised security services that safeguard our clients’ employees, visitors, residences, and commercial operations around the clock.
            </p>
          </div>

          <div className="bg-[#0B132B] text-white border border-[#1E293B] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#D4AF37]">Our Vision</p>
            <h2 className="font-display text-2xl font-bold text-white">
              Set the Benchmark for Modern Private Security
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-[#CBD5E1]">
              To be the security partner organizations trust most for officer professionalism, rapid operational responsiveness, and transparent risk governance across every sector we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#9A7409] mb-2">Core Values</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B]">
              Principles Guiding Every Shift and Assignment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 space-y-3"
              >
                <p className="font-mono text-xs font-medium text-[#9A7409]">{val.number}</p>
                <h3 className="font-display text-lg font-bold text-[#0B132B]">{val.title}</h3>
                <p className="text-sm leading-[1.6] text-[#475569]">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Professionalism, Commitment & Editable Credentials */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#9A7409]">
              Service Commitment &amp; Staff Standards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B132B]">
              Commitment to Professionalism and Customer Satisfaction
            </h2>
            <p className="text-sm sm:text-base leading-[1.7] text-[#475569]">
              Security officers are often the very first point of contact at your reception desk, gatehouse, or event entrance. We train every member of our team in clear communication, immaculate presentation, conflict de-escalation, and emergency coordination.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                'Structured pre-deployment vetting and right-to-work verification',
                'Site-specific post orders reviewed regularly with client stakeholders',
                'Unannounced supervisor spot checks and continuous welfare monitoring',
                'Dedicated client point of contact for immediate service adjustments',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B132B]">
                  <CheckCircle2 className="w-4 h-4 text-[#9A7409] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-[#0B132B]">
                Corporate Registration &amp; Licensing
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Editable compliance fields—replace placeholders below with your verified statutory registration and industry credentials.
              </p>

              <dl className="divide-y divide-[#E2E8F0] text-xs">
                <div className="py-3 space-y-1">
                  <dt className="font-semibold text-[#0B132B]">Company Registration</dt>
                  <dd className="font-mono text-[#475569]">{COMPANY_PROFILE.registrationPlaceholder}</dd>
                </div>
                <div className="py-3 space-y-1">
                  <dt className="font-semibold text-[#0B132B]">Security Licence</dt>
                  <dd className="font-mono text-[#475569]">{COMPANY_PROFILE.licencePlaceholder}</dd>
                </div>
                <div className="py-3 space-y-1">
                  <dt className="font-semibold text-[#0B132B]">Accreditations</dt>
                  <dd className="font-mono text-[#475569]">{COMPANY_PROFILE.accreditationPlaceholder}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-[#0B132B] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
              >
                Meet Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
