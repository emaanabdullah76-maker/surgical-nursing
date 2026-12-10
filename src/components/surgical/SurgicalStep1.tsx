import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, RotateCcw, UserCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSurgical } from '../../context/SurgicalContext';
import { BLOOD_GROUPS } from '../../data/clinicalConstants';
import type {
  BloodGroupOption,
  HistorySourceOption,
  SexOption,
  SurgicalAssessmentDraft,
} from '../../types/clinical';
import { isBannedStudentName } from '../../utils/nameValidation';

interface SurgicalStep1Props {
  onBackHome: () => void;
  onNext: () => void;
}

export const SurgicalStep1: React.FC<SurgicalStep1Props> = ({
  onBackHome,
  onNext,
}) => {
  const { surgicalData, updateStep1, resetSurgical } = useSurgical();
  const { t } = useLanguage();
  const [studentTouched, setStudentTouched] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const s1 = surgicalData.step1;

  const isStudentBanned = isBannedStudentName(s1.student);
  const showStudentError = (studentTouched || s1.student.length > 0) && isStudentBanned;

  const handleDobChange = (dobValue: string) => {
    const patch: Partial<SurgicalAssessmentDraft['step1']> = { dob: dobValue };
    if (dobValue && !s1.age.trim()) {
      const birthDate = new Date(dobValue);
      const today = new Date();
      if (!Number.isNaN(birthDate.getTime()) && birthDate <= today) {
        let calculatedAge = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          calculatedAge--;
        }
        if (calculatedAge >= 0 && calculatedAge <= 120) {
          patch.age = String(calculatedAge);
        }
      }
    }
    updateStep1(patch);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isStudentBanned) {
      setStudentTouched(true);
      document.getElementById('student-input')?.focus();
      return;
    }
    onNext();
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] portal-transition w-full max-w-4xl mx-auto flex flex-col justify-between">
      <div className="flex flex-col gap-3.5 px-4 pt-4 pb-6">
        {/* 1. Top Progress Bar + New Patient Button */}
        <header className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[#0369A1] tabular-nums">
              {t.step1.progressText}
            </span>
            <button
              id="new-patient-btn"
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[14px] bg-white border border-[#E2E8F0] text-[#0369A1] text-xs font-semibold shadow-sm hover:bg-[#E0F2FE] active:scale-[0.98] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.step1.newPatientBtn}</span>
            </button>
          </div>
          <div className="flex items-center gap-2.5">
            <div
              role="progressbar"
              aria-valuenow={1}
              aria-valuemin={1}
              aria-valuemax={3}
              aria-label={t.step1.progressAria}
              className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden"
            >
              <div className="h-full w-1/3 bg-[#0369A1] rounded-full transition-all duration-200" />
            </div>
            <span className="text-xs font-semibold text-[#64748B] tabular-nums shrink-0">
              33%
            </span>
          </div>
        </header>

        <form
          id="surgical-step1-form"
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
          noValidate
        >
          {/* 2. Card 1: Clinical Header & Patient Info */}
          <section
            aria-labelledby="patient-info-title"
            className="lg:col-span-7 bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#E2E8F0]">
              <span
                className="w-8 h-8 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <UserCheck className="w-4 h-4" />
              </span>
              <div>
                <h1 id="patient-info-title" className="font-display text-lg font-bold text-[#0F172A]">
                  {t.step1.cardTitle}
                </h1>
                <p className="text-xs font-medium text-[#64748B]">
                  {t.step1.cardSubtitle}
                </p>
              </div>
            </div>

            {/* Student & Examiner */}
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">
                  {t.step1.student} <span className="text-[#EF4444]" aria-hidden="true">*</span>
                </span>
                <input
                  id="student-input"
                  name="student"
                  type="text"
                  required
                  aria-invalid={showStudentError}
                  aria-describedby={showStudentError ? 'student-error' : undefined}
                  value={s1.student}
                  onBlur={() => setStudentTouched(true)}
                  onChange={(e) => {
                    updateStep1({ student: e.target.value });
                  }}
                  placeholder={t.step1.studentPlaceholder}
                  className={`w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border focus:bg-white focus:ring-2 focus:outline-none transition-colors ${
                    showStudentError
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20'
                      : 'border-[#E2E8F0] focus:border-[#0369A1] focus:ring-[#0369A1]/20'
                  }`}
                />
              </label>

              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.examiner}</span>
                <input
                  id="examiner-input"
                  name="examiner"
                  type="text"
                  value={s1.examiner}
                  onChange={(e) => updateStep1({ examiner: e.target.value })}
                  placeholder={t.step1.examinerPlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none transition-colors"
                />
              </label>
            </div>

            {showStudentError && (
              <p
                id="student-error"
                role="alert"
                className="flex items-center gap-1.5 text-xs font-medium text-[#EF4444] bg-[#FEF2F2] border border-[#EF4444]/30 px-3 py-2 rounded-[14px] -mt-1"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.step1.bannedStudentError}</span>
              </p>
            )}

            {/* Rotation & Ward */}
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.rotation}</span>
                <input
                  id="rotation-input"
                  name="rotation"
                  type="text"
                  value={s1.rotation}
                  onChange={(e) => updateStep1({ rotation: e.target.value })}
                  placeholder={t.step1.rotationPlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.ward}</span>
                <input
                  id="ward-input"
                  name="ward"
                  type="text"
                  value={s1.ward}
                  onChange={(e) => updateStep1({ ward: e.target.value })}
                  placeholder={t.step1.wardPlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none transition-colors"
                />
              </label>
            </div>

            {/* Patient Name */}
            <label className="w-full flex flex-col gap-1">
              <span className="text-[13px] font-semibold text-[#0F172A]">{t.step1.patientName}</span>
              <input
                id="patient-name-input"
                name="patientName"
                type="text"
                value={s1.patientName}
                onChange={(e) => updateStep1({ patientName: e.target.value })}
                placeholder={t.step1.patientNamePlaceholder}
                className="w-full min-h-[42px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-sm px-3.5 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none transition-colors"
              />
            </label>

            {/* Age / Sex + DOB */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_148px] gap-2.5 items-start">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.ageSex}</span>
                <div className="flex items-center min-h-[42px] bg-[#F8FAFC] rounded-[14px] border border-[#E2E8F0] px-2.5 py-1.5 gap-2 focus-within:bg-white focus-within:border-[#0369A1] focus-within:ring-2 focus-within:ring-[#0369A1]/20">
                  <input
                    id="age-input"
                    name="age"
                    type="number"
                    min={0}
                    max={120}
                    inputMode="numeric"
                    value={s1.age}
                    onChange={(e) => updateStep1({ age: e.target.value })}
                    placeholder={t.step1.agePlaceholder}
                    aria-label={t.step1.ageAria}
                    className="w-12 min-w-0 bg-transparent border-0 text-[#0F172A] placeholder:text-[#64748B] text-[13px] font-mono tabular-nums p-0.5 focus:outline-none focus:ring-0"
                  />
                  <span className="text-[#CBD5E1] font-semibold select-none shrink-0" aria-hidden="true">/</span>
                  <div className="grid grid-cols-2 gap-1.5 flex-1" role="radiogroup" aria-label={t.step1.sexAria}>
                    {(['Male', 'Female'] as Exclude<SexOption, ''>[]).map((option) => {
                      const active = s1.sex === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => updateStep1({ sex: active ? '' : option })}
                          className={`px-2 py-1.5 rounded-[10px] border text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                            active
                              ? 'border-[#0369A1] bg-[#0369A1] text-white'
                              : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#E0F2FE]/60'
                          }`}
                        >
                          {t.step1.sexOptions[option]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.dob}</span>
                <input
                  id="dob-input"
                  name="dob"
                  type="date"
                  value={s1.dob}
                  onChange={(e) => handleDobChange(e.target.value)}
                  className="w-full min-h-[42px] bg-[#F8FAFC] text-[#0F172A] text-[13px] font-mono tabular-nums px-2.5 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                />
              </label>
            </div>

            {/* Occupation & Place */}
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.occupation}</span>
                <input
                  id="occupation-input"
                  name="occupation"
                  type="text"
                  value={s1.occupation}
                  onChange={(e) => updateStep1({ occupation: e.target.value })}
                  placeholder={t.step1.occupationPlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.place}</span>
                <input
                  id="place-input"
                  name="place"
                  type="text"
                  value={s1.place}
                  onChange={(e) => updateStep1({ place: e.target.value })}
                  placeholder={t.step1.placePlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                />
              </label>
            </div>

            {/* MRN & ID */}
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.mrn}</span>
                <input
                  id="mrn-input"
                  name="mrn"
                  type="text"
                  value={s1.mrn}
                  onChange={(e) => updateStep1({ mrn: e.target.value })}
                  placeholder={t.step1.mrnPlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] font-mono tabular-nums px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 min-w-0">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step1.patientId}</span>
                <input
                  id="patient-id-input"
                  name="patientId"
                  type="text"
                  value={s1.patientId}
                  onChange={(e) => updateStep1({ patientId: e.target.value })}
                  placeholder={t.step1.patientIdPlaceholder}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] font-mono tabular-nums px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                />
              </label>
            </div>

            {/* Date / Time */}
            <div className="w-full flex flex-col gap-1">
              <span className="text-xs font-semibold text-[#0F172A]">{t.step1.dateTime}</span>
              <div className="flex items-center min-h-[40px] bg-[#F8FAFC] rounded-[14px] border border-[#E2E8F0] focus-within:bg-white focus-within:border-[#0369A1] focus-within:ring-2 focus-within:ring-[#0369A1]/20 transition-colors">
                <input
                  id="date-input"
                  name="caseDate"
                  type="date"
                  value={s1.caseDate}
                  onChange={(e) => updateStep1({ caseDate: e.target.value })}
                  aria-label={t.step1.dateAria}
                  className="w-1/2 min-w-0 bg-transparent border-0 text-[#0F172A] text-[13px] font-mono tabular-nums px-3 py-2 focus:outline-none focus:ring-0"
                />
                <span className="text-[#CBD5E1] font-semibold select-none shrink-0" aria-hidden="true">/</span>
                <input
                  id="time-input"
                  name="caseTime"
                  type="time"
                  value={s1.caseTime}
                  onChange={(e) => updateStep1({ caseTime: e.target.value })}
                  aria-label={t.step1.timeAria}
                  className="w-1/2 min-w-0 bg-transparent border-0 text-[#0F172A] text-[13px] font-mono tabular-nums px-3 py-2 focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Blood Group */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#0F172A]">{t.step1.bloodGroup}</span>
              <div id="blood-group-grid" dir="ltr" className="grid grid-cols-4 sm:grid-cols-8 gap-1.5" role="radiogroup" aria-label={t.step1.bloodGroupAria}>
                {BLOOD_GROUPS.map((bg: Exclude<BloodGroupOption, ''>) => {
                  const active = s1.bloodGroup === bg;
                  return (
                    <button
                      key={bg}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => updateStep1({ bloodGroup: active ? '' : bg })}
                      className={`min-h-[38px] py-1.5 rounded-[14px] border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                        active
                          ? 'border-[#0369A1] bg-[#0369A1] text-white'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-[#E0F2FE]/70'
                      }`}
                    >
                      {bg}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Source / Reliability */}
            <div className="w-full flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#0F172A]">{t.step1.sourceReliability}</span>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-[#F8FAFC] rounded-[14px] border border-[#E2E8F0] p-1.5 focus-within:bg-white focus-within:border-[#0369A1] focus-within:ring-2 focus-within:ring-[#0369A1]/20">
                <div className="flex items-center gap-1 shrink-0" role="radiogroup" aria-label={t.step1.sourceAria}>
                  {(['Primary (Patient)', 'Secondary (Other)'] as HistorySourceOption[]).map((src) => {
                    const active = s1.source === src;
                    return (
                      <button
                        key={src}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => updateStep1({ source: src })}
                        className={`px-2.5 py-1.5 rounded-[10px] border text-[11px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                          active
                            ? 'border-[#0369A1] bg-[#0369A1] text-white'
                            : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#E0F2FE]/60'
                        }`}
                      >
                        {t.step1.sourceOptions[src]}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden sm:inline text-[#CBD5E1] font-semibold select-none shrink-0" aria-hidden="true">/</span>
                <input
                  id="reliability-input"
                  name="reliability"
                  type="text"
                  value={s1.reliability}
                  onChange={(e) => updateStep1({ reliability: e.target.value })}
                  placeholder={t.step1.reliabilityPlaceholder}
                  aria-label={t.step1.reliabilityAria}
                  className="flex-1 min-w-[100px] bg-white border border-[#E2E8F0] rounded-[10px] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 focus:border-[#0369A1] focus:outline-none focus:ring-0"
                />
              </div>

              {s1.source === 'Secondary (Other)' && (
                <input
                  id="secondary-source-input"
                  name="secondarySourceDetail"
                  type="text"
                  value={s1.secondarySourceDetail}
                  onChange={(e) => updateStep1({ secondarySourceDetail: e.target.value })}
                  placeholder={t.step1.secondarySourcePlaceholder}
                  aria-label={t.step1.secondarySourceAria}
                  className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#0369A1]/45 focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                />
              )}
            </div>
          </section>

          {/* Right column on desktop: CC & HPI */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* 3. Card 2: 1. Chief Complaint (CC) */}
            <section
              aria-labelledby="cc-title"
              className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                  aria-hidden="true"
                >
                  1
                </span>
                <h2 id="cc-title" className="font-display text-lg font-bold text-[#0F172A]">
                  {t.step1.ccTitle}
                </h2>
              </div>
              <textarea
                id="cc-textarea"
                rows={3}
                value={s1.cc}
                onChange={(e) => updateStep1({ cc: e.target.value })}
                placeholder={t.step1.ccPlaceholder}
                className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-sm px-3.5 py-2.5 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y transition-colors"
              />
            </section>

            {/* 4. Card 3: 2. History of Present Illness (HPI) */}
            <section
              aria-labelledby="hpi-title"
              className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                  aria-hidden="true"
                >
                  2
                </span>
                <h2 id="hpi-title" className="font-display text-lg font-bold text-[#0F172A]">
                  {t.step1.hpiTitle}
                </h2>
              </div>
              <textarea
                id="hpi-textarea"
                rows={9}
                value={s1.hpi}
                onChange={(e) => updateStep1({ hpi: e.target.value })}
                placeholder={t.step1.hpiPlaceholder}
                className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-sm px-3.5 py-2.5 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y transition-colors"
              />
            </section>
          </div>
        </form>
      </div>

      {/* Confirmation Dialog for New Patient */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/40 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-[#E2E8F0] flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="reset-dialog-title" className="font-display text-lg font-bold text-[#0F172A]">
                {t.dialogs.resetTitle}
              </h2>
              <p className="text-sm text-[#64748B]">
                {t.dialogs.resetDescription}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[42px] px-4 py-2 rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] text-sm font-semibold hover:bg-[#E2E8F0]"
              >
                {t.dialogs.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetSurgical({ preserveClinician: true });
                  setStudentTouched(false);
                  setConfirmResetOpen(false);
                }}
                className="min-h-[42px] px-4 py-2 rounded-[14px] bg-[#EF4444] text-white text-sm font-semibold hover:opacity-90"
              >
                {t.dialogs.clearReset}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Sticky Bottom Bar */}
      <footer className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-3">
        <div className="max-w-4xl mx-auto grid grid-cols-[auto_1fr] gap-3">
          <button
            id="home-btn"
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white text-[#0F172A] border border-[#E2E8F0] font-semibold text-sm px-5 py-2.5 rounded-[14px] hover:bg-[#F8FAFC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.step1.homeBtn}</span>
          </button>

          <button
            id="save-next-btn"
            type="submit"
            form="surgical-step1-form"
            disabled={showStudentError}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0369A1] text-white font-semibold text-sm sm:text-base px-6 py-2.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,91,0.22)] hover:bg-[#005549] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
          >
            <span>{t.step1.saveNextBtn}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
};
