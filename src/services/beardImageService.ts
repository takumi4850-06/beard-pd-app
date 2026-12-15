import type { FaceShape, HairStyleType } from '../types/diagnosis';

const WORKER_URL = 'https://beard-pd-worker.fukutaku50.workers.dev';

interface BuildBeardPromptParams {
  beardStyleName: string;
  faceShape: FaceShape;
  hairStyle: HairStyleType;
  variantLabel: 'data' | 'ai';
  hasPhoto: boolean;
}

export function buildBeardPrompt({
  beardStyleName,
  faceShape,
  hairStyle,
  variantLabel,
  hasPhoto,
}: BuildBeardPromptParams): string {
  const nuance =
    variantLabel === 'data'
      ? 'clean, well-balanced, natural grooming that harmonizes with facial proportions'
      : 'creative, stylish variation with subtle character while keeping natural skin texture';

  if (hasPhoto) {
    return [
      'Edit the input portrait photo to add facial hair.',
      `Keep the exact same person, identity, facial features, expression, skin tone, and ${hairStyle} hairstyle.`,
      `Add a ${beardStyleName} beard style suited for a ${faceShape} face shape, with ${nuance}.`,
      'Realistic natural lighting, authentic hair follicles, natural portrait photography.',
    ].join(' ');
  }

  return [
    `Realistic portrait photograph of a young East Asian man with ${hairStyle} hair and a ${faceShape} face shape.`,
    `Features a ${beardStyleName} beard style, ${nuance}.`,
    'Soft natural lighting, clean background, sharp focus on face and beard.',
  ].join(' ');
}

export async function generateBeardPreviewImage(
  params: Omit<BuildBeardPromptParams, 'hasPhoto'> & { photoUrl: string | null }
): Promise<string> {
  const prompt = buildBeardPrompt({
    beardStyleName: params.beardStyleName,
    faceShape: params.faceShape,
    hairStyle: params.hairStyle,
    variantLabel: params.variantLabel,
    hasPhoto: Boolean(params.photoUrl),
  });

  const response = await fetch(WORKER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      imageDataUrl: params.photoUrl,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`画像生成に失敗しました (${response.status}): ${text}`);
  }

  const blob = await response.blob();
  return URL.createObjectURL(blob);
}