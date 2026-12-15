import { useEffect } from 'react';
import type { BeardProposal, DiagnosisResult } from '../types/diagnosis';
import { generateAiBeardIdea } from '../services/aiIdeaService';

interface LoadingViewProps {
  baseDiagnosis: DiagnosisResult;
  onFinished: (aiProposal: BeardProposal) => void;
}

export function LoadingView({ baseDiagnosis, onFinished }: LoadingViewProps) {
  useEffect(() => {
    let isCancelled = false;

    const runAnalysis = async () => {
      const minWait = new Promise((resolve) => window.setTimeout(resolve, 1400));
      const [aiProposal] = await Promise.all([
        generateAiBeardIdea(baseDiagnosis),
        minWait,
      ]);

      if (!isCancelled) {
        onFinished(aiProposal);
      }
    };

    void runAnalysis();

    return () => {
      isCancelled = true;
    };
  }, [baseDiagnosis, onFinished]);

  return (
    <main style={{ maxWidth: 460, margin: '0 auto', padding: 40, textAlign: 'center' }}>
      <h2>顔の特徴とアイデアを分析中...</h2>
      <p style={{ color: '#666', fontSize: 14 }}>
        固定データ基準の提案と、AI独自アイデアを比較準備しています
      </p>
    </main>
  );
}