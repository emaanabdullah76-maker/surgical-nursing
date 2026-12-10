import React from 'react';
import { ArrowLeft, ArrowRight, Check, Plus, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSurgical } from '../../context/SurgicalContext';
import {
  ALLERGEN_CATEGORIES,
  makeId,
  MEDICATION_ROUTES,
  PMH_CONDITIONS,
} from '../../data/clinicalConstants';
import type {
  AllergenCategory,
  AllergyEntry,
  MedicationEntry,
  MedicationRoute,
  SurgicalProcedureEntry,
} from '../../types/clinical';

interface SurgicalStep2Props {
  onBack: () => void;
  onNext: () => void;
}

export const SurgicalStep2: React.FC<SurgicalStep2Props> = ({
  onBack,
  onNext,
}) => {
  const { surgicalData, updateStep2 } = useSurgical();
  const { t } = useLanguage();
  const s2 = surgicalData.step2;

  const togglePmh = (condition: string) => {
    const exists = s2.pmhSelected.includes(condition);
    const next = exists
      ? s2.pmhSelected.filter((item) => item !== condition)
      : [...s2.pmhSelected, condition];
    updateStep2({ pmhSelected: next });
  };

  const updatePsh = (id: string, patch: Partial<SurgicalProcedureEntry>) => {
    updateStep2({
      pshEntries: s2.pshEntries.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });
  };

  const addPsh = () => {
    updateStep2({
      pshEntries: [...s2.pshEntries, { id: makeId('psh'), procedure: '', year: '', notes: '' }],
    });
  };

  const removePsh = (id: string) => {
    if (s2.pshEntries.length <= 1) return;
    updateStep2({
      pshEntries: s2.pshEntries.filter((item) => item.id !== id),
    });
  };

  const updateMed = (id: string, patch: Partial<MedicationEntry>) => {
    updateStep2({
      medEntries: s2.medEntries.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });
  };

  const addMed = () => {
    updateStep2({
      medEntries: [
        ...s2.medEntries,
        { id: makeId('med'), name: '', dose: '', freq: '', route: 'Oral', customRoute: '' },
      ],
    });
  };

  const removeMed = (id: string) => {
    if (s2.medEntries.length <= 1) return;
    updateStep2({
      medEntries: s2.medEntries.filter((item) => item.id !== id),
    });
  };

  const updateAllergy = (id: string, patch: Partial<AllergyEntry>) => {
    updateStep2({
      allergyEntries: s2.allergyEntries.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    });
  };

  const addAllergy = () => {
    updateStep2({
      allergyEntries: [
        ...s2.allergyEntries,
        { id: makeId('alg'), category: 'Meds', allergen: '', bullets: [''], note: '' },
      ],
    });
  };

  const removeAllergy = (id: string) => {
    if (s2.allergyEntries.length <= 1) return;
    updateStep2({
      allergyEntries: s2.allergyEntries.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] portal-transition w-full max-w-4xl mx-auto flex flex-col justify-between">
      <div className="flex flex-col gap-3.5 px-4 pt-4 pb-6">
        {/* 1. Top Progress Bar */}
        <header className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[#0369A1] tabular-nums">
              {t.step2.progressText}
            </span>
            <span className="text-xs font-semibold text-[#64748B] tabular-nums shrink-0">
              66%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={2}
            aria-valuemin={1}
            aria-valuemax={3}
            aria-label={t.step2.progressAria}
            className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden"
          >
            <div className="h-full w-2/3 bg-[#0369A1] rounded-full transition-all duration-200" />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {/* 2. Card 1: 3. Past Medical History (PMH) */}
          <section
            aria-labelledby="pmh-title"
            className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                  aria-hidden="true"
                >
                  3
                </span>
                <h1 id="pmh-title" className="font-display text-lg font-bold text-[#0F172A]">
                  {t.step2.pmhTitle}
                </h1>
              </div>
              <span className="text-xs font-semibold text-[#0369A1] tabular-nums shrink-0">
                {s2.pmhSelected.length} {t.step2.selectedCountSuffix}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {PMH_CONDITIONS.map((condition) => {
                const isOn = s2.pmhSelected.includes(condition);
                const label = t.step2.pmhConditions[condition] || condition;
                return (
                  <button
                    key={condition}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => togglePmh(condition)}
                    className={`min-h-[42px] flex items-center justify-between gap-2 px-3 py-2 rounded-[14px] border text-start transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                      isOn
                        ? 'bg-[#E0F2FE] border-[#0369A1] text-[#0369A1]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A] hover:bg-[#E0F2FE]/50'
                    }`}
                  >
                    <span className="text-xs font-semibold leading-tight">{label}</span>
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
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

            <label className="w-full flex flex-col gap-1">
              <span className="text-xs font-semibold text-[#64748B]">{t.step2.otherLabel}</span>
              <input
                id="pmh-other-input"
                type="text"
                value={s2.pmhOther}
                onChange={(e) => updateStep2({ pmhOther: e.target.value })}
                placeholder={t.step2.otherPlaceholder}
                className="w-full min-h-[40px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-3 py-2 rounded-[14px] border border-[#E2E8F0] focus:bg-white focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none transition-colors"
              />
            </label>
          </section>

          {/* 3. Card 2: 4. Past Surgical History (PSH) */}
          <section
            aria-labelledby="psh-title"
            className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                aria-hidden="true"
              >
                4
              </span>
              <h2 id="psh-title" className="font-display text-lg font-bold text-[#0F172A]">
                {t.step2.pshTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {s2.pshEntries.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-[#F8FAFC] rounded-[14px] p-3 border border-[#E2E8F0] flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0369A1] tabular-nums">
                      {t.step2.procedureNumber}
                      {idx + 1}
                    </span>
                    {s2.pshEntries.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePsh(item.id)}
                        className="text-[#EF4444] text-xs font-semibold px-2 py-1 rounded-[8px] hover:bg-[#FEF2F2] transition-colors"
                      >
                        {t.step2.remove}
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-[1fr_92px] gap-2">
                    <label className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-semibold text-[#0F172A]">{t.step2.procedureLabel}</span>
                      <input
                        type="text"
                        value={item.procedure}
                        onChange={(e) => updatePsh(item.id, { procedure: e.target.value })}
                        placeholder={t.step2.procedurePlaceholder}
                        className="w-full min-h-[38px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-semibold text-[#0F172A]">{t.step2.yearLabel}</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={item.year}
                        onChange={(e) => updatePsh(item.id, { year: e.target.value })}
                        placeholder={t.step2.yearPlaceholder}
                        className="w-full min-h-[38px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] font-mono tabular-nums px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#0F172A]">{t.step2.notesLabel}</span>
                    <textarea
                      rows={2}
                      value={item.notes}
                      onChange={(e) => updatePsh(item.id, { notes: e.target.value })}
                      placeholder={t.step2.notesPlaceholder}
                      className="w-full bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-2 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                    />
                  </label>
                </div>
              ))}
            </div>

            <button
              id="add-psh-btn"
              type="button"
              onClick={addPsh}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-[#E0F2FE] text-[#0369A1] border border-[#0369A1]/25 text-xs font-semibold px-3 py-2.5 rounded-[14px] hover:bg-[#E0F2FE]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t.step2.addProcedure}</span>
            </button>
          </section>

          {/* 4. Card 3: 5. Medications (Dose, Route, Freq) */}
          <section
            aria-labelledby="meds-title"
            className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                aria-hidden="true"
              >
                5
              </span>
              <h2 id="meds-title" className="font-display text-lg font-bold text-[#0F172A]">
                {t.step2.medsTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {s2.medEntries.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-[#F8FAFC] rounded-[14px] p-3 border border-[#E2E8F0] flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0369A1] tabular-nums">
                      {t.step2.medicationNumber}
                      {idx + 1}
                    </span>
                    {s2.medEntries.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeMed(item.id)}
                        className="text-[#EF4444] text-xs font-semibold px-2 py-1 rounded-[8px] hover:bg-[#FEF2F2] transition-colors"
                      >
                        {t.step2.remove}
                      </button>
                    )}
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#0F172A]">{t.step2.medNameLabel}</span>
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateMed(item.id, { name: e.target.value })}
                      placeholder={t.step2.medNamePlaceholder}
                      className="w-full min-h-[38px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-semibold text-[#0F172A]">{t.step2.doseLabel}</span>
                      <input
                        type="text"
                        value={item.dose}
                        onChange={(e) => updateMed(item.id, { dose: e.target.value })}
                        placeholder={t.step2.dosePlaceholder}
                        className="w-full min-h-[38px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-semibold text-[#0F172A]">{t.step2.freqLabel}</span>
                      <input
                        type="text"
                        value={item.freq}
                        onChange={(e) => updateMed(item.id, { freq: e.target.value })}
                        placeholder={t.step2.freqPlaceholder}
                        className="w-full min-h-[38px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-[#0F172A]">{t.step2.routeLabel}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {MEDICATION_ROUTES.map((route: MedicationRoute) => {
                        const active = item.route === route;
                        return (
                          <button
                            key={route}
                            type="button"
                            aria-pressed={active}
                            onClick={() => updateMed(item.id, { route })}
                            className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                              active
                                ? 'bg-[#0369A1] text-white border-[#0369A1]'
                                : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:bg-[#E0F2FE]/60'
                            }`}
                          >
                            {t.step2.routes[route]}
                          </button>
                        );
                      })}
                    </div>

                    {item.route === 'Other' && (
                      <input
                        type="text"
                        value={item.customRoute}
                        onChange={(e) => updateMed(item.id, { customRoute: e.target.value })}
                        placeholder={t.step2.customRoutePlaceholder}
                        aria-label={t.step2.customRouteAria}
                        className="w-full min-h-[38px] mt-1 bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#0369A1]/50 focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              id="add-med-btn"
              type="button"
              onClick={addMed}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-[#E0F2FE] text-[#0369A1] border border-[#0369A1]/25 text-xs font-semibold px-3 py-2.5 rounded-[14px] hover:bg-[#E0F2FE]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t.step2.addMedication}</span>
            </button>
          </section>

          {/* 5. Card 4: 6. Allergies & Intolerances */}
          <section
            aria-labelledby="allergies-title"
            className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border border-[#E2E8F0] flex flex-col gap-3.5"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-6 h-6 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center text-xs font-semibold tabular-nums shrink-0"
                aria-hidden="true"
              >
                6
              </span>
              <h2 id="allergies-title" className="font-display text-lg font-bold text-[#0F172A]">
                {t.step2.allergiesTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {s2.allergyEntries.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-[#F8FAFC] rounded-[14px] p-3 border border-[#E2E8F0] flex flex-col gap-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0369A1] tabular-nums">
                      {t.step2.allergyNumber}
                      {idx + 1}
                    </span>
                    {s2.allergyEntries.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeAllergy(item.id)}
                        className="text-[#EF4444] text-xs font-semibold px-2 py-1 rounded-[8px] hover:bg-[#FEF2F2] transition-colors"
                      >
                        {t.step2.remove}
                      </button>
                    )}
                  </div>

                  {/* Allergen category + input */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-[#0F172A]">{t.step2.allergenLabel}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {ALLERGEN_CATEGORIES.map((cat: AllergenCategory) => {
                        const active = item.category === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            aria-pressed={active}
                            onClick={() => updateAllergy(item.id, { category: cat })}
                            className={`px-3 py-1.5 rounded-[12px] text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                              active
                                ? 'bg-[#0369A1] text-white border-[#0369A1]'
                                : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:bg-[#E0F2FE]/60'
                            }`}
                          >
                            {t.step2.allergenCategories[cat]}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      type="text"
                      value={item.allergen}
                      onChange={(e) => updateAllergy(item.id, { allergen: e.target.value })}
                      placeholder={t.step2.allergenPlaceholder}
                      className="w-full min-h-[38px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                    />
                  </div>

                  {/* Reaction bullets + note */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-[#0F172A]">{t.step2.reactionLabel}</span>
                    {item.bullets.map((bulletVal, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0369A1] shrink-0" aria-hidden="true" />
                        <input
                          type="text"
                          value={bulletVal}
                          onChange={(e) => {
                            const nextBullets = [...item.bullets];
                            nextBullets[bIdx] = e.target.value;
                            updateAllergy(item.id, { bullets: nextBullets });
                          }}
                          placeholder={t.step2.reactionBulletPlaceholder}
                          className="flex-1 min-w-0 min-h-[36px] bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label={t.step2.removeBulletAria}
                          onClick={() => {
                            if (item.bullets.length > 1) {
                              updateAllergy(item.id, {
                                bullets: item.bullets.filter((_, i) => i !== bIdx),
                              });
                            } else {
                              updateAllergy(item.id, { bullets: [''] });
                            }
                          }}
                          className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[#64748B] hover:text-[#EF4444] hover:bg-[#FEF2F2] shrink-0 transition-colors"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => updateAllergy(item.id, { bullets: [...item.bullets, ''] })}
                      className="self-start inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[12px] bg-white border border-[#E2E8F0] text-[#0369A1] text-xs font-semibold hover:bg-[#E0F2FE] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.step2.addBullet}</span>
                    </button>

                    <textarea
                      rows={2}
                      value={item.note}
                      onChange={(e) => updateAllergy(item.id, { note: e.target.value })}
                      placeholder={t.step2.reactionNotePlaceholder}
                      className="w-full mt-1 bg-white text-[#0F172A] placeholder:text-[#64748B] text-[13px] px-2.5 py-1.5 rounded-[14px] border border-[#E2E8F0] focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20 focus:outline-none resize-y"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              id="add-allergy-btn"
              type="button"
              onClick={addAllergy}
              className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 bg-[#E0F2FE] text-[#0369A1] border border-[#0369A1]/25 text-xs font-semibold px-3 py-2.5 rounded-[14px] hover:bg-[#E0F2FE]/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t.step2.addAllergy}</span>
            </button>
          </section>
        </div>
      </div>

      {/* 6. Sticky Bottom Bar */}
      <footer className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-3">
        <div className="max-w-4xl mx-auto grid grid-cols-[auto_1fr] gap-3">
          <button
            id="back-btn"
            type="button"
            onClick={onBack}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white text-[#0F172A] border border-[#E2E8F0] font-semibold text-sm px-5 py-2.5 rounded-[14px] hover:bg-[#F8FAFC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.step2.backBtn}</span>
          </button>

          <button
            id="save-next-btn"
            type="button"
            onClick={onNext}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0369A1] text-white font-semibold text-sm sm:text-base px-6 py-2.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,91,0.22)] hover:bg-[#005549] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
          >
            <span>{t.step2.saveNextBtn}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
};
