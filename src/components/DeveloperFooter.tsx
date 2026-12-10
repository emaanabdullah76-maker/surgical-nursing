import React, { useEffect, useState } from 'react';
import { ExternalLink, GraduationCap, User, X } from 'lucide-react';
import { DEVELOPER_FB_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';

export const DeveloperFooter: React.FC = () => {
  const { t } = useLanguage();
  const [showDevModal, setShowDevModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowDevModal(false);
      }
    };
    if (showDevModal) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showDevModal]);

  return (
    <>
      <footer className="no-print w-full py-5 px-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
        <p className="text-xs font-medium text-[#64748B]">
          {t.home.footer}
        </p>
        <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">
          •
        </span>
        <button
          id="developer-contact-btn"
          type="button"
          onClick={() => setShowDevModal(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F4F1] text-[#006A5B] text-xs font-semibold border border-[#006A5B]/20 hover:bg-[#006A5B] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B]"
        >
          <User className="w-3 h-3" aria-hidden="true" />
          <span>{t.home.devContact}</span>
        </button>
      </footer>

      {showDevModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
          onClick={() => setShowDevModal(false)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white rounded-[24px] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-[#E2E8F0] flex flex-col gap-5 relative animate-in zoom-in-95 duration-150"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <h3 id="dev-modal-title" className="font-display text-base font-bold text-[#0F172A]">
                {t.home.devModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowDevModal(false)}
                aria-label={t.home.close}
                className="w-8 h-8 rounded-full bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Content */}
            <div className="flex flex-col items-center text-center gap-3 py-1">
              <div className="w-16 h-16 rounded-full bg-[#E6F4F1] border-2 border-[#006A5B]/20 flex items-center justify-center text-[#006A5B] shadow-inner">
                <GraduationCap className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-1">
                <h4 className="font-display text-lg font-bold text-[#0F172A]">
                  {t.home.devName}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#64748B] max-w-[260px] leading-relaxed">
                  {t.home.devRole}
                </p>
              </div>

              {/* Single Clickable Facebook Link */}
              <a
                href={DEVELOPER_FB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 p-3.5 rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-[#E6F4F1] hover:border-[#006A5B]/40 transition-colors flex items-center justify-between gap-3 text-start group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    f
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-semibold text-[#0F172A] group-hover:text-[#006A5B] transition-colors truncate">
                      {t.home.devFbLabel}
                    </span>
                    <span className="text-[11px] text-[#64748B] truncate">
                      facebook.com/share
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#64748B] group-hover:text-[#006A5B] shrink-0 rtl:rotate-180" />
              </a>
            </div>

            {/* Bottom Close Button */}
            <button
              type="button"
              onClick={() => setShowDevModal(false)}
              className="w-full min-h-[42px] px-4 py-2.5 rounded-[14px] bg-[#006A5B] text-white text-sm font-semibold hover:bg-[#005549] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B]"
            >
              {t.home.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
