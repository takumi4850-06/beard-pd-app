import type { BeardProposal, DiagnosisResult } from '../types/diagnosis';
import { FALLBACK_AI_IDEA_PROPOSAL } from '../data/mockDiagnosis';

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

export async function generateAiBeardIdea(
  diagnosis: DiagnosisResult
): Promise<BeardProposal> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

  if (!apiKey) {
    return FALLBACK_AI_IDEA_PROPOSAL;
  }

  const prompt = `
あなたはメンズのヒゲスタイリングを提案するクリエイティブなアシスタントです。
以下の「仮の顔分析」「固定のアンケート条件」「データ基準の王道提案」を踏まえ、
あえて少し違う視点・意外性のある「AI独自アイデア」を1つ考えてください。

【前提データ】
- 顔型（仮）: ${diagnosis.faceShape}
- バランス指標（仮）: ${diagnosis.balanceScore}/100
- 固定アンケート条件:
  - 目指す印象: ${diagnosis.surveyFixed.impressionGoal}
  - 手入れ頻度: ${diagnosis.surveyFixed.careFrequency}
  - 濃さ・生え方: ${diagnosis.surveyFixed.growthDensity}
  - 髪型メモ: ${diagnosis.surveyFixed.hairStyleNote}
- データ基準の提案: ${diagnosis.dataBasedProposal.styleName}

以下のJSON形式のみで出力してください（Markdownのコードブロックは不要）:
{
  "styleName": "ヒゲスタイル名（短め）",
  "matchRate": 80から95の整数,
  "maintenanceLevel": "低" または "中" または "高",
  "headline": "一言キャッチコピー（35文字以内）",
  "reason": "データ基準案との違いやAI独自視点の理由（80〜120文字）",
  "tip": "試すときの具体的なワンポイント（60〜90文字）"
}
`.trim();

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.9,
          },
        }),
      }
    );

    if (!response.ok) {
      return FALLBACK_AI_IDEA_PROPOSAL;
    }

    const data = (await response.json()) as GeminiResponse;
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) {
      return FALLBACK_AI_IDEA_PROPOSAL;
    }

    const cleaned = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();

    const parsed = JSON.parse(cleaned) as Partial<BeardProposal>;

    if (!parsed.styleName || !parsed.reason) {
      return FALLBACK_AI_IDEA_PROPOSAL;
    }

    return {
      styleName: parsed.styleName,
      matchRate:
        typeof parsed.matchRate === 'number'
          ? Math.min(99, Math.max(50, Math.round(parsed.matchRate)))
          : FALLBACK_AI_IDEA_PROPOSAL.matchRate,
      maintenanceLevel:
        parsed.maintenanceLevel === '低' ||
        parsed.maintenanceLevel === '中' ||
        parsed.maintenanceLevel === '高'
          ? parsed.maintenanceLevel
          : FALLBACK_AI_IDEA_PROPOSAL.maintenanceLevel,
      headline:
        parsed.headline || FALLBACK_AI_IDEA_PROPOSAL.headline,
      reason: parsed.reason,
      tip: parsed.tip || FALLBACK_AI_IDEA_PROPOSAL.tip,
      isAiGenerated: true,
    };
  } catch {
    return FALLBACK_AI_IDEA_PROPOSAL;
  }
}