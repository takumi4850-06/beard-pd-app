import type {
  BeardProposal,
  DiagnosisResult,
  MockSurveyFixedData,
} from '../types/diagnosis';

export const FIXED_SURVEY_DATA: MockSurveyFixedData = {
  impressionGoal: '清潔感・バランス重視',
  careFrequency: '週2〜3回',
  growthDensity: '標準〜やや濃いめ',
  hairStyleNote: '短髪',
};

export const DATA_BASED_PROPOSAL: BeardProposal = {
  styleName: 'ミディアムスタブル',
  matchRate: 92,
  maintenanceLevel: '中',
  headline: '輪郭バランスと手入れ頻度の両立を狙う王道スタイル',
  reason:
    '※固定データ基準の仮判定です。顔型のバランスと「週2〜3回のお手入れ」を前提に、清潔感を崩さず立体感を出せる長さに設定しています。',
  tip: '口角のラインと首元（喉仏の指2本分ほど上）を軽く整えると、伸びかけでもだらしなく見えにくくなります。',
  isAiGenerated: false,
};

export const FALLBACK_AI_IDEA_PROPOSAL: BeardProposal = {
  styleName: 'あご先シャープ＆口髭ライト残し',
  matchRate: 84,
  maintenanceLevel: '中',
  headline: '王道の清潔感を残しつつ、あご先に縦のアクセントを足す別視点案',
  reason:
    'データ基準の「全体を均一に整える案」に対し、あえてあご先と口髭にメリハリをつけることで、横顔や話しているときの表情に少し大人っぽい変化をつけるアイデアです。',
  tip: 'まずは1週間だけあご先を1〜2mm長めに残して試し、固定データ案と見比べてしっくりくる方を選ぶのがおすすめです。',
  isAiGenerated: false,
};

export const BASE_DIAGNOSIS: DiagnosisResult = {
  inputMode: 'photo',
  faceShape: '丸型',
  hairStyle: '短髪',
  balanceScore: 86,
  summaryComment:
    '※仮の分析データです。輪郭全体のバランスをもとに、スタイルごとの印象差を比較しています。',
  surveyFixed: FIXED_SURVEY_DATA,
  dataBasedProposal: DATA_BASED_PROPOSAL,
  aiIdeaProposal: FALLBACK_AI_IDEA_PROPOSAL,
};