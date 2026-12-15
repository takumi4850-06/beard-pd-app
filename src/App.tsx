import { useState } from 'react';
import type {
  BeardProposal,
  DiagnosisResult,
  FaceShape,
  HairStyleType,
  ScreenStep,
} from './types/diagnosis';
import { BASE_DIAGNOSIS } from './data/mockDiagnosis';
import { HomeView } from './components/HomeView';
import { ManualSelectView } from './components/ManualSelectView';
import { LoadingView } from './components/LoadingView';
import { ResultView } from './components/ResultView';

export function App() {
  const [step, setStep] = useState<ScreenStep>('home');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult>(BASE_DIAGNOSIS);

  const handlePhotoSelected = (dataUrl: string) => {
    setPhotoUrl(dataUrl);
    setDiagnosis({
      ...BASE_DIAGNOSIS,
      inputMode: 'photo',
    });
    setStep('loading');
  };

  const handleManualSelected = (faceShape: FaceShape, hairStyle: HairStyleType) => {
    setPhotoUrl(null);
    setDiagnosis({
      ...BASE_DIAGNOSIS,
      inputMode: 'manual',
      faceShape,
      hairStyle,
      summaryComment: `選択された「${faceShape}」と「${hairStyle}」の組み合わせを基準に、固定データ案とAI独自アイデアを比較しています。`,
      surveyFixed: {
        ...BASE_DIAGNOSIS.surveyFixed,
        hairStyleNote: hairStyle,
      },
    });
    setStep('loading');
  };

  const handleLoadingFinished = (generatedAiProposal: BeardProposal) => {
    setDiagnosis((prev) => ({
      ...prev,
      aiIdeaProposal: generatedAiProposal,
    }));
    setStep('result');
  };

  const handleRetry = () => {
    setPhotoUrl(null);
    setStep('home');
  };

  if (step === 'home') {
    return (
      <HomeView
        onPhotoSelected={handlePhotoSelected}
        onStartManualSelect={() => setStep('select')}
      />
    );
  }

  if (step === 'select') {
    return (
      <ManualSelectView
        onComplete={handleManualSelected}
        onBackHome={() => setStep('home')}
      />
    );
  }

  if (step === 'loading') {
    return (
      <LoadingView
        baseDiagnosis={diagnosis}
        onFinished={handleLoadingFinished}
      />
    );
  }

  return (
    <ResultView
      photoUrl={photoUrl}
      diagnosis={diagnosis}
      onRetry={handleRetry}
    />
  );
}

export default App;