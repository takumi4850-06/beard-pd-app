const WORKER_URL = 'https://beard-pd-worker.fukutaku50.workers.dev';

export async function generateBeardImage(prompt: string): Promise<string> {
  const response = await fetch(WORKER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`画像生成に失敗しました (${response.status}): ${errorText}`);
  }

  const imageBlob = await response.blob();
  return URL.createObjectURL(imageBlob);
}