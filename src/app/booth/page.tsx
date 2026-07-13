'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

interface Template {
  id: string;
  name: string;
  slotsCount: number;
}

const templates: Record<string, Template> = {
  'strip-3': { id: 'strip-3', name: 'Classic 3 Strip', slotsCount: 3 },
  'strip-4': { id: 'strip-4', name: 'Classic 4 Strip', slotsCount: 4 },
  'strip-3-spaced': { id: 'strip-3-spaced', name: 'Spaced 3 Strip', slotsCount: 3 },
  'strip-3-rounded': { id: 'strip-3-rounded', name: 'Rounded 3 Strip', slotsCount: 3 },
  'strip-3-wavy': { id: 'strip-3-wavy', name: 'Wavy 3 Strip', slotsCount: 3 },
  'strip-3-deco': { id: 'strip-3-deco', name: 'Deco 3 Strip', slotsCount: 3 },
  '4r-single-h': { id: '4r-single-h', name: 'Landscape Single', slotsCount: 1 },
  '4r-grid-4': { id: '4r-grid-4', name: 'Grid 2x2', slotsCount: 4 },
  '4r-left-large': { id: '4r-left-large', name: 'Left Focus', slotsCount: 3 },
  '4r-single-v': { id: '4r-single-v', name: 'Portrait Single', slotsCount: 1 },
  '4r-2-stacked': { id: '4r-2-stacked', name: 'Stacked Double', slotsCount: 2 },
  'polaroid-sq': { id: 'polaroid-sq', name: 'Classic Polaroid', slotsCount: 1 },
  'polaroid-h': { id: 'polaroid-h', name: 'Wide Polaroid', slotsCount: 1 },
  'polaroid-wavy': { id: 'polaroid-wavy', name: 'Wavy Polaroid', slotsCount: 1 },
  'polaroid-deco': { id: 'polaroid-deco', name: 'Deco Polaroid', slotsCount: 1 },
  'polaroid-2-stacked': { id: 'polaroid-2-stacked', name: 'Double Polaroid', slotsCount: 2 },
};

const defaultTemplate: Template = {
  id: 'strip-3',
  name: 'Classic 3 Strip',
  slotsCount: 3,
};

function BoothContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template') || 'strip-3';
  const template = templates[templateId] || defaultTemplate;

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isSimulated, setIsSimulated] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [capturing, setCapturing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize camera
  useEffect(() => {
    async function startCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.warn('Gagal mengakses webcam fisik, mengaktifkan opsi simulasi:', err);
        setCameraError(
          'Webcam tidak terdeteksi atau izin kamera ditolak. Kamu bisa menggunakan opsi "Simulasikan Kamera" di bawah untuk mencoba alur aplikasi.'
        );
      }
    }

    startCamera();

    return () => {
      // Clean up camera stream
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const enableSimulation = () => {
    setIsSimulated(true);
    setCameraError(null);
  };

  const handleRetakeAll = () => {
    setPhotos([]);
  };

  const handleContinueToEditor = () => {
    localStorage.setItem('captured-photos', JSON.stringify(photos));
    router.push(`/editor?template=${template.id}`);
  };

  const startCaptureSequence = async () => {
    if (capturing || (!stream && !isSimulated)) return;
    setCapturing(true);
    setPhotos([]);

    // Sequence capturing photos one by one
    for (let i = 0; i < template.slotsCount; i++) {
      setCurrentPhotoIndex(i);

      // 3-second countdown
      for (let count = 3; count > 0; count--) {
        setCountdown(count);
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
      setCountdown(0);

      // Flash & capture snapshot
      setFlashActive(true);
      capturePhoto(i);
      await new Promise((resolve) => setTimeout(resolve, 150));
      setFlashActive(false);
      setCountdown(null);

      // Short delay between photos (except last photo)
      if (i < template.slotsCount - 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }

    setCapturing(false);
  };

  const capturePhoto = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (isSimulated) {
      // Generate simulated photo on canvas
      canvas.width = 640;
      canvas.height = 480;

      const colors = ['#fde047', '#f9a8d4', '#4f46e5', '#86efac'];
      const randomColor = colors[index % colors.length];

      // Draw background color
      ctx.fillStyle = randomColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid pattern
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw text info
      ctx.fillStyle = '#111111';
      ctx.font = '120px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const emojis = ['📸', '✌️', '😎', '😜', '⚡'];
      const emoji = emojis[index % emojis.length];
      ctx.fillText(emoji, canvas.width / 2, canvas.height / 2 - 20);

      ctx.fillStyle = '#111111';
      ctx.font = '900 24px sans-serif';
      ctx.fillText(`SIMULASI PHOTOBOOTH`, canvas.width / 2, canvas.height / 2 + 70);
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`Foto ke-${index + 1} dari ${template.slotsCount}`, canvas.width / 2, canvas.height / 2 + 105);

    } else if (videoRef.current) {
      const video = videoRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;

      // Draw mirrored frame from webcam
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    const dataUrl = canvas.toDataURL('image/jpeg');
    setPhotos((prev) => [...prev, dataUrl]);
  };

  const isReviewMode = photos.length === template.slotsCount && !capturing;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#fafafa] text-[#111111]">
      {/* Header Navigation */}
      <nav className="bg-white border-b-[3px] border-[#111111] flex items-center justify-between px-5 md:px-10 h-[70px] sticky top-0 z-[99]">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#fde047] border-[3px] border-[#111111] shadow-[3px_3px_0px_0px_#111111] flex items-center justify-center font-black text-xl select-none">
            B
          </div>
          <span className="font-black text-2xl tracking-tighter uppercase select-none">
            BOOTHIHT
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <span className="bg-[#f9a8d4] text-[#111111] border-[3px] border-[#111111] px-3 py-1 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_#111111]">
            Beta v1.0
          </span>
        </div>
      </nav>

      {/* Main capture / review interface */}
      <main className="flex-1 bg-gray-100 p-4 md:p-8 flex flex-col relative">
        {/* Sub Navigation */}
        <nav className="mb-6 flex justify-between items-center max-w-4xl mx-auto w-full">
          <Link
            href="/templates"
            className="font-black text-xl hover:underline decoration-[3px] underline-offset-4 text-[#111111] uppercase tracking-tighter"
          >
            ← Kembali
          </Link>
          <div className="font-black text-xl uppercase tracking-tighter text-[#111111]">
            BOOTHIHT {isReviewMode ? 'REVIEW' : 'CAMERA'}
          </div>
        </nav>

        {isReviewMode ? (
          <div className="flex-1 flex flex-col items-center max-w-5xl mx-auto w-full">
            <h1 className="font-black text-4xl uppercase tracking-tighter mb-8 text-center text-[#111111]">
              Review Foto
            </h1>

            {/* Photo previews list: 2 cols on mobile, 4 cols on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 w-full">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className="relative aspect-[3/4] bg-white border-[3px] border-[#111111] p-2 shadow-[6px_6px_0px_0px_#111111]"
                >
                  <div className="absolute top-2 left-2 bg-[#111111] text-white px-2 py-0.5 text-xs font-bold font-mono z-10 select-none border-[1.5px] border-[#111111]">
                    #{index + 1}
                  </div>
                  <img
                    alt={`Foto ${index + 1}`}
                    className="w-full h-full object-cover border-[2.5px] border-[#111111]"
                    src={photo}
                  />
                </div>
              ))}
            </div>

            {/* Buttons for Action */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-2xl">
              {/* Retake All Button */}
              <button
                onClick={handleRetakeAll}
                className="inline-flex items-center justify-center font-bold uppercase tracking-widest border-[3px] border-[#111111] transition-all duration-150 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-none shadow-[6px_6px_0px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#111111] py-2 px-6 text-sm bg-white text-black hover:bg-gray-200 h-14 w-full sm:w-64 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-2 w-5 h-5 shrink-0"
                >
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                </svg>
                FOTO ULANG SEMUA
              </button>

              {/* Continue to Editor Button */}
              <button
                onClick={handleContinueToEditor}
                className="inline-flex items-center justify-center font-bold uppercase tracking-widest border-[3px] border-[#111111] transition-all duration-150 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-none shadow-[6px_6px_0px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#111111] py-2 px-6 text-sm bg-[#fde047] text-[#111111] hover:bg-[#86efac] h-14 w-full sm:w-64 cursor-pointer"
              >
                LANJUT EDITOR
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-2 w-5 h-5 shrink-0"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center max-w-4xl mx-auto w-full">

            {/* Progress Indicators */}
            <div className="mb-4 flex items-center justify-between w-full">
              <div className="bg-[#fde047] text-black font-black uppercase px-4 py-2 border-[3px] border-[#111111] text-sm shadow-[3px_3px_0px_0px_#111111]">
                Foto {photos.length} / {template.slotsCount}
              </div>
              <div className="bg-white text-black font-black uppercase px-4 py-2 border-[3px] border-[#111111] text-sm shadow-[3px_3px_0px_0px_#111111]">
                {template.name}
              </div>
            </div>

            {/* Viewfinder View */}
            <div className="relative w-full aspect-[3/4] md:aspect-video bg-black border-[3px] border-[#111111] shadow-[6px_6px_0px_0px_#111111] overflow-hidden mb-8">

              {/* Real Webcam Video Stream */}
              {!cameraError && !isSimulated && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
                ></video>
              )}

              {/* Simulated Animated Viewfinder (For testing/fallback) */}
              {isSimulated && (
                <div className="absolute inset-0 bg-[#4f46e5] flex flex-col items-center justify-center p-4 text-white uppercase tracking-wider bg-[radial-gradient(#111111_1.5px,transparent_1.5px)] [background-size:24px_24px]">
                  <div className="w-16 h-16 border-[3px] border-white rounded-full flex items-center justify-center animate-spin border-t-transparent mb-4"></div>
                  <div className="font-black text-xl tracking-widest text-[#fde047] drop-shadow-[2px_2px_0_#111111]">
                    MOCK CAMERA FEED
                  </div>
                  <div className="text-xs font-semibold mt-2 opacity-80">
                    Simulasi siap. Klik tombol "Mulai Foto" di bawah.
                  </div>
                </div>
              )}

              {/* Error fallback box */}
              {cameraError && (
                <div className="absolute inset-0 bg-white p-6 md:p-8 flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 bg-red-200 border-[3px] border-[#111111] flex items-center justify-center text-red-600 font-black text-3xl mb-4 shadow-[3px_3px_0px_0px_#111111]">
                    !
                  </div>
                  <p className="font-bold text-sm text-[#111111] max-w-md uppercase tracking-wide mb-6">
                    {cameraError}
                  </p>
                  <button
                    onClick={enableSimulation}
                    className="bg-[#86efac] text-[#111111] border-[3px] border-[#111111] px-6 py-3 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer"
                  >
                    Simulasikan Kamera
                  </button>
                </div>
              )}

              {/* Flash Screen Overlay */}
              <div
                className={`absolute inset-0 bg-white z-40 transition-opacity duration-75 ${flashActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
              ></div>

              {/* Countdown Overlay text */}
              {countdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center z-30 bg-black/35 select-none animate-ping">
                  <span className="text-8xl md:text-9xl font-black font-mono text-[#fde047] drop-shadow-[5px_5px_0px_rgba(17,17,17,1)]">
                    {countdown === 0 ? 'SAY CHEESE!' : countdown}
                  </span>
                </div>
              )}

              {/* Status capturing indicators */}
              {capturing && countdown === null && (
                <div className="absolute top-4 left-4 bg-red-500 text-white font-black text-xs px-3 py-1 border-[2.5px] border-[#111111] shadow-[2px_2px_0_#111111] animate-pulse uppercase tracking-wider z-20">
                  SNAP {currentPhotoIndex + 1} / {template.slotsCount}
                </div>
              )}
            </div>

            {/* Hidden Snapshot Canvas */}
            <canvas ref={canvasRef} className="hidden"></canvas>

            {/* Capture Trigger Button */}
            <button
              onClick={startCaptureSequence}
              disabled={capturing || (!stream && !isSimulated)}
              className="inline-flex items-center justify-center font-bold uppercase tracking-widest border-[3px] border-[#111111] transition-all duration-150 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none shadow-[6px_6px_0px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#111111] py-2 px-6 w-full max-w-sm h-16 text-xl bg-[#4f46e5] text-white hover:bg-black group cursor-pointer disabled:cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform shrink-0"
              >
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                <circle cx="12" cy="13" r="3" />
              </svg>
              {capturing ? 'MENANGKAP FOTO...' : 'MULAI FOTO'}
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-white py-10 text-center border-t-[6px] border-b-0 border-l-0 border-r-0 border-[#fde047]">
        <p className="font-mono text-sm">
          © 2026 BOOTHIHT. Open Source Project by{' '}
          <a
            href="https://awgverse.site/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#fde047] transition-colors hover:underline decoration-[#fde047] underline-offset-4 font-bold"
          >
            awgxidn
          </a>
          .
        </p>
        <div className="flex items-center justify-center gap-4 mt-4 text-xs font-black uppercase opacity-60">
          <a
            className="hover:text-[#fde047] transition-colors hover:underline decoration-[#fde047] underline-offset-4"
            href="#"
          >
            Terms of Service
          </a>
          <span>•</span>
          <a
            className="hover:text-[#fde047] transition-colors hover:underline decoration-[#fde047] underline-offset-4"
            href="#"
          >
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
}

export default function BoothPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="font-black text-2xl uppercase tracking-widest text-[#111111] animate-pulse">
          Loading Booth...
        </div>
      </div>
    }>
      <BoothContent />
    </Suspense>
  );
}
