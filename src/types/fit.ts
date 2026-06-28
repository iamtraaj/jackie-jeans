export interface FitProfile {
  height: string;
  weight: number | null;
  waist: number | null;
  hips: number | null;
  waistFit: string;
  rise: string;
  thighFit: string;
  brands: string[];
  brandSizes: Record<string, string>;
  frustration: string;
}

export interface OnboardingState {
  profile: Partial<FitProfile>;
  currentStep: number;
  isComplete: boolean;
  flowType: "manual" | "voice" | null;
}

export type QuestionType =
  | "dropdown"
  | "number"
  | "single-select"
  | "multi-select"
  | "brand-sizes";

export interface Question {
  id: string;
  step: number;
  type: QuestionType;
  title: string;
  subtitle?: string;
  field: keyof FitProfile;
  options?: string[];
  optional?: boolean;
  placeholder?: string;
}
