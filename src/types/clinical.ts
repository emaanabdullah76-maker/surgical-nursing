export type RotationType = 'home' | 'surgical';

export type SurgicalStep = 1 | 2 | 3 | 'summary';

export type SexOption = '' | 'Male' | 'Female';
export type BloodGroupOption = '' | 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type HistorySourceOption = 'Primary (Patient)' | 'Secondary (Other)';
export type MedicationRoute = 'Oral' | 'IV' | 'IM' | 'SC' | 'Topical' | 'Other';
export type AllergenCategory = 'Meds' | 'Food' | 'Env' | 'Other';

export interface ClinicalHeaderInfo {
  student: string;
  examiner: string;
  rotation: string;
  ward: string;
  patientName: string;
  age: string;
  sex: SexOption;
  dob: string;
  occupation: string;
  place: string;
  mrn: string;
  patientId: string;
  caseDate: string;
  caseTime: string;
  bloodGroup: BloodGroupOption;
  source: HistorySourceOption;
  secondarySourceDetail: string;
  reliability: string;
}

export interface SurgicalProcedureEntry {
  id: string;
  procedure: string;
  year: string;
  notes: string;
}

export interface MedicationEntry {
  id: string;
  name: string;
  dose: string;
  freq: string;
  route: MedicationRoute;
  customRoute: string;
}

export interface AllergyEntry {
  id: string;
  category: AllergenCategory;
  allergen: string;
  bullets: string[];
  note: string;
}

export interface FamilyHistory {
  mother: string;
  father: string;
  siblings: string;
  notable: string;
}

export interface SocialHistory {
  tobacco: string;
  alcohol: string;
  illicitDrugs: string;
  occupHome: string;
}

export interface SurgicalAssessmentDraft {
  step1: ClinicalHeaderInfo & {
    cc: string;
    hpi: string;
  };
  step2: {
    pmhSelected: string[];
    pmhOther: string;
    pshEntries: SurgicalProcedureEntry[];
    medEntries: MedicationEntry[];
    allergyEntries: AllergyEntry[];
  };
  step3: {
    fh: FamilyHistory;
    sh: SocialHistory;
    rosSelected: Record<string, boolean>;
    rosNotes: string;
  };
  updatedAt: string;
}
