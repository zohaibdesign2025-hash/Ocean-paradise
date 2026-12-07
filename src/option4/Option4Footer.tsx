import React, { useState } from 'react';
import {
  DINING_VENUES,
  RESORT_CONTACT,
  RESORT_LOGO,
  ROOM_CATEGORIES,
} from '../data/resortData';
import { FooterSocialLinks } from '../components/SocialLinksBar';
import { TripAdvisorWidget } from '../components/TripAdvisorWidget';
import { HolidayCheckWidget } from '../components/HolidayCheckWidget';
import { TrustYouWidget } from '../components/TrustYouWidget';
import { MobileFooterAccordion } from '../components/MobileFooterAccordion';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4FooterProps {
  onSelectRoom: (roomId: string) => void;
  onSelectDining: (venueId: string) => void;
  onNavigateSection: (selector: string) => void;
  onOpenAccommodation?: () => void;
  onOpenContact?: () => void;
  onLogoClick?: () => void;
  includeCommunityLink?: boolean;
  showLowerNavStrip?: boolean;
}

export const Option4Footer: React.FC<Option4FooterProps> = ({
  onSelectRoom,
  onSelectDining,
  onNavigateSection,
  onOpenAccommodation,
  onOpenContact,
  onLogoClick,
  includeCommunityLink = true,
  showLowerNavStrip = false,
}) => {
  const { t } = useLanguage();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <footer className="bg-[#f7fafb] border-t border-slate-200 text-[#475569]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-8">
        {/* 4-Column Directory (Plus / Minus Accordion on Mobile, 4-Column Grid on Tablet/Desktop) */}
        <div className="border-t sm:border-t-0 border-slate-200 sm:grid sm:grid-cols-4 sm:gap-8 pb-6 sm:pb-12 text-[13px] sm:text-xs font-light leading-relaxed">
          {/* Section 1: Accommodation */}
          <MobileFooterAccordion
            id="opt4-rooms"
            title={t.footer.sections.accommodation}
            isOpen={Boolean(openSections.rooms)}
            onToggle={() => toggleSection('rooms')}
          >
            <ul className="space-y-0.5 sm:space-y-1.5">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.id}>
                  <a
                    href={`#room-${room.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectRoom(room.id);
                    }}
                    className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                  >
                    {t.rooms[room.id]?.name ?? room.name}
                  </a>
                </li>
              ))}
            </ul>
          </MobileFooterAccordion>

          {/* Section 2: Dining & Bars */}
          <MobileFooterAccordion
            id="opt4-dining"
            title={t.footer.sections.dining}
            isOpen={Boolean(openSections.dining)}
            onToggle={() => toggleSection('dining')}
          >
            <ul className="space-y-0.5 sm:space-y-1.5">
              {DINING_VENUES.map((venue) => (
                <li key={venue.id}>
                  <a
                    href="#opt4-explore"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectDining(venue.id);
                    }}
                    className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                  >
                    {t.dining[venue.id]?.name ?? venue.name}
                  </a>
                </li>
              ))}
            </ul>
          </MobileFooterAccordion>

          {/* Section 3: The Resort */}
          <MobileFooterAccordion
            id="opt4-resort"
            title={t.footer.sections.resort}
            isOpen={Boolean(openSections.resort)}
            onToggle={() => toggleSection('resort')}
          >
            <ul className="space-y-0.5 sm:space-y-1.5">
              <li>
                <a
                  href="#opt4-welcome"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-welcome');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.aboutResort}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-wellness"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-wellness');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.spaWellness}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-explore"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-explore');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.sportsRec}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-weddings"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-weddings');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.weddingsHoneymoons}
                </a>
              </li>
            </ul>
          </MobileFooterAccordion>

          {/* Section 4: Explore & Contact */}
          <MobileFooterAccordion
            id="opt4-explore"
            title={t.footer.sections.explore}
            isOpen={Boolean(openSections.explore)}
            onToggle={() => toggleSection('explore')}
          >
            <ul className="space-y-0.5 sm:space-y-1.5">
              <li>
                <a
                  href="#opt4-offers-scroll"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-offers-scroll');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.specialOffers}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-gallery');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.gallery}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-about-scroll"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#opt4-about-scroll');
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.exploreZanzibar}
                </a>
              </li>
              {includeCommunityLink && (
                <li>
                  <a
                    href="#opt4-contact-info-scroll"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('#opt4-contact-info-scroll');
                    }}
                    className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                  >
                    {t.footer.communityProject}
                  </a>
                </li>
              )}
              <li>
                <a
                  href="#contact-us"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenContact) {
                      onOpenContact();
                    } else {
                      onNavigateSection('#opt4-contact-info-scroll');
                    }
                  }}
                  className="min-h-[40px] sm:min-h-0 flex items-center sm:inline hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.contactUs}
                </a>
              </li>
            </ul>
          </MobileFooterAccordion>
        </div>

        {/* Center Brand & Contact Row */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-6 items-center py-7 sm:py-8 sm:border-t border-b border-slate-200 text-[11px] uppercase tracking-wider">
          <div className="text-center md:text-left text-[#596575] leading-relaxed order-2 md:order-1">
            <p>KIWENGWA ROAD, PWANI MCHANGANI,</p>
            <p>NORTH EAST COAST, ZANZIBAR,</p>
            <p>TANZANIA</p>
          </div>

          <div className="flex flex-col items-center justify-center gap-3.5 order-1 md:order-2">
            {onLogoClick ? (
              <button
                type="button"
                onClick={onLogoClick}
                aria-label="Return to Home"
                className="cursor-pointer"
              >
                <img
                  src={RESORT_LOGO}
                  alt="Ocean Paradise Resort & Spa Zanzibar"
                  width={150}
                  height={56}
                  className="h-11 w-auto object-contain"
                />
              </button>
            ) : (
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                width={150}
                height={56}
                className="h-11 w-auto object-contain"
              />
            )}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-2.5">
              <TripAdvisorWidget variant="arch-badge" />
              <HolidayCheckWidget variant="arch-badge" />
              <TrustYouWidget variant="arch-badge" />
            </div>
          </div>

          <div className="text-center md:text-right space-y-2 order-3">
            <p className="tabular-nums">
              <a
                href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                className="text-[#1f335c] hover:text-[#00afc0] font-medium transition-colors inline-block py-1 sm:py-0"
              >
                {RESORT_CONTACT.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${RESORT_CONTACT.email}`}
                className="text-[#1f335c] hover:text-[#00afc0] transition-colors break-all inline-block py-1 sm:py-0"
              >
                {RESORT_CONTACT.email}
              </a>
            </p>
            <FooterSocialLinks variant="arch-light" />
          </div>
        </div>

        {/* Centered Lower Nav Strip (Desktop/Tablet; on mobile these links live in the Plus/Minus menus above) */}
        {showLowerNavStrip && (
          <div className="hidden sm:flex py-6 flex-wrap items-center justify-center gap-5 sm:gap-7 text-[10px] font-normal tracking-[0.16em] uppercase text-[#596575]">
            <a
              href="#opt4-highlights"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenAccommodation) {
                  onOpenAccommodation();
                } else {
                  onNavigateSection('#opt4-highlights');
                }
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.accommodation}
            </a>
            <a
              href="#opt4-explore"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#opt4-explore');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.dining}
            </a>
            <a
              href="#opt4-offers-scroll"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#opt4-offers-scroll');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.specialOffers}
            </a>
            <a
              href="#opt4-weddings"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#opt4-weddings');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.footer.weddingsHoneymoons}
            </a>
            <a
              href="#opt4-gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#opt4-gallery');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.footer.gallery}
            </a>
            <a
              href="#opt4-about-scroll"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#opt4-about-scroll');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.exploreZanzibar}
            </a>
            <a
              href="#opt4-wellness"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#opt4-wellness');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.footer.spaWellness}
            </a>
          </div>
        )}

        <div className="pt-4 sm:border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-[11px] text-[#596575]">
          <p>
            © {new Date().getFullYear()} Ocean Paradise Resort &amp; Spa Zanzibar. {t.footer.rights}
          </p>
          <p className="text-[#1f335c] font-medium">{t.footer.region}</p>
        </div>
      </div>
    </footer>
  );
};
