export type ScreenStep = 'home' | 'select' | 'loading' | 'result';

export type FaceShape = 'スクエア型' | '丸型' | '逆三角型' | '面長型';
export type HairStyleType = '短髪' | 'センターパート' | 'マッシュ';

export interface MockSurveyFixedData {
  impressionGoal: string;
  careFrequency: string;
  growthDensity: string;
  hairStyleNote: string;
}

export interface BeardProposal {
  styleName: string;
  matchRate: number;
  maintenanceLevel: '低' | '中' | '高';
  headline: string;
  reason: string;
  tip: string;
  isAiGenerated?: boolean;
}

export interface DiagnosisResult {
  inputMode: 'photo' | 'manual';
  faceShape: FaceShape;
  hairStyle: HairStyleType;
  balanceScore: number;
  summaryComment: string;
  surveyFixed: MockSurveyFixedData;
  dataBasedProposal: BeardProposal;
  aiIdeaProposal: BeardProposal;
}