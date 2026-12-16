import { COMPANY_PROFILE, type PageId } from '../data/securityData';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (page: PageId) => void;
}

export function LegalPage({ mode, onNavigate }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="animate-fade-up bg-[#FFFFFF] py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-10 space-y-8">
        <div className="border-b border-[#E2E8F0] pb-6">
          <p className="text-xs font-semibold text-[#9A7409] mb-2">Legal Information</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B132B]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h1>
          <p className="mt-2 text-xs text-[#475569]">
            Template policy notice for {COMPANY_PROFILE.brandName} ({COMPANY_PROFILE.registrationPlaceholder}). Review with legal counsel before publication.
          </p>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-sm leading-[1.7] text-[#334155]">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B132B]">
                1. Information Collected Through Enquiry &amp; Career Forms
              </h2>
              <p>
                When you submit a quotation request, general contact enquiry, or career application (including uploaded CV documents), we collect your contact details and project or employment information solely to respond to your request or assess your candidacy.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B132B]">
                2. Google Maps Integration &amp; Third-Party Services
              </h2>
              <p>
                This website integrates Google Maps features and content to display our office location. Use of Google Maps features is subject to the{' '}
                <a
                  href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium text-[#0B132B]"
                >
                  Google Maps End User Additional Terms of Service
                </a>{' '}
                and the{' '}
                <a
                  href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium text-[#0B132B]"
                >
                  Google Privacy Policy
                </a>.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B132B]">
                3. Data Retention &amp; Contact
              </h2>
              <p>
                We retain enquiry and recruitment records only for as long as necessary for legitimate business and statutory compliance purposes. To request access, correction, or deletion of personal data, contact {COMPANY_PROFILE.emailPlaceholder}.
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-sm leading-[1.7] text-[#334155]">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B132B]">
                1. Website Use &amp; Service Quotations
              </h2>
              <p>
                Information published on this website describes the general scope of security services provided by {COMPANY_PROFILE.brandName}. All formal deployments, patrol schedules, and service-level agreements are governed exclusively by a signed written client contract following site risk assessment.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B132B]">
                2. Licensing &amp; Regulatory Information
              </h2>
              <p>
                Statutory company registration ({COMPANY_PROFILE.registrationPlaceholder}) and applicable private security authority licences ({COMPANY_PROFILE.licencePlaceholder}) must be verified and inserted by the company administrator prior to live deployment.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B132B]">
                3. Mapping &amp; External Links
              </h2>
              <p>
                Interactive office map functionality is powered by Google Maps Platform and governed by Google’s Terms of Service. External links such as WhatsApp and social media profiles are provided for communication convenience.
              </p>
            </section>
          </div>
        )}

        <div className="pt-6 border-t border-[#E2E8F0] flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate(isPrivacy ? 'terms' : 'privacy')}
            className="text-xs font-semibold text-[#0B132B] hover:text-[#9A7409] underline underline-offset-4 cursor-pointer"
          >
            {isPrivacy ? 'Read Terms & Conditions' : 'Read Privacy Policy'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-xs font-semibold text-[#0B132B] hover:text-[#9A7409] underline underline-offset-4 cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
