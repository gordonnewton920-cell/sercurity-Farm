import { MessageCircle } from 'lucide-react';
import { COMPANY_PROFILE, type PageId } from '../data/securityData';
import { BrandLogoMark } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappUrl = `https://wa.me/${COMPANY_PROFILE.whatsappNumberRaw}?text=${encodeURIComponent(
    'Hello, I would like to enquire about private security services.'
  )}`;

  return (
    <footer className="bg-[#070B14] text-[#CBD5E1] border-t border-[#1E293B]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1E293B]">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandLogoMark className="w-7 h-7 shrink-0" />
              <span className="font-display text-lg font-semibold text-white">
                {COMPANY_PROFILE.brandName}
              </span>
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-md">
              {COMPANY_PROFILE.tagline} Disciplined manned guarding, corporate and residential protection, remote CCTV monitoring, and security risk consultancy.
            </p>
            <div className="text-xs text-[#94A3B8] space-y-1 pt-1">
              <p>Registration: {COMPANY_PROFILE.registrationPlaceholder}</p>
              <p>Licensing: {COMPANY_PROFILE.licencePlaceholder}</p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['services', 'Services'],
                  ['team', 'Our Team'],
                  ['careers', 'Careers'],
                  ['contact', 'Contact Us'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(id);
                    }}
                    className="text-[#94A3B8] hover:text-[#D4AF37] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Direct Contact</h3>
            <div className="text-sm text-[#94A3B8] space-y-1.5">
              <p className="font-mono text-xs text-[#E2E8F0]">{COMPANY_PROFILE.phonePlaceholder}</p>
              <p>{COMPANY_PROFILE.emailPlaceholder}</p>
              <p>{COMPANY_PROFILE.addressPlaceholder}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#070B14] bg-[#D4AF37] hover:bg-[#E2C04D] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
            </div>

            <div className="pt-3 flex items-center gap-5 text-xs text-[#94A3B8]">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                X / Twitter
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} {COMPANY_PROFILE.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('privacy');
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('terms');
              }}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
