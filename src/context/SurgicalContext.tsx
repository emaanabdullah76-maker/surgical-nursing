import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createEmptySurgicalDraft } from '../data/clinicalConstants';
import type { SurgicalAssessmentDraft } from '../types/clinical';

export const SURGICAL_DRAFT_STORAGE_KEY = 'surgical_draft';

function loadSurgicalDraftFromStorage(): SurgicalAssessmentDraft {
  try {
    const raw = localStorage.getItem(SURGICAL_DRAFT_STORAGE_KEY);
    if (!raw) return createEmptySurgicalDraft();
    const parsed = JSON.parse(raw) as Partial<SurgicalAssessmentDraft>;
    const empty = createEmptySurgicalDraft();
    return {
      step1: { ...empty.step1, ...(parsed.step1 || {}) },
      step2: {
        pmhSelected: parsed.step2?.pmhSelected || [],
        pmhOther: parsed.step2?.pmhOther || '',
        pshEntries:
          parsed.step2?.pshEntries && parsed.step2.pshEntries.length > 0
            ? parsed.step2.pshEntries
            : empty.step2.pshEntries,
        medEntries:
          parsed.step2?.medEntries && parsed.step2.medEntries.length > 0
            ? parsed.step2.medEntries
            : empty.step2.medEntries,
        allergyEntries:
          parsed.step2?.allergyEntries && parsed.step2.allergyEntries.length > 0
            ? parsed.step2.allergyEntries
            : empty.step2.allergyEntries,
      },
      step3: {
        fh: { ...empty.step3.fh, ...(parsed.step3?.fh || {}) },
        sh: { ...empty.step3.sh, ...(parsed.step3?.sh || {}) },
        rosSelected: parsed.step3?.rosSelected || {},
        rosNotes: parsed.step3?.rosNotes || '',
      },
      updatedAt: parsed.updatedAt || empty.updatedAt,
    };
  } catch {
    return createEmptySurgicalDraft();
  }
}

interface SurgicalContextValue {
  surgicalData: SurgicalAssessmentDraft;
  updateStep1: (patch: Partial<SurgicalAssessmentDraft['step1']>) => void;
  updateStep2: (patch: Partial<SurgicalAssessmentDraft['step2']>) => void;
  updateStep3: (patch: Partial<SurgicalAssessmentDraft['step3']>) => void;
  resetSurgical: (options?: { preserveClinician?: boolean }) => void;
}

const SurgicalContext = createContext<SurgicalContextValue | undefined>(undefined);

export const SurgicalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [surgicalData, setSurgicalData] = useState<SurgicalAssessmentDraft>(() =>
    loadSurgicalDraftFromStorage(),
  );

  useEffect(() => {
    try {
      localStorage.setItem(SURGICAL_DRAFT_STORAGE_KEY, JSON.stringify(surgicalData));
    } catch {
      // Ignore storage quota errors
    }
  }, [surgicalData]);

  const updateStep1 = useCallback((patch: Partial<SurgicalAssessmentDraft['step1']>) => {
    setSurgicalData((prev) => ({
      ...prev,
      step1: { ...prev.step1, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateStep2 = useCallback((patch: Partial<SurgicalAssessmentDraft['step2']>) => {
    setSurgicalData((prev) => ({
      ...prev,
      step2: { ...prev.step2, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const updateStep3 = useCallback((patch: Partial<SurgicalAssessmentDraft['step3']>) => {
    setSurgicalData((prev) => ({
      ...prev,
      step3: { ...prev.step3, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const resetSurgical = useCallback((options?: { preserveClinician?: boolean }) => {
    setSurgicalData((prev) => {
      const fresh = createEmptySurgicalDraft();
      if (options?.preserveClinician) {
        fresh.step1.student = prev.step1.student;
        fresh.step1.examiner = prev.step1.examiner;
        fresh.step1.rotation = prev.step1.rotation;
        fresh.step1.ward = prev.step1.ward;
      }
      try {
        localStorage.setItem(SURGICAL_DRAFT_STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // Ignore storage errors
      }
      return fresh;
    });
  }, []);

  return (
    <SurgicalContext.Provider
      value={{
        surgicalData,
        updateStep1,
        updateStep2,
        updateStep3,
        resetSurgical,
      }}
    >
      {children}
    </SurgicalContext.Provider>
  );
};

export function useSurgical(): SurgicalContextValue {
  const ctx = useContext(SurgicalContext);
  if (!ctx) {
    throw new Error('useSurgical must be used inside a SurgicalProvider');
  }
  return ctx;
}
