import { useState } from 'react';
import type { FaceShape, HairStyleType } from '../types/diagnosis';
import { FACE_TYPE_OPTIONS, HAIR_STYLE_OPTIONS } from '../data/selectionOptions';

interface ManualSelectViewProps {
  onComplete: (selectedFaceType: FaceShape, selectedHairStyle: HairStyleType) => void;
  onBackHome: () => void;
}

export function ManualSelectView({ onComplete, onBackHome }: ManualSelectViewProps) {
  const [subStep, setSubStep] = useState<'face' | 'hair'>('face');
  const [selectedFace, setSelectedFace] = useState<FaceShape | null>(null);

  const handleSelectFace = (face: FaceShape) => {
    setSelectedFace(face);
    setSubStep('hair');
  };

  const handleSelectHair = (hair: HairStyleType) => {
    if (!selectedFace) return;
    onComplete(selectedFace, hair);
  };

  return (
    <main style={{ maxWidth: 440, margin: '0 auto', padding: 24 }}>
      <p style={{ fontSize: 12, fontWeight: 'bold', color: '#ea580c', margin: '0 0 6px' }}>
        {subStep === 'face' ? 'STEP 1 / 2：顔のタイプを選択' : 'STEP 2 / 2：髪型を選択'}
      </p>

      <h2 style={{ margin: '0 0 8px' }}>
        {subStep === 'face' ? '自分の顔タイプを選んでください' : '現在の髪型を選んでください'}
      </h2>

      {subStep === 'hair' && selectedFace && (
        <p style={{ fontSize: 13, color: '#555', margin: '0 0 16px' }}>
          選択中の顔タイプ：<strong>{selectedFace}</strong>
        </p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        {subStep === 'face'
          ? FACE_TYPE_OPTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectFace(item.label)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: 12,
                  border: '1px solid #ddd',
                  backgroundColor: '#fff',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontWeight: 'bold', fontSize: 15 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>{item.description}</div>
              </button>
            ))
          : HAIR_STYLE_OPTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectHair(item.label)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: 12,
                  border: '1px solid #ddd',
                  backgroundColor: '#fff',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontWeight: 'bold', fontSize: 15 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>{item.description}</div>
              </button>
            ))}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
        {subStep === 'hair' && (
          <button
            type="button"
            onClick={() => setSubStep('face')}
            style={{
              flex: 1,
              padding: '11px 14px',
              borderRadius: 10,
              border: '1px solid #ccc',
              backgroundColor: '#fff',
              cursor: 'pointer',
            }}
          >
            顔タイプ選択へ戻る
          </button>
        )}

        <button
          type="button"
          onClick={onBackHome}
          style={{
            flex: 1,
            padding: '11px 14px',
            borderRadius: 10,
            border: '1px solid #ccc',
            backgroundColor: '#f8fafc',
            cursor: 'pointer',
          }}
        >
          ホームへ戻る
        </button>
      </div>
    </main>
  );
}