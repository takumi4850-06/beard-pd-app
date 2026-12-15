import { useEffect, useState } from 'react';
import type { BeardProposal, DiagnosisResult } from '../types/diagnosis';
import { generateBeardPreviewImage } from '../services/beardImageService';
import './ResultView.css';

interface ResultViewProps {
  photoUrl: string | null;
  diagnosis: DiagnosisResult;
  onRetry: () => void;
}

function ProposalCard({
  variant,
  badgeText,
  proposal,
  selected,
  onSelect,
  previewUrl,
  isGenerating,
  generateError,
}: {
  variant: 'data' | 'ai';
  badgeText: string;
  proposal: BeardProposal;
  selected: boolean;
  onSelect: () => void;
  previewUrl: string | null;
  isGenerating: boolean;
  generateError: string | null;
}) {
  const matchRate = Math.max(0, Math.min(100, proposal.matchRate));

  return (
    <article
      className={`proposal-card proposal-card--${variant}${selected ? ' is-selected' : ''}`}
    >
      <div className="proposal-card__topline">
        <span className="proposal-card__badge">{badgeText}</span>
        <span className="proposal-card__source">
          {proposal.isAiGenerated ? 'AIによる提案' : '基準データ'}
        </span>
      </div>

      <div className="proposal-card__heading">
        <h3>{proposal.styleName}</h3>
        <p>{proposal.headline}</p>
      </div>

      <figure className="proposal-card__visual">
        {isGenerating && (
          <div className="preview-loading" aria-live="polite" aria-busy="true">
            <span className="preview-loading__spinner" aria-hidden="true" />
            <strong>スタイルを試着中</strong>
            <span>あなたの写真に合わせてイメージを作成しています</span>
          </div>
        )}

        {!isGenerating && previewUrl && (
          <img
            src={previewUrl}
            alt={`${proposal.styleName}の生成イメージ`}
            className="proposal-card__image"
          />
        )}

        {!isGenerating && !previewUrl && generateError && (
          <div className="preview-error" role="alert">
            <strong>画像を表示できませんでした</strong>
            <span>{generateError}</span>
          </div>
        )}
        <figcaption>IMAGE PREVIEW</figcaption>
      </figure>

      <div className="proposal-card__metrics">
        <div className="proposal-card__match">
          <div className="proposal-card__metric-label">マッチ度</div>
          <div className="proposal-card__metric-value">
            {proposal.matchRate}
            <span>%</span>
          </div>
          <div className="proposal-card__meter" aria-hidden="true">
            <span style={{ width: `${matchRate}%` }} />
          </div>
        </div>
        <div className="proposal-card__maintenance">
          <span className="proposal-card__metric-label">お手入れ</span>
          <strong>{proposal.maintenanceLevel}</strong>
        </div>
      </div>

      <p className="proposal-card__reason">{proposal.reason}</p>

      <div className="proposal-card__tip">
        <span className="proposal-card__tip-label">スタイリングのヒント</span>
        <p>{proposal.tip}</p>
      </div>

      <button
        type="button"
        onClick={onSelect}
        className="proposal-card__button"
        aria-pressed={selected}
      >
        {selected ? '比較中のスタイル' : 'このスタイルを選んで比較'}
        <span aria-hidden="true">{selected ? '✓' : '→'}</span>
      </button>
    </article>
  );
}

export function ResultView({ photoUrl, diagnosis, onRetry }: ResultViewProps) {
  const [selectedSide, setSelectedSide] = useState<'data' | 'ai'>('data');
  const [dataImageUrl, setDataImageUrl] = useState<string | null>(null);
  const [aiImageUrl, setAiImageUrl] = useState<string | null>(null);
  const [loadingDataImg, setLoadingDataImg] = useState(false);
  const [loadingAiImg, setLoadingAiImg] = useState(false);
  const [dataImgError, setDataImgError] = useState<string | null>(null);
  const [aiImgError, setAiImgError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let createdDataUrl: string | null = null;
    let createdAiUrl: string | null = null;

    setLoadingDataImg(true);
    setLoadingAiImg(true);
    setDataImgError(null);
    setAiImgError(null);

    generateBeardPreviewImage({
      beardStyleName: diagnosis.dataBasedProposal.styleName,
      faceShape: diagnosis.faceShape,
      hairStyle: diagnosis.hairStyle,
      variantLabel: 'data',
      photoUrl,
    })
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        createdDataUrl = url;
        setDataImageUrl(url);
      })
      .catch((err: unknown) => {
        if (active) {
          setDataImgError(err instanceof Error ? err.message : '生成に失敗しました');
        }
      })
      .finally(() => {
        if (active) setLoadingDataImg(false);
      });

    generateBeardPreviewImage({
      beardStyleName: diagnosis.aiIdeaProposal.styleName,
      faceShape: diagnosis.faceShape,
      hairStyle: diagnosis.hairStyle,
      variantLabel: 'ai',
      photoUrl,
    })
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        createdAiUrl = url;
        setAiImageUrl(url);
      })
      .catch((err: unknown) => {
        if (active) {
          setAiImgError(err instanceof Error ? err.message : '生成に失敗しました');
        }
      })
      .finally(() => {
        if (active) setLoadingAiImg(false);
      });

    return () => {
      active = false;
      if (createdDataUrl) URL.revokeObjectURL(createdDataUrl);
      if (createdAiUrl) URL.revokeObjectURL(createdAiUrl);
    };
  }, [
    photoUrl,
    diagnosis.faceShape,
    diagnosis.hairStyle,
    diagnosis.dataBasedProposal.styleName,
    diagnosis.aiIdeaProposal.styleName,
  ]);

  const selectedProposal =
    selectedSide === 'data' ? diagnosis.dataBasedProposal : diagnosis.aiIdeaProposal;

  return (
    <main className="result-page">
      <div className="result-shell">
        <header className="result-header">
          <div className="result-brand">
            <span className="result-brand__mark" aria-hidden="true">
              B
            </span>
            <span className="result-brand__name">
              BEARD PD
              <small>GROOMING STUDIO</small>
            </span>
          </div>
          <span className="result-header__edition">PERSONAL STYLE REPORT&nbsp; / &nbsp;01</span>
        </header>

        <section className="result-intro">
          <div>
            <p className="result-eyebrow">YOUR PERSONAL GROOMING GUIDE</p>
            <h1>
              似合う髭を、
              <br />
              ふたつの視点から。
            </h1>
            <p className="result-intro__copy">
              顔立ちと髪型のバランスをもとに、あなたらしいスタイルを提案します。
            </p>
          </div>
          <div className="result-intro__moustache" aria-hidden="true">
            <span>THE ART OF GROOMING</span>
            <img src="/beard-moustache.png" alt="" />
            <small>PERSONAL STYLE · 01</small>
          </div>
        </section>

        <section
          className={`result-context${photoUrl ? '' : ' result-context--without-photo'}`}
          aria-label="診断プロフィール"
        >
          {photoUrl && (
            <figure className="result-photo">
              <img src={photoUrl} alt="診断に使用した写真" />
              <figcaption>YOUR PHOTO</figcaption>
            </figure>
          )}

          <div className="result-profile">
            <div className="result-section-label">
              <span>01</span>
              <span>YOUR PROFILE</span>
            </div>
            <p className="result-profile__mode">
              {diagnosis.inputMode === 'manual' ? 'プロフィールから診断' : '写真から診断'}
            </p>
            <div className="result-profile__traits">
              <div>
                <span>顔タイプ</span>
                <strong>{diagnosis.faceShape}</strong>
              </div>
              <div>
                <span>髪型</span>
                <strong>{diagnosis.hairStyle}</strong>
              </div>
            </div>
            <p className="result-profile__comment">{diagnosis.summaryComment}</p>
            <div className="result-profile__preferences">
              <span>
                <small>目指す印象</small>
                {diagnosis.surveyFixed.impressionGoal}
              </span>
              <span>
                <small>お手入れ頻度</small>
                {diagnosis.surveyFixed.careFrequency}
              </span>
              <span>
                <small>髭の濃さ</small>
                {diagnosis.surveyFixed.growthDensity}
              </span>
            </div>
          </div>
        </section>

        <section className="result-comparison" aria-labelledby="comparison-title">
          <div className="result-comparison__heading">
            <div>
              <div className="result-section-label">
                <span>02</span>
                <span>THE STYLE EDIT</span>
              </div>
              <h2 id="comparison-title">ふたつのスタイルを比べる</h2>
              <p>気になる提案を選ぶと、選択中のスタイルとしてマークされます。</p>
            </div>
            <div className="result-comparison__selected">
              <span>選択中</span>
              <strong>{selectedProposal.styleName}</strong>
            </div>
          </div>

          <div className="proposal-grid">
            <ProposalCard
              variant="data"
              badgeText="基準データから"
              proposal={diagnosis.dataBasedProposal}
              selected={selectedSide === 'data'}
              onSelect={() => setSelectedSide('data')}
              previewUrl={dataImageUrl}
              isGenerating={loadingDataImg}
              generateError={dataImgError}
            />

            <ProposalCard
              variant="ai"
              badgeText="AIのアイデア"
              proposal={diagnosis.aiIdeaProposal}
              selected={selectedSide === 'ai'}
              onSelect={() => setSelectedSide('ai')}
              previewUrl={aiImageUrl}
              isGenerating={loadingAiImg}
              generateError={aiImgError}
            />
          </div>
        </section>

        <footer className="result-footer">
          <span>BEARD PD&nbsp; — &nbsp;FIND YOUR OWN STYLE</span>
          <button type="button" onClick={onRetry} className="result-retry">
            別の写真・条件で診断する
            <span aria-hidden="true">↗</span>
          </button>
        </footer>
      </div>
    </main>
  );
}
