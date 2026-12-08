import type {
  AllergenCategory,
  BloodGroupOption,
  MedicationRoute,
  SurgicalAssessmentDraft,
} from '../types/clinical';

export const BLOOD_GROUPS: Exclude<BloodGroupOption, ''>[] = [
  'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-',
];

export const PMH_CONDITIONS: string[] = [
  'Hypertension',
  'Diabetes',
  'CAD / CHF',
  'Asthma/COPD',
  'CKD',
  'Liver Dis.',
  'Stroke/TIA',
  'Cancer',
  'Thyroid Dis.',
];

export const MEDICATION_ROUTES: MedicationRoute[] = [
  'Oral', 'IV', 'IM', 'SC', 'Topical', 'Other',
];

export const ALLERGEN_CATEGORIES: AllergenCategory[] = [
  'Meds', 'Food', 'Env', 'Other',
];

export interface RosCategory {
  name: string;
  items: string[];
}

export const ROS_CATEGORIES: RosCategory[] = [
  { name: 'General', items: ['Fever', 'Chills', 'Wt loss/gain', 'Fatigue'] },
  { name: 'HEENT', items: ['Headache', 'Vision Δ', 'Hearing Δ', 'Sore throat'] },
  { name: 'Cardiovasc', items: ['Chest pain', 'Palpitations', 'Edema', 'Orthopnea'] },
  { name: 'Respiratory', items: ['Dyspnea', 'Cough', 'Hemoptysis', 'Wheezing'] },
  { name: 'Gastrointest', items: ['Nausea/Vom', 'Abd pain', 'Diarrhea/Constip'] },
  { name: 'Genitourinary', items: ['Dysuria', 'Frequency', 'Urgency', 'Hematuria'] },
  { name: 'Musculoskel', items: ['Joint pain', 'Myalgia', 'Back pain'] },
  { name: 'Neurological', items: ['Numbness', 'Weakness', 'Dizziness', 'Syncope'] },
  { name: 'Psychiatric', items: ['Anxiety', 'Depression', 'Insomnia'] },
  { name: 'Skin/Heme', items: ['Rash', 'Pruritus', 'Bleeding', 'Bruising'] },
];

export function makeId(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getCurrentTimeString(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${mins}`;
}

export function createEmptySurgicalDraft(): SurgicalAssessmentDraft {
  return {
    step1: {
      student: '',
      examiner: '',
      rotation: '',
      ward: '',
      patientName: '',
      age: '',
      sex: '',
      dob: '',
      occupation: '',
      place: '',
      mrn: '',
      patientId: '',
      caseDate: getTodayDateString(),
      caseTime: getCurrentTimeString(),
      bloodGroup: '',
      source: 'Primary (Patient)',
      secondarySourceDetail: '',
      reliability: '',
      cc: '',
      hpi: '',
    },
    step2: {
      pmhSelected: [],
      pmhOther: '',
      pshEntries: [{ id: makeId('psh'), procedure: '', year: '', notes: '' }],
      medEntries: [{ id: makeId('med'), name: '', dose: '', freq: '', route: 'Oral', customRoute: '' }],
      allergyEntries: [{ id: makeId('alg'), category: 'Meds', allergen: '', bullets: [''], note: '' }],
    },
    step3: {
      fh: { mother: '', father: '', siblings: '', notable: '' },
      sh: { tobacco: '', alcohol: '', illicitDrugs: '', occupHome: '' },
      rosSelected: {},
      rosNotes: '',
    },
    updatedAt: new Date().toISOString(),
  };
}

export function valOrDash(val?: string | null): string {
  return val && String(val).trim() ? String(val).trim() : '—';
}
