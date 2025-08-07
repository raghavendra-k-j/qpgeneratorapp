
export enum PredefinedPattern {
  JEE = "JEE (Joint Entrance Examination)",
  NEET = "NEET (National Eligibility cum Entrance Test)",
  CET = "CET (Common Entrance Test)",
  KSEEB = "Karnataka Secondary Examination Board",
}

export interface GenerationParams {
  sourceContent: string;
  patternInfo: string;
}
