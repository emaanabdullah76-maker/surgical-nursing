import React from 'react';
import {
  ArrowRight,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  Plus,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import { MEDICAL_APP_URL } from '../config';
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
  const { t } = useLanguage();
  const surgicalPatientLabel =
    surgicalDraft.step1.patientName.trim() || surgicalDraft.step1.student.trim();

  return (
    <div className="min-h-[calc(100vh-3.5rem)] w-full max-w-4xl mx-auto flex flex-col justify-between px-4 sm:px-6 pt-5 sm:pt-8 pb-6">
      <main className="flex flex-col gap-5 sm:gap-6">
        {/* 1. Top Header Card */}
        <section
          aria-label={t.home.universityHeader}
          className="bg-white rounded-[20px] p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-[#E2E8F0] flex flex-col gap-3 sm:gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div
                className="w-12 h-12 rounded-full bg-[#E6F4F1] border border-[#E2E8F0] flex items-center justify-center text-[#006A5B]"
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
              <span className="font-display text-base font-bold text-[#006A5B] leading-tight">
                {t.home.universityHeader}
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                {t.home.portalSubtitle}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-3 border-t border-[#E2E8F0]">
            <h1 className="font-display text-[30px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] font-bold text-[#0F172A] text-balance">
              {t.home.title}
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] text-pretty">
              {t.home.subtitle}
            </p>
          </div>
        </section>

        {/* 2. Two Large Elevated Selection Cards */}
        <section
          aria-label={t.nav.navAriaLabel}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
        >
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
                  <h2 className="font-display text-xl font-bold text-[#0F172A] leading-snug">
                    {t.home.surgicalTitle}
                  </h2>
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
                  <h2 className="font-display text-xl font-bold text-[#0F172A] leading-snug">
                    {t.home.medicalTitle}
                  </h2>
                  <p className="text-[13px] text-[#64748B] leading-[1.45] text-pretty">
                    {t.home.medicalDesc}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#006A5B] inline-flex items-center gap-1">
                    <span>{t.home.medicalMeta}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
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
        </section>
      </main>

      {/* 3. Subtle Footer */}
      <footer className="pt-8 pb-2 text-center">
        <p className="text-xs font-medium text-[#64748B]">
          {t.home.footer}
        </p>
      </footer>
    </div>
  );
};
