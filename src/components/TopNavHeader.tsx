import React from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { MAIN_PORTAL_URL, MEDICAL_APP_URL, PEDIATRIC_APP_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';
import type { RotationType } from '../types/clinical';

interface TopNavHeaderProps {
  activeRotation: RotationType;
  onNavigateHome: () => void;
  onSelectSurgical: () => void;
  onResetCurrent?: () => void;
}

export const TopNavHeader: React.FC<TopNavHeaderProps> = ({
  activeRotation,
  onNavigateHome,
  onSelectSurgical,
  onResetCurrent,
}) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="no-print sticky top-0 z-30 bg-white/94 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="font-display text-xs sm:text-sm md:text-base font-bold tracking-tight text-[#0F172A] hover:text-[#0369A1] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-sm flex items-center gap-1.5 sm:gap-2"
        >
          <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-[#0369A1] shrink-0" aria-hidden="true" />
          <span className="truncate max-w-[190px] sm:max-w-none">{t.nav.brand}</span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={t.nav.navAriaLabel}
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#475569]"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
              activeRotation === 'home'
                ? 'border-[#0369A1] text-[#0369A1] font-semibold'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={onSelectSurgical}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
              activeRotation === 'surgical'
                ? 'border-[#0369A1] text-[#0369A1] font-semibold'
                : 'border-transparent hover:text-[#0F172A]'
            }`}
          >
            {t.nav.surgicalRotation}
          </button>
          <a
            href={MEDICAL_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#0369A1] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
          >
            <span>{t.nav.medicalRotation}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={PEDIATRIC_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-[#0369A1] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
          >
            <span>{t.home.pediatricTitle}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: Compact "← Home" portal back button + EN | کوردی toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            id="portal-home-back-btn"
            href={MAIN_PORTAL_URL}
            onClick={(e) => {
              e.preventDefault();
              window.location.href = MAIN_PORTAL_URL;
            }}
            className="inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-[#E0F2FE] text-[#0369A1] border border-[#0369A1]/20 hover:bg-[#0369A1] hover:text-white transition-colors duration-150 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
          >
            <span>{t.nav.mainPortalHome}</span>
          </a>

          <div
            role="group"
            aria-label={t.nav.toggleAriaLabel}
            dir="ltr"
            className="inline-flex items-center p-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] shrink-0"
          >
            <button
              id="lang-en-btn"
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                lang === 'en'
                  ? 'bg-[#0369A1] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
            <button
              id="lang-ku-btn"
              type="button"
              aria-pressed={lang === 'ku'}
              onClick={() => setLang('ku')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none font-['Noto_Sans_Arabic',sans-serif] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                lang === 'ku'
                  ? 'bg-[#0369A1] text-white shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              کوردی
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
