import React, { useState } from 'react';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSurgical } from '../../context/SurgicalContext';
import { ROS_CATEGORIES } from '../../data/clinicalConstants';
import { saveSurgicalAssessment } from '../../services/assessmentService';

interface SurgicalStep3Props {
  onBack: () => void;
  onComplete: () => void;
}

export const SurgicalStep3: React.FC<SurgicalStep3Props> = ({
  onBack,
  onComplete,
}) => {
  const { surgicalData, updateStep3 } = useSurgical();
  const { t } = useLanguage();
  const [isSaving, setIsSaving] = useState(false);
  const s3 = surgicalData.step3;

  const totalRosChecked = Object.values(s3.rosSelected).filter(Boolean).length;

  const toggleRos = (key: string) => {
    updateStep3({
      rosSelected: {
        ...s3.rosSelected,
        [key]: !s3.rosSelected[key],
      },
    });
  };

  const handleSaveAndComplete = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await saveSurgicalAssessment(surgicalData);
    } catch {
      // Never block opening PDF Summary if network/Supabase fails
    } finally {
      setIsSaving(false);
      onComplete();
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] portal-transition w-full max-w-4xl mx-auto flex flex-col justify-between">
      <div className="flex flex-col gap-3.5 px-4 pt-4 pb-6">
        {/* 1. Top Progress Bar */}
        <header className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[#0369A1] tabular-nums">
              {t.step3.progressText}
            </span>
            <span className="text-xs font-semibold text-[#0369A1] tabular-nums shrink-0">
              100%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={3}
            aria-valuemin={1}
            aria-valuemax={3}
            aria-label={t.step3.progressAria}
            className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden"
          >
            <div className="h-full w-full bg-[#0369A1] rounded-full transition-all duration-200" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* 2. Card 1: 7. Family History (FH) */}
          <section
            aria-labelledby="fh-title"
            className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                aria-hidden="true"
              >
                7
              </span>
              <h1 id="fh-title" className="font-display text-lg font-bold text-[#0F172A]">
                {t.step3.fhTitle}
              </h1>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.mother}</span>
                <textarea
                  rows={2}
                  value={s3.fh.mother}
                  onChange={(e) => updateStep3({ fh: { ...s3.fh, mother: e.target.value } })}
                  placeholder={t.step3.motherPlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.father}</span>
                <textarea
                  rows={2}
                  value={s3.fh.father}
                  onChange={(e) => updateStep3({ fh: { ...s3.fh, father: e.target.value } })}
                  placeholder={t.step3.fatherPlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.siblings}</span>
                <textarea
                  rows={2}
                  value={s3.fh.siblings}
                  onChange={(e) => updateStep3({ fh: { ...s3.fh, siblings: e.target.value } })}
                  placeholder={t.step3.siblingsPlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.notable}</span>
                <textarea
                  rows={2}
                  value={s3.fh.notable}
                  onChange={(e) => updateStep3({ fh: { ...s3.fh, notable: e.target.value } })}
                  placeholder={t.step3.notablePlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>
            </div>
          </section>

          {/* 3. Card 2: 8. Social History (SH) */}
          <section
            aria-labelledby="sh-title"
            className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                aria-hidden="true"
              >
                8
              </span>
              <h2 id="sh-title" className="font-display text-lg font-bold text-[#0F172A]">
                {t.step3.shTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.tobacco}</span>
                <textarea
                  rows={2}
                  value={s3.sh.tobacco}
                  onChange={(e) => updateStep3({ sh: { ...s3.sh, tobacco: e.target.value } })}
                  placeholder={t.step3.tobaccoPlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.alcohol}</span>
                <textarea
                  rows={2}
                  value={s3.sh.alcohol}
                  onChange={(e) => updateStep3({ sh: { ...s3.sh, alcohol: e.target.value } })}
                  placeholder={t.step3.alcoholPlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.illicitDrugs}</span>
                <textarea
                  rows={2}
                  value={s3.sh.illicitDrugs}
                  onChange={(e) => updateStep3({ sh: { ...s3.sh, illicitDrugs: e.target.value } })}
                  placeholder={t.step3.illicitDrugsPlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#0F172A]">{t.step3.occupHome}</span>
                <textarea
                  id="occup-home-textarea"
                  rows={2}
                  value={s3.sh.occupHome}
                  onChange={(e) => updateStep3({ sh: { ...s3.sh, occupHome: e.target.value } })}
                  placeholder={t.step3.occupHomePlaceholder}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                />
              </label>
            </div>
          </section>
        </div>

        {/* 4. Card 3: 9. Review of Systems (ROS) */}
        <section
          aria-labelledby="ros-title"
          className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <span
                className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0 mt-0.5"
                aria-hidden="true"
              >
                9
              </span>
              <div className="flex flex-col">
                <h2 id="ros-title" className="font-display text-lg font-bold text-[#0F172A]">
                  {t.step3.rosTitle}
                </h2>
                <p className="text-[13px] text-[#64748B]">
                  {t.step3.rosSubtitle}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0369A1] tabular-nums shrink-0">
              {totalRosChecked} {t.step3.positiveCountSuffix}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {ROS_CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className="rounded-[14px] border border-[#E2E8F0] overflow-hidden bg-[#F8FAFC] flex flex-col"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-semibold border-b border-[#E2E8F0] bg-[#E0F2FE] text-[#0369A1]">
                  {t.step3.rosCategories[cat.name] || cat.name}
                </div>
                <div className="divide-y divide-[#E2E8F0] flex flex-col flex-1 bg-white">
                  {cat.items.map((sym) => {
                    const key = `${cat.name}:${sym}`;
                    const isOn = !!s3.rosSelected[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={isOn}
                        onClick={() => toggleRos(key)}
                        className={`w-full min-h-[34px] flex items-center justify-between gap-1.5 px-2.5 py-1.5 text-start transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                          isOn
                            ? 'bg-[#E0F2FE]/80 text-[#0369A1]'
                            : 'bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span className="text-[11px] font-medium leading-tight">
                          {t.step3.rosSymptoms[sym] || sym}
                        </span>
                        <span
                          className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                            isOn
                              ? 'bg-[#0369A1] text-white'
                              : 'border border-[#CBD5E1] bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isOn && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <label className="flex flex-col gap-1 pt-1">
            <span className="text-xs font-semibold text-[#0F172A]">{t.step3.rosNotesLabel}</span>
            <textarea
              id="ros-notes-textarea"
              rows={3}
              value={s3.rosNotes}
              onChange={(e) => updateStep3({ rosNotes: e.target.value })}
              placeholder={t.step3.rosNotesPlaceholder}
              className="w-full bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
            />
          </label>
        </section>
      </div>

      {/* 5. Sticky Bottom Bar */}
      <footer className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-3">
        <div className="max-w-4xl mx-auto grid grid-cols-[auto_1fr] gap-3">
          <button
            id="back-btn"
            type="button"
            disabled={isSaving}
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white text-[#0F172A] border border-[#E2E8F0] font-semibold text-sm px-4 py-2.5 rounded-[14px] hover:bg-[#F8FAFC] active:scale-[0.99] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.step3.backBtn}</span>
          </button>

          <button
            id="complete-btn"
            type="button"
            disabled={isSaving}
            onClick={handleSaveAndComplete}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0369A1] text-white font-semibold text-sm px-4 py-2.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,91,0.22)] hover:bg-[#005549] active:scale-[0.99] disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{t.step3.savingBtn}</span>
              </>
            ) : (
              <span>{t.step3.completeBtn}</span>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
