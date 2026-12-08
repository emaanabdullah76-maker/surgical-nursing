import { supabase } from '../lib/supabase';
import type { SurgicalAssessmentDraft } from '../types/clinical';

export interface SaveAssessmentResult {
  savedToRemote: boolean;
  error?: string;
}

export async function saveSurgicalAssessment(
  surgicalData: SurgicalAssessmentDraft,
): Promise<SaveAssessmentResult> {
  if (!supabase) {
    return {
      savedToRemote: false,
      error: 'Supabase is not configured; assessment retained locally.',
    };
  }

  try {
    const { error } = await supabase.from('assessments').insert({
      student_name: surgicalData.step1.student.trim(),
      patient_name: surgicalData.step1.patientName.trim(),
      data: {
        track: 'surgical',
        ...surgicalData,
      },
    });

    if (error) {
      return { savedToRemote: false, error: error.message };
    }

    return { savedToRemote: true };
  } catch (err) {
    return {
      savedToRemote: false,
      error: err instanceof Error ? err.message : 'Network error while saving assessment.',
    };
  }
}
