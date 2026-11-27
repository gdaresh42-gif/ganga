export type Language = 'hi' | 'ta' | 'bn' | 'mr' | 'en';

export type ScreenId = 'home' | 'eligibility' | 'documents' | 'status';

export type SchemeCategory = 'all' | 'pension' | 'health' | 'farming' | 'housing';

export type AgeGroupOption = '18-35' | '36-59' | '60+';
export type OccupationOption = 'farmer' | 'worker' | 'senior_retired' | 'homemaker_other';
export type IncomeBandOption = 'under_1l' | '1l_to_2_5l' | 'above_2_5l';
export type AreaOption = 'rural' | 'urban';

export interface EligibilityAnswers {
  ageGroup: AgeGroupOption | null;
  occupation: OccupationOption | null;
  incomeBand: IncomeBandOption | null;
  area: AreaOption | null;
}

export type LocalizedText = Record<Language, string>;

export interface DocumentTemplate {
  id: string;
  name: LocalizedText;
  hint: LocalizedText;
  sampleCode: string;
  required: boolean;
}

export interface Scheme {
  id: string;
  category: Exclude<SchemeCategory, 'all'>;
  name: LocalizedText;
  department: LocalizedText;
  benefitAmount: LocalizedText;
  shortDescription: LocalizedText;
  whyEligibleDefault: LocalizedText;
  requiredDocs: string[];
  matchScore: (answers: EligibilityAnswers) => {
    eligible: boolean;
    reasonKey: 'senior' | 'farmer' | 'income' | 'general';
  };
}

export type DocUploadStatus = 'pending' | 'uploaded' | 'action_required';

export interface UploadedDocument {
  docId: string;
  status: DocUploadStatus;
  fileName: string;
  fileSize: string;
  previewDataUrl: string;
  uploadedAt: string;
  issueNote?: LocalizedText;
}

export type TimelineStageState = 'completed' | 'current' | 'action_required' | 'upcoming';

export interface TimelineStep {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  dateText: string;
  state: TimelineStageState;
}

export interface ApplicationRecord {
  referenceId: string;
  schemeId: string;
  submittedAt: string;
  overallStatus: 'in_review' | 'action_required' | 'approved';
  officerOffice: LocalizedText;
  documents: Record<string, UploadedDocument>;
  timeline: TimelineStep[];
}
