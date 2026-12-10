import React from 'react';
import {
  ArrowRight,
  Baby,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Plus,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import {
  MATERNITY_APP_URL,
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
  const { t } = useLanguage();

  const surgicalPatientLabel =
    surgicalDraft.step1.patientName.trim() || surgicalDraft.step1.student.trim();

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col px-4 sm:px-6 pt-5 sm:pt-8 pb-4 portal-transition">
      <main className="flex flex-col gap-6 sm:gap-7">
        {/* 1. Top Header Card (Stage 2 + Stage 3) */}
        <section
          aria-label={t.home.universityHeader}
          className="bg-white rounded-[20px] p-5 sm:p-7 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3 sm:gap-4 transition-all duration-150"
        >
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div
                className="w-12 h-12 rounded-full bg-[#E0F2FE] border border-[#0369A1]/20 flex items-center justify-center text-[#0369A1]"
                aria-label={t.home.emblemAria}
              >
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div
                className="w-5 h-5 rounded-full bg-[#0369A1] text-white flex items-center justify-center border-2 border-white absolute -bottom-0.5 -end-0.5 shadow-sm"
                aria-hidden="true"
              >
                <Plus className="w-3 h-3 stroke-[3]" />
              </div>
            </div>

            <div className="flex flex-col min-w-0">
              <span className="font-display text-sm sm:text-base font-bold text-[#0369A1] leading-tight">
                {t.home.universityHeader}
              </span>
              <span className="text-xs font-medium text-[#475569]">
                {t.home.portalSubtitle}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 pt-3 border-t border-[#E2E8F0]">
            <h1 className="font-display text-[28px] sm:text-[34px] leading-[1.15] tracking-[-0.02em] font-bold text-[#0F172A] text-balance">
              {t.home.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] text-pretty">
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
                <span className="w-2.5 h-2.5 rounded-full bg-[#0369A1]" aria-hidden="true" />
                <h2
                  id="stage-2-heading"
                  className="font-display text-sm sm:text-base font-bold text-[#0F172A] tracking-tight"
                >
                  {t.home.stage2Section}
                </h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
                {t.home.stage2Badge}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Card 1: Surgical Rotation */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] portal-card-interactive flex flex-col justify-between gap-4">
                <button
                  id="surgical-rotation-card"
                  type="button"
                  onClick={onStartSurgical}
                  className="w-full text-start flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E0F2FE] border border-[#0369A1]/20 flex items-center justify-center text-[#0369A1] shrink-0"
                      aria-hidden="true"
                    >
                      <ClipboardList className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.surgicalTitle}
                      </h3>
                      <p className="text-[13px] text-[#475569] leading-[1.45] text-pretty">
                        {t.home.surgicalDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0369A1] tabular-nums">
                        {t.home.surgicalMeta}
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0369A1] shrink-0 self-center"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                  </span>
                </button>

                {hasSurgicalProgress && (
                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#475569] truncate">
                      {t.home.savedDraft}
                      {surgicalPatientLabel ? `: ${surgicalPatientLabel}` : ''}
                    </span>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={onResetSurgical}
                        className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#EF4444] transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.home.clear}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onStartSurgical}
                        className="font-semibold text-[#0369A1] hover:underline"
                      >
                        {t.home.resume}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Card 2: Medical Rotation (External Link) */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] portal-card-interactive flex flex-col justify-between gap-4">
                <a
                  id="medical-rotation-card"
                  href={MEDICAL_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-start flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E0F2FE] border border-[#0369A1]/20 flex items-center justify-center text-[#0369A1] shrink-0"
                      aria-hidden="true"
                    >
                      <Stethoscope className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.medicalTitle}
                      </h3>
                      <p className="text-[13px] text-[#475569] leading-[1.45] text-pretty">
                        {t.home.medicalDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0369A1] inline-flex items-center gap-1">
                        <span>{t.home.medicalMeta}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0369A1] shrink-0 self-center"
                    aria-hidden="true"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 2: 3rd Stage · Pediatric & Maternal Clinics */}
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
              {/* Card 3: Pediatric Nursing Clinic */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] portal-card-interactive flex flex-col justify-between gap-4">
                <a
                  id="pediatric-clinic-card"
                  href={PEDIATRIC_APP_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = PEDIATRIC_APP_URL;
                  }}
                  className="w-full text-start flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E0F2FE] border border-[#0369A1]/20 flex items-center justify-center text-[#0369A1] shrink-0"
                      aria-hidden="true"
                    >
                      <Baby className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.pediatricTitle}
                      </h3>
                      <p className="text-[13px] text-[#475569] leading-[1.45] text-pretty">
                        {t.home.pediatricDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0369A1] inline-flex items-center gap-1">
                        <span>{t.home.pediatricMeta}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0369A1] shrink-0 self-center"
                    aria-hidden="true"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>

              {/* Card 4: Maternal & Neonatal Clinic */}
              <div className="bg-white rounded-[20px] p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] portal-card-interactive flex flex-col justify-between gap-4">
                <a
                  id="maternity-clinic-card"
                  href={MATERNITY_APP_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = MATERNITY_APP_URL;
                  }}
                  className="w-full text-start flex items-start justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-[14px]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className="w-12 h-12 rounded-[14px] bg-[#E0F2FE] border border-[#0369A1]/20 flex items-center justify-center text-[#0369A1] shrink-0"
                      aria-hidden="true"
                    >
                      <HeartHandshake className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                        {t.home.maternityTitle}
                      </h3>
                      <p className="text-[13px] text-[#475569] leading-[1.45] text-pretty">
                        {t.home.maternityDesc}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0369A1] inline-flex items-center gap-1">
                        <span>{t.home.maternityMeta}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0369A1] shrink-0 self-center"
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
    </div>
  );
};
