import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TEAM_GROUPS, type PageId } from '../data/securityData';
import { ResilientImage } from '../components/ResilientImage';

interface TeamPageProps {
  onNavigate: (page: PageId) => void;
}

export function TeamPage({ onNavigate }: TeamPageProps) {
  return (
    <div className="animate-fade-up">
      <section className="bg-[#070B14] text-white py-16 lg:py-20 border-b border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-semibold text-[#D4AF37] mb-3">Our Team</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Leadership, Supervision, Operations, and Frontline Officers
          </h1>
          <p className="mt-5 text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            Every site relies on a clear chain of command—connecting executive leadership, mobile field supervisors, 24/7 control desk personnel, and uniformed guards on the ground.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TEAM_GROUPS.map((group) => (
            <article
              key={group.id}
              className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-[#0B132B] overflow-hidden">
                <ResilientImage
                  src={group.imageUrl}
                  alt={group.imageAlt}
                  fallbackTitle={group.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 lg:p-8 flex flex-col flex-1 justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#9A7409]">{group.subtitle}</p>
                  <h2 className="font-display text-2xl font-bold text-[#0B132B]">{group.title}</h2>
                  <p className="text-xs font-mono text-[#475569]">{group.placeholderLead}</p>
                  <p className="text-sm leading-[1.65] text-[#334155] pt-1">
                    {group.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-[#E2E8F0]">
                  {group.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#0B132B]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#9A7409] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-14 bg-[#0B132B] text-white border-t border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Interested in Joining Our Security Personnel?
            </h2>
            <p className="text-sm text-[#CBD5E1]">
              We welcome applications from disciplined security officers, supervisors, control room specialists, and close protection professionals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('careers')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Careers &amp; Apply</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
