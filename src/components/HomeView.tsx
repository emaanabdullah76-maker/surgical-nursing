import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Baby,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Plus,
  RotateCcw,
  Stethoscope,
  User,
  X,
} from 'lucide-react';
import {
  DEVELOPER_FB_URL,
  MEDICAL_APP_URL,
  PEDIATRIC_APP_URL,
} from '../config';
import { useLanguage } from '../context/LanguageContext';
import type { SurgicalAssessmentDraft } from '../types/clinical';

interface HomeViewProps {
  surgicalDraft: SurgicalAssessmentDraft;
  hasSurgicalProgress: boolean;
  onStartSurgical: () => void;
  onResetSurgical: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  surgicalDraft,
  hasSurgicalProgress,
  onStartSurgical,
  onResetSurgical,
}) => {
  const { isRtl, t } = useLanguage();
  const [showDevModal, setShowDevModal] = useState(false);

  const surgicalPatientLabel =
    surgicalDraft.step1.patientName.trim() || surgicalDraft.step1.student.trim();

  // Close modal on Escape key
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
    <div className="min-h-[calc(100vh-3.5rem)] w-full max-w-4xl mx-auto flex flex-col justify-between px-4 sm:px-6 pt-5 sm:pt-8 pb-8">
      <main className="flex flex-col gap-6 sm:gap-7">
        {/* 1. Top Header Card (Stage 2 + Stage 3) */}
        <section
          aria-label={t.home.universityHeader}
          className="bg-white rounded-[20px] p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0] flex flex-col gap-3 sm:gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div
                className="w-12 h-12 rounded-full bg-[#E6F4F1] border border-[#006A5B]/20 flex items-center justify-center text-[#006A5B]"
                aria-label={t.home.emblemAria}
              >
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div
                className="w-5 h-5 rounded-full bg-[#006A5B] text-white flex items-center justify-center border-2 border-white absolute -bottom-0.5 -end-0.5 shadow-sm"
                aria-hidden="true"
              >
                <Plus className="w-3 h-3 stroke-[3]" />
              </div>
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-display text-sm sm:text-base font-bold text-[#006A5B] leading-tight">
                {t.home.universityHeader}
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                {t.home.portalSubtitle}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-3 border-t border-[#E2E8F0]">
            <h1 className="font-display text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] font-bold text-[#0F172A] text-balance">
              {t.home.title}
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] text-pretty">
              {t.home.subtitle}
            </p>
          </div>
        </section>

        {/* 2. Group Rotations Cleanly by Stage */}
        <div className="flex flex-col gap-6 sm:gap-7">
          {/* SECTION 1: 2nd Stage · Adult Clinic */}
          <section aria-labelledby="stage-2-heading" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#006A5B]" aria-hidden="true" />
                <h2
                  id="stage-2-heading"
                  className="font-display text-sm sm:text-base font-bold text-[#0F172A] tracking-tight"
                >
                  {t.home.stage2Section}
                </h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4F1] text-[#006A5B] text-xs font-semibold">
                {t.home.stage2Badge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Card 1: Surgical Rotation */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0] hover:border-[#006A5B]/60 transition-colors duration-150 flex flex-col justify-between gap-4">
                <button
                  id="surgical-rotation-card"
                  type="button"
                  onClick={onStartSurgical}
                  className="w-full text-start flex items-start justify-between gap-3 active:scale-[0.99] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E6F4F1] border border-[#006A5B]/20 flex items-center justify-center text-[#006A5B] shrink-0"
                      aria-hidden="true"
                    >
                      <ClipboardList className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.surgicalTitle}
                      </h3>
                      <p className="text-[13px] text-[#64748B] leading-[1.45] text-pretty">
                        {t.home.surgicalDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#006A5B] tabular-nums">
                        {t.home.surgicalMeta}
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#006A5B] shrink-0 self-center"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                  </span>
                </button>

                {hasSurgicalProgress && (
                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#64748B] truncate">
                      {t.home.savedDraft}
                      {surgicalPatientLabel ? `: ${surgicalPatientLabel}` : ''}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={onResetSurgical}
                        className="inline-flex items-center gap-1 font-medium text-[#64748B] hover:text-[#EF4444] transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.home.clear}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onStartSurgical}
                        className="font-semibold text-[#006A5B] hover:underline"
                      >
                        {t.home.resume}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: Medical Rotation (External Link) */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0] hover:border-[#006A5B]/60 transition-colors duration-150 flex flex-col justify-between gap-4">
                <a
                  id="medical-rotation-card"
                  href={MEDICAL_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-start flex items-start justify-between gap-3 active:scale-[0.99] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E6F4F1] border border-[#006A5B]/20 flex items-center justify-center text-[#006A5B] shrink-0"
                      aria-hidden="true"
                    >
                      <Stethoscope className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.medicalTitle}
                      </h3>
                      <p className="text-[13px] text-[#64748B] leading-[1.45] text-pretty">
                        {t.home.medicalDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#006A5B] inline-flex items-center gap-1">
                        <span>{t.home.medicalMeta}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#006A5B] shrink-0 self-center"
                    aria-hidden="true"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 2: 3rd Stage · Pediatric Clinic */}
          <section aria-labelledby="stage-3-heading" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                <h2
                  id="stage-3-heading"
                  className="font-display text-sm sm:text-base font-bold text-[#0F172A] tracking-tight"
                >
                  {t.home.stage3Section}
                </h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold border border-blue-100">
                {t.home.stage3Badge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Card 3: Pediatric Nursing Clinic (External Link) */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0] hover:border-[#006A5B]/60 transition-colors duration-150 flex flex-col justify-between gap-4">
                <a
                  id="pediatric-clinic-card"
                  href={PEDIATRIC_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-start flex items-start justify-between gap-3 active:scale-[0.99] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E6F4F1] border border-[#006A5B]/20 flex items-center justify-center text-[#006A5B] shrink-0"
                      aria-hidden="true"
                    >
                      <Baby className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.pediatricTitle}
                      </h3>
                      <p className="text-[13px] text-[#64748B] leading-[1.45] text-pretty">
                        {t.home.pediatricDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#006A5B] inline-flex items-center gap-1">
                        <span>{t.home.pediatricMeta}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#006A5B] shrink-0 self-center"
                    aria-hidden="true"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* 3. Humble Footer & Developer Contact Pill */}
      <footer className="pt-10 pb-2 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
        <p className="text-xs font-medium text-[#64748B]">
          {t.home.footer}
        </p>
        <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">
          •
        </span>
        <button
          type="button"
          onClick={() => setShowDevModal(true)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F4F1] text-[#006A5B] text-xs font-semibold border border-[#006A5B]/20 hover:bg-[#006A5B] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A5B]"
        >
          <User className="w-3 h-3" aria-hidden="true" />
          <span>{t.home.devContact}</span>
        </button>
      </footer>

      {/* 4. Clean iOS-style Developer Info Modal Card */}
      {showDevModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-modal-title"
          onClick={() => setShowDevModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-150"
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

              {/* Facebook Clickable Card Link */}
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
    </div>
  );
};
