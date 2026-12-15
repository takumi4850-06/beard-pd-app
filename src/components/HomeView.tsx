import { useEffect, useRef, useState } from 'react';

interface HomeViewProps {
  onPhotoSelected: (dataUrl: string) => void;
  onStartManualSelect: () => void;
}

export function HomeView({ onPhotoSelected, onStartManualSelect }: HomeViewProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((track) => track.stop());
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleStartCamera = async () => {
    setErrorMessage(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMessage('このブラウザはカメラ直接起動に未対応です。画像選択をご利用ください。');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      setIsCameraOpen(true);

      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setErrorMessage('カメラを起動できませんでした（権限が拒否されたか、カメラが見つかりません）。');
    }
  };

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const sourceWidth = video.videoWidth || 640;
    const sourceHeight = video.videoHeight || 480;
    const scale = Math.min(1, 511 / Math.max(sourceWidth, sourceHeight));
    const width = Math.round(sourceWidth * scale);
    const height = Math.round(sourceHeight * scale);
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    stopCamera();
    onPhotoSelected(dataUrl);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        stopCamera();
        onPhotoSelected(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <main style={{ maxWidth: 420, margin: '0 auto', padding: 24, textAlign: 'center' }}>
      <h1>Beard PD Prototype</h1>
      <p style={{ color: '#555', fontSize: 14 }}>
        カメラ撮影・写真選択、または自分の特徴を選んで似合う髭を比較します。
      </p>

      {!isCameraOpen ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
          <button
            type="button"
            onClick={handleStartCamera}
            style={{
              width: '100%',
              padding: '14px 20px',
              fontSize: 16,
              fontWeight: 'bold',
              borderRadius: 12,
              border: 'none',
              backgroundColor: '#ea580c',
              color: '#fff',
              cursor: 'pointer',
            }}
          >
            カメラを起動して撮影
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: 14,
              borderRadius: 12,
              border: '1px solid #ccc',
              backgroundColor: '#fff',
              cursor: 'pointer',
            }}
          >
            写真ファイルから選ぶ
          </button>

          <button
            type="button"
            onClick={() => {
              stopCamera();
              onStartManualSelect();
            }}
            style={{
              width: '100%',
              padding: '13px 16px',
              fontSize: 15,
              fontWeight: 'bold',
              borderRadius: 12,
              border: '2px solid #ea580c',
              backgroundColor: '#fff7ed',
              color: '#ea580c',
              cursor: 'pointer',
              marginTop: 4,
            }}
          >
            自分の特徴を選んで判別（顔タイプ・髪型）
          </button>
        </div>
      ) : (
        <div style={{ marginTop: 20 }}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              width: '100%',
              borderRadius: 12,
              backgroundColor: '#000',
              transform: 'scaleX(-1)',
            }}
          />

          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <button
              type="button"
              onClick={handleCapture}
              style={{
                flex: 1,
                padding: '12px 16px',
                fontSize: 15,
                fontWeight: 'bold',
                borderRadius: 10,
                border: 'none',
                backgroundColor: '#ea580c',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              撮影する
            </button>

            <button
              type="button"
              onClick={stopCamera}
              style={{
                padding: '12px 16px',
                fontSize: 14,
                borderRadius: 10,
                border: '1px solid #ccc',
                backgroundColor: '#fff',
                cursor: 'pointer',
              }}
            >
              閉じる
            </button>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {errorMessage && (
        <p style={{ color: '#dc2626', fontSize: 13, marginTop: 12 }}>{errorMessage}</p>
      )}
    </main>
  );
}