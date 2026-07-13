'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { templates, Template } from '../templates/page';

interface ActiveSticker {
  id: string;
  emoji: string;
  imageSrc?: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
  flip?: boolean;
  hasOutline?: boolean;
  outlineColor?: string;
  outlineSize?: number;
}

interface PhotoOffset {
  x: number;
  y: number;
  scale: number;
}

const mockImages = [
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fde047" /><stop offset="100%" stop-color="%234f46e5" /></linearGradient></defs><rect width="600" height="800" fill="url(%23g1)" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="80" fill="white" font-weight="bold">MOCK PHOTO 1</text></svg>',
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f9a8d4" /><stop offset="100%" stop-color="%234f46e5" /></linearGradient></defs><rect width="600" height="800" fill="url(%23g2)" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="80" fill="white" font-weight="bold">MOCK PHOTO 2</text></svg>',
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><defs><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%2386efac" /><stop offset="100%" stop-color="%234f46e5" /></linearGradient></defs><rect width="600" height="800" fill="url(%23g3)" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="80" fill="white" font-weight="bold">MOCK PHOTO 3</text></svg>',
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800"><defs><linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ff9e2c" /><stop offset="100%" stop-color="%234f46e5" /></linearGradient></defs><rect width="600" height="800" fill="url(%23g4)" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="80" fill="white" font-weight="bold">MOCK PHOTO 4</text></svg>'
];

const stickerEmojis = [
  '✨', '🔥', '🎀', '🍒', '⭐', '🎸', '🕹️', '🌈', '⚡', '🎈',
  '🧸', '🌸', '👑', '💎', '🦋', '🏄', '🍔', '🍟', '🥑', '🍕',
  '😎', '👾', '🛹', '🎬', '📻', '📹', '💿', '💖', '💯', '🧨',
  '🚀', '👽', '💅', '💄', '💋', '🍿', '🎟️', '📽️', '🥂', '🏆'
];

const defaultTemplate: Template = templates[0];

function EditorContent() {
  const searchParams = useSearchParams();
  const templateId = searchParams.get('template') || 'strip-3';
  const template = templates.find((t) => t.id === templateId) || defaultTemplate;
  const [ratioW, ratioH] = template.aspectRatio.split('/').map((v) => parseFloat(v));

  const [photos, setPhotos] = useState<string[]>([]);
  const [frameColor, setFrameColor] = useState('rgb(255, 255, 255)');
  const [photosOffset, setPhotosOffset] = useState<PhotoOffset[]>([]);
  const [stickers, setStickers] = useState<ActiveSticker[]>([]);
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);
  const [frameScale, setFrameScale] = useState(0.85);

  const [bgMode, setBgMode] = useState<'solid' | 'preset' | 'custom'>('solid');
  const [gradStart, setGradStart] = useState('#fde047');
  const [gradEnd, setGradEnd] = useState('#f9a8d4');
  const [gradAngle, setGradAngle] = useState(135);

  const [galleryPhotos, setGalleryPhotos] = useState<string[]>([]);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [cameraModalIndex, setCameraModalIndex] = useState<number | null>(null);
  const [replaceSlotIndex, setReplaceSlotIndex] = useState<number | null>(null);
  
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const modalStreamRef = useRef<MediaStream | null>(null);
  const slotReplaceInputRef = useRef<HTMLInputElement>(null);

  const [hoveredSlotIndex, setHoveredSlotIndex] = useState<number | null>(null);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);

  const [sidebarWidth, setSidebarWidth] = useState(320);
  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [showMobileWarning, setShowMobileWarning] = useState(true);

  // Dragging states
  const [draggingSlotIndex, setDraggingSlotIndex] = useState<number | null>(null);
  const [draggingStickerId, setDraggingStickerId] = useState<string | null>(null);
  
  // AI Sticker processing simulation
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [rawStickerSrc, setRawStickerSrc] = useState<string | null>(null);
  const [processedStickerSrc, setProcessedStickerSrc] = useState<string | null>(null);
  const [bgThreshold, setBgThreshold] = useState(60);
  const [isProcessingSticker, setIsProcessingSticker] = useState(false);
  const [isStickerCameraActive, setIsStickerCameraActive] = useState(false);
  const [bgKeyColor, setBgKeyColor] = useState<[number, number, number] | null>(null);

  const stickerVideoRef = useRef<HTMLVideoElement>(null);
  const stickerStreamRef = useRef<MediaStream | null>(null);

  const dragStartRef = useRef({ x: 0, y: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const aiInputRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeUploadIndex, setActiveUploadIndex] = useState<number | null>(null);

  // Load photos from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('captured-photos');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPhotos(parsed);
        setGalleryPhotos(parsed); // Initialize gallery list
      } catch (e) {
        console.error('Gagal memuat captured-photos:', e);
      }
    }
  }, []);

  // Check screen width for desktop mode and auto-scale preview canvas on mobile/tablet
  useEffect(() => {
    const checkSize = () => {
      const isDesk = window.innerWidth >= 768;
      setIsDesktop(isDesk);
      if (!isDesk) {
        setSidebarWidth(window.innerWidth);
        // Auto scale to fit the mobile/tablet preview viewport container safely
        const previewHeight = window.innerHeight * 0.45;
        const previewWidth = window.innerWidth;
        const frameWidth = 500;
        const frameHeight = template ? (parseFloat(template.viewBox.split(' ')[3]) || 1500) : 1500;
        
        const scaleW = (previewWidth - 48) / frameWidth;
        const scaleH = (previewHeight - 48) / frameHeight;
        
        const fitScale = Math.min(scaleW, scaleH);
        setFrameScale(Math.max(0.2, Number(Math.min(0.85, fitScale).toFixed(2))));
      } else {
        setFrameScale(0.85);
      }
    };
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, [template]);

  // Listen to sidebar resizing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingSidebar) {
        const newWidth = Math.max(260, Math.min(500, e.clientX));
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizingSidebar(false);
    };

    if (isResizingSidebar) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizingSidebar]);

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (isResizingSidebar && e.touches.length === 1) {
        const newWidth = Math.max(260, Math.min(500, e.touches[0].clientX));
        setSidebarWidth(newWidth);
      }
    };

    const handleTouchEnd = () => {
      setIsResizingSidebar(false);
    };

    if (isResizingSidebar) {
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleTouchEnd);
    }
    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isResizingSidebar]);

  // Manage modal webcam lifecycle
  useEffect(() => {
    if (cameraModalIndex !== null) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 } })
        .then((stream) => {
          modalStreamRef.current = stream;
          if (modalVideoRef.current) {
            modalVideoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.error('Kamera gagal diakses:', err);
          alert('Gagal mengakses kamera. Pastikan izin kamera aktif!');
          setCameraModalIndex(null);
        });
    }
    return () => {
      if (modalStreamRef.current) {
        modalStreamRef.current.getTracks().forEach((track) => track.stop());
        modalStreamRef.current = null;
      }
    };
  }, [cameraModalIndex]);

  // Manage sticker webcam lifecycle
  useEffect(() => {
    if (isStickerCameraActive) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 } })
        .then((stream) => {
          stickerStreamRef.current = stream;
          if (stickerVideoRef.current) {
            stickerVideoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.error('Kamera stiker gagal diakses:', err);
          alert('Gagal mengakses kamera. Pastikan izin kamera aktif!');
          setIsStickerCameraActive(false);
        });
    }
    return () => {
      if (stickerStreamRef.current) {
        stickerStreamRef.current.getTracks().forEach((track) => track.stop());
        stickerStreamRef.current = null;
      }
    };
  }, [isStickerCameraActive]);

  // Real-time background removal threshold adjustment helper
  const removeBackground = (imgSrc: string, threshold: number, keyColor: [number, number, number] | null) => {
    return new Promise<string>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(imgSrc);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Determine background color: top-left corner pixel or user selected key color
        const bgR = keyColor ? keyColor[0] : data[0];
        const bgG = keyColor ? keyColor[1] : data[1];
        const bgB = keyColor ? keyColor[2] : data[2];

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const dist = Math.sqrt(
            (r - bgR) * (r - bgR) +
            (g - bgG) * (g - bgG) +
            (b - bgB) * (b - bgB)
          );

          if (dist < threshold) {
            data[i + 3] = 0; // Make transparent
          }
        }
        ctx.putImageData(imgData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = imgSrc;
    });
  };

  // Real-time threshold adjustment reaction
  useEffect(() => {
    if (rawStickerSrc) {
      removeBackground(rawStickerSrc, bgThreshold, bgKeyColor).then((processed) => {
        setProcessedStickerSrc(processed);
      });
    }
  }, [bgThreshold, rawStickerSrc, bgKeyColor]);

  // Click on preview image to pick key color from raw image dimensions
  const handleStickerPreviewClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!rawStickerSrc) return;
    const imgElement = e.currentTarget;
    const rect = imgElement.getBoundingClientRect();
    
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    const rawImg = new Image();
    rawImg.crossOrigin = 'anonymous';
    rawImg.onload = () => {
      const scaleX = rawImg.width / rect.width;
      const scaleY = rawImg.height / rect.height;
      
      const x = Math.floor(clickX * scaleX);
      const y = Math.floor(clickY * scaleY);

      const canvas = document.createElement('canvas');
      canvas.width = rawImg.width;
      canvas.height = rawImg.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(rawImg, 0, 0);
        try {
          const pixel = ctx.getImageData(x, y, 1, 1).data;
          setBgKeyColor([pixel[0], pixel[1], pixel[2]]);
        } catch (err) {
          console.error('Gagal mengambil piksel warna:', err);
        }
      }
    };
    rawImg.src = rawStickerSrc;
  };

  // Initialize offset array based on slots
  useEffect(() => {
    if (template) {
      setPhotosOffset(template.slots.map(() => ({ x: 0, y: 0, scale: 1 })));
      setFrameColor('rgb(255, 255, 255)');

      // Map template default emojis to editable stickers
      const [viewBoxW] = template.viewBox.split(' ').slice(2).map((v) => parseFloat(v));
      const scale = 420 / viewBoxW; // 420px is the editing preview frame width

      const initialEmojis = template.emojis.map((emoji, index) => {
        // SVG text element is bottom-left anchored.
        // We translate the center coordinate to match the CSS absolute center rendering:
        // center_x = x + size/2
        // center_y = y - size/2
        const centerX = emoji.x + emoji.size / 2;
        const centerY = emoji.y - emoji.size / 2;
        return {
          id: `default-emoji-${index}`,
          emoji: emoji.text,
          x: centerX * scale,
          y: centerY * scale,
          size: emoji.size * scale,
          rotation: 0,
        };
      });
      setStickers(initialEmojis);
      setSelectedStickerId(null);
    }
  }, [template]);

  // Global mouse event listeners to handle smooth dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (draggingSlotIndex !== null) {
        const deltaX = e.clientX - dragStartRef.current.x;
        const deltaY = e.clientY - dragStartRef.current.y;
        dragStartRef.current = { x: e.clientX, y: e.clientY };

        setPhotosOffset((prev) => {
          const updated = [...prev];
          const current = updated[draggingSlotIndex] || { x: 0, y: 0, scale: 1 };
          updated[draggingSlotIndex] = {
            ...current,
            x: current.x + deltaX / frameScale,
            y: current.y + deltaY / frameScale,
          };
          return updated;
        });
      } else if (draggingStickerId !== null) {
        const deltaX = e.clientX - dragStartRef.current.x;
        const deltaY = e.clientY - dragStartRef.current.y;
        dragStartRef.current = { x: e.clientX, y: e.clientY };

        setStickers((prev) =>
          prev.map((s) =>
            s.id === draggingStickerId
              ? { ...s, x: s.x + deltaX / frameScale, y: s.y + deltaY / frameScale }
              : s
          )
        );
      }
    };

    const handleMouseUp = () => {
      setDraggingSlotIndex(null);
      setDraggingStickerId(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingSlotIndex, draggingStickerId, frameScale]);

  // Global touch event listeners for mobile dragging
  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const touch = e.touches[0];
        if (draggingSlotIndex !== null) {
          const deltaX = touch.clientX - dragStartRef.current.x;
          const deltaY = touch.clientY - dragStartRef.current.y;
          dragStartRef.current = { x: touch.clientX, y: touch.clientY };

          setPhotosOffset((prev) => {
            const updated = [...prev];
            const current = updated[draggingSlotIndex] || { x: 0, y: 0, scale: 1 };
            updated[draggingSlotIndex] = {
              ...current,
              x: current.x + deltaX / frameScale,
              y: current.y + deltaY / frameScale,
            };
            return updated;
          });
        } else if (draggingStickerId !== null) {
          const deltaX = touch.clientX - dragStartRef.current.x;
          const deltaY = touch.clientY - dragStartRef.current.y;
          dragStartRef.current = { x: touch.clientX, y: touch.clientY };

          setStickers((prev) =>
            prev.map((s) =>
              s.id === draggingStickerId
                ? { ...s, x: s.x + deltaX / frameScale, y: s.y + deltaY / frameScale }
                : s
            )
          );
        }
      }
    };

    const handleTouchEnd = () => {
      setDraggingSlotIndex(null);
      setDraggingStickerId(null);
    };

    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [draggingSlotIndex, draggingStickerId, frameScale]);

  // Slot zoom via mouse wheel
  const handleSlotWheel = (e: React.WheelEvent, index: number) => {
    const zoomIntensity = 0.1;
    const direction = e.deltaY < 0 ? 1 : -1;
    setPhotosOffset((prev) => {
      const updated = [...prev];
      const current = updated[index] || { x: 0, y: 0, scale: 1 };
      const newScale = Math.max(0.5, Math.min(5, current.scale + direction * zoomIntensity));
      updated[index] = { ...current, scale: newScale };
      return updated;
    });
  };

  const handleSlotMouseDown = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    setSelectedStickerId(null); // clear selection
    setActiveSlotIndex(index); // select slot
    setDraggingSlotIndex(index);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleSlotTouchStart = (e: React.TouchEvent, index: number) => {
    setSelectedStickerId(null); // clear selection
    setActiveSlotIndex(index); // select slot
    if (e.touches.length === 1) {
      setDraggingSlotIndex(index);
      dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  // Add Emojis Sticker
  const addSticker = (emoji: string) => {
    const newSticker: ActiveSticker = {
      id: 'sticker-' + Date.now(),
      emoji,
      x: 250, // default position relative to editing frame viewport width (500px)
      y: 400,
      size: 70,
      rotation: 0
    };
    setStickers((prev) => [...prev, newSticker]);
    setSelectedStickerId(newSticker.id);
  };

  // Upload Photo to slot directly
  const handleSlotClick = (index: number) => {
    setActiveUploadIndex(index);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && activeUploadIndex !== null) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setPhotos((prev) => {
            const updated = [...prev];
            updated[activeUploadIndex] = base64;
            return updated;
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload Custom AI Sticker Handlers
  const handleAIUploadClick = () => {
    if (aiInputRef.current) {
      aiInputRef.current.click();
    }
  };

  const handleAIFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setBgKeyColor(null); // Reset key color selection
          setRawStickerSrc(base64);
          setProcessedStickerSrc(base64);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAutoRemoveBg = () => {
    if (!rawStickerSrc) return;
    setIsProcessingSticker(true);
    setTimeout(() => {
      removeBackground(rawStickerSrc, bgThreshold, bgKeyColor).then((processed) => {
        setProcessedStickerSrc(processed);
        setIsProcessingSticker(false);
      });
    }, 1200);
  };

  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64 = event.target.result as string;
          setGalleryPhotos((prev) => [...prev, base64]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const captureModalPhoto = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const base64 = canvas.toDataURL('image/jpeg');
      setPhotos((prev) => {
        const updated = [...prev];
        if (cameraModalIndex !== null) {
          updated[cameraModalIndex] = base64;
        }
        return updated;
      });
      setGalleryPhotos((prev) => [...prev, base64]);
    }
    setCameraModalIndex(null);
  };

  const handleReset = () => {
    setFrameColor(template.bgColor);
    setPhotosOffset(template.slots.map(() => ({ x: 0, y: 0, scale: 1 })));
    
    // Reset stickers to default template emojis
    const [viewBoxW] = template.viewBox.split(' ').slice(2).map((v) => parseFloat(v));
    const scale = 420 / viewBoxW;

    const initialEmojis = template.emojis.map((emoji, index) => {
      // SVG text element is bottom-left anchored.
      // We translate the center coordinate to match the CSS absolute center rendering:
      // center_x = x + size/2
      // center_y = y - size/2
      const centerX = emoji.x + emoji.size / 2;
      const centerY = emoji.y - emoji.size / 2;
      return {
        id: `default-emoji-${index}`,
        emoji: emoji.text,
        x: centerX * scale,
        y: centerY * scale,
        size: emoji.size * scale,
        rotation: 0,
      };
    });
    setStickers(initialEmojis);
    setSelectedStickerId(null);
  };

  // Render & Export high-resolution image or PDF via 2D Canvas
  const handleExport = (format: 'png' | 'pdf') => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const exportWidth = 1200;
    const [ratioW, ratioH] = template.aspectRatio.split('/').map((v) => parseFloat(v));
    const exportHeight = (exportWidth * ratioH) / ratioW;

    canvas.width = exportWidth;
    canvas.height = exportHeight;

    // Draw background (solid color or linear-gradient)
    if (frameColor.startsWith('linear-gradient')) {
      const colors = frameColor.match(/(#[a-fA-F0-9]{3,8}|rgba?\([^)]+\))/g);
      const angleMatch = frameColor.match(/(-?\d+)deg/);
      const angle = angleMatch ? parseInt(angleMatch[1]) : 135;

      if (colors && colors.length >= 2) {
        const angleRad = ((angle - 90) * Math.PI) / 180;
        const r = Math.sqrt(exportWidth * exportWidth + exportHeight * exportHeight) / 2;
        const cx = exportWidth / 2;
        const cy = exportHeight / 2;
        const x0 = cx - r * Math.cos(angleRad);
        const y0 = cy - r * Math.sin(angleRad);
        const x1 = cx + r * Math.cos(angleRad);
        const y1 = cy + r * Math.sin(angleRad);

        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        colors.forEach((color, idx) => {
          grad.addColorStop(idx / (colors.length - 1), color);
        });
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = '#ffffff';
      }
    } else {
      ctx.fillStyle = frameColor;
    }
    ctx.fillRect(0, 0, exportWidth, exportHeight);

    const scaleFactor = exportWidth / 500; // Editing viewport is fixed at 500px width

    // Asynchronous image loading helper
    const loadImages = (srcs: string[]): Promise<HTMLImageElement[]> => {
      return Promise.all(
        srcs.map((src) => {
          return new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => reject();
            img.src = src;
          });
        })
      );
    };

    const photosToLoad = template.slots.map((_, i) => photos[i] || mockImages[i % mockImages.length]);
    const imageStickers = stickers.filter((s) => s.imageSrc);
    const imageStickerSrcs = imageStickers.map((s) => s.imageSrc as string);

    // Load photos
    loadImages(photosToLoad)
      .then((loadedPhotos) => {
        // Load stickers
        return loadImages(imageStickerSrcs).then((loadedStickerImgs) => {
          return { loadedPhotos, loadedStickerImgs };
        });
      })
      .then(({ loadedPhotos, loadedStickerImgs }) => {
        // Mapping of sticker base64 to image element
        const stickerImgMap = new Map<string, HTMLImageElement>();
        imageStickers.forEach((s, idx) => {
          stickerImgMap.set(s.imageSrc as string, loadedStickerImgs[idx]);
        });

        // 1. Draw each photo slot
        template.slots.forEach((slot, index) => {
          const img = loadedPhotos[index];
          const offset = photosOffset[index] || { x: 0, y: 0, scale: 1 };

          ctx.save();
          // Draw clipping path
          ctx.beginPath();
          if (slot.borderRadius) {
            // Draw rounded rect
            const rVal = parseFloat(slot.borderRadius);
            const rPx = rVal * scaleFactor;
            const x = parseFloat(slot.left) / 100 * exportWidth;
            const y = parseFloat(slot.top) / 100 * exportHeight;
            const w = parseFloat(slot.width) / 100 * exportWidth;
            const h = parseFloat(slot.height) / 100 * exportHeight;
            ctx.roundRect(x, y, w, h, rPx);
          } else {
            ctx.rect(
              parseFloat(slot.left) / 100 * exportWidth,
              parseFloat(slot.top) / 100 * exportHeight,
              parseFloat(slot.width) / 100 * exportWidth,
              parseFloat(slot.height) / 100 * exportHeight
            );
          }
          ctx.clip();

          // Calculate destination coordinates centering the photo
          const destW = parseFloat(slot.width) / 100 * exportWidth;
          const destH = parseFloat(slot.height) / 100 * exportHeight;
          const destX = parseFloat(slot.left) / 100 * exportWidth;
          const destY = parseFloat(slot.top) / 100 * exportHeight;

          const imgRatio = img.width / img.height;
          const destRatio = destW / destH;

          let renderW = destW;
          let renderH = destH;
          if (imgRatio > destRatio) {
            renderW = destH * imgRatio;
          } else {
            renderH = destW / imgRatio;
          }

          const centerX = destX + destW / 2;
          const centerY = destY + destH / 2;

          ctx.translate(centerX, centerY);
          ctx.translate(offset.x * scaleFactor, offset.y * scaleFactor);
          ctx.scale(offset.scale, offset.scale);

          ctx.drawImage(img, -renderW / 2, -renderH / 2, renderW, renderH);
          ctx.restore();
        });

        // 2. Draw black slot borders
        template.slots.forEach((slot) => {
          ctx.save();
          ctx.strokeStyle = '#111111';
          ctx.lineWidth = 3 * scaleFactor;
          if (slot.borderRadius) {
            const rVal = parseFloat(slot.borderRadius);
            const rPx = rVal * scaleFactor;
            const x = parseFloat(slot.left) / 100 * exportWidth;
            const y = parseFloat(slot.top) / 100 * exportHeight;
            const w = parseFloat(slot.width) / 100 * exportWidth;
            const h = parseFloat(slot.height) / 100 * exportHeight;
            ctx.beginPath();
            ctx.roundRect(x, y, w, h, rPx);
            ctx.stroke();
          } else {
            ctx.strokeRect(
              parseFloat(slot.left) / 100 * exportWidth,
              parseFloat(slot.top) / 100 * exportHeight,
              parseFloat(slot.width) / 100 * exportWidth,
              parseFloat(slot.height) / 100 * exportHeight
            );
          }
          ctx.restore();
        });

        // 3. Draw Branding Banner text
        ctx.save();
        ctx.fillStyle = template.textColor === 'text-white' ? '#ffffff' : '#111111';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const fontSize1 = 18 * scaleFactor;
        ctx.font = `900 ${fontSize1}px sans-serif`;
        ctx.fillText('BOOTHIHT', exportWidth / 2, exportHeight - 35 * scaleFactor);

        const fontSize2 = 12 * scaleFactor;
        ctx.font = `bold ${fontSize2}px sans-serif`;
        ctx.fillText('booth.ktik.me', exportWidth / 2, exportHeight - 15 * scaleFactor);
        ctx.restore();

        // 3.5. Draw watermark capsule
        ctx.save();
        const wmText = '📸 BOOTHIHT • booth.ktik.me';
        ctx.font = `bold ${13 * scaleFactor}px sans-serif`;
        const wmWidth = ctx.measureText(wmText).width;
        
        const pX = 14 * scaleFactor;
        const pY = 8 * scaleFactor;
        const wH = 26 * scaleFactor;
        const wW = wmWidth + pX * 2;
        const wX = exportWidth - wW - 25 * scaleFactor;
        const wY = exportHeight - wH - 25 * scaleFactor;

        ctx.fillStyle = '#111111';
        ctx.fillRect(wX + 3.5 * scaleFactor, wY + 3.5 * scaleFactor, wW, wH);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(wX, wY, wW, wH);
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 2.5 * scaleFactor;
        ctx.strokeRect(wX, wY, wW, wH);

        ctx.fillStyle = '#111111';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${12 * scaleFactor}px sans-serif`;
        ctx.fillText(wmText, wX + wW / 2, wY + wH / 2 + 1 * scaleFactor);
        ctx.restore();

        // 4. Draw user stickers
        stickers.forEach((sticker) => {
          ctx.save();
          const stickerX = sticker.x * scaleFactor;
          const stickerY = sticker.y * scaleFactor;
          const stickerSize = sticker.size * scaleFactor;

          ctx.translate(stickerX, stickerY);
          ctx.rotate(((sticker.rotation || 0) * Math.PI) / 180);

          if (sticker.flip) {
            ctx.scale(-1, 1);
          }

          if (sticker.imageSrc) {
            const img = stickerImgMap.get(sticker.imageSrc);
            if (img) {
              const imgRatio = img.width / img.height;
              const drawW = stickerSize;
              const drawH = stickerSize / imgRatio;

              // Draw high-res outline silhouette if active
              if (sticker.hasOutline && sticker.outlineSize && sticker.outlineColor) {
                const outlinePx = sticker.outlineSize * scaleFactor;
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = drawW + outlinePx * 2;
                tempCanvas.height = drawH + outlinePx * 2;
                const tempCtx = tempCanvas.getContext('2d');
                if (tempCtx) {
                  // Center image inside temp canvas
                  tempCtx.drawImage(img, outlinePx, outlinePx, drawW, drawH);
                  
                  // Fill silhouette solid color
                  tempCtx.globalCompositeOperation = 'source-in';
                  tempCtx.fillStyle = sticker.outlineColor;
                  tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
                  
                  // Stamp in a circle to offset outline
                  ctx.save();
                  for (let angle = 0; angle < 360; angle += 15) {
                    const rad = (angle * Math.PI) / 180;
                    const ox = Math.cos(rad) * outlinePx;
                    const oy = Math.sin(rad) * outlinePx;
                    ctx.drawImage(tempCanvas, -tempCanvas.width / 2 + ox, -tempCanvas.height / 2 + oy);
                  }
                  ctx.restore();
                }
              }

              // Draw original image on top
              ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
            }
          } else {
            ctx.font = `${stickerSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sticker.emoji, 0, 0);
          }

          ctx.restore();
        });

        // Save the output to personal local storage gallery (booth-by-awgxidn-gallery-exports)
        try {
          const finalBase64 = canvas.toDataURL('image/png');
          const savedExports = localStorage.getItem('booth-by-awgxidn-gallery-exports') || localStorage.getItem('boothlev-gallery-exports');
          const exportsArray = savedExports ? JSON.parse(savedExports) : [];
          exportsArray.push(finalBase64);
          if (exportsArray.length > 20) {
            exportsArray.shift();
          }
          localStorage.setItem('booth-by-awgxidn-gallery-exports', JSON.stringify(exportsArray));
          // Remove old legacy key once migrated
          localStorage.removeItem('boothlev-gallery-exports');
        } catch (e) {
          console.error('Gagal menyimpan hasil ekspor ke galeri lokal:', e);
        }

        // 5. Trigger download based on format
        if (format === 'png') {
          const dataUrl = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.download = `boothiht-${template.id}-${Date.now()}.png`;
          link.href = dataUrl;
          link.click();
        } else if (format === 'pdf') {
          import('jspdf').then(({ jsPDF }) => {
            const doc = new jsPDF({
              orientation: exportWidth > exportHeight ? 'landscape' : 'portrait',
              unit: 'px',
              format: [exportWidth, exportHeight]
            });
            const imgData = canvas.toDataURL('image/png');
            doc.addImage(imgData, 'PNG', 0, 0, exportWidth, exportHeight);
            doc.save(`boothiht-${template.id}-${Date.now()}.pdf`);
          }).catch((err) => {
            console.error('Gagal memuat jspdf:', err);
            alert('Gagal memuat modul PDF. Silakan gunakan format PNG.');
          });
        }
      })
      .catch((err) => {
        console.error('Gagal mengekspor:', err);
        alert('Gagal mengekspor gambar. Coba silakan jepret ulang.');
      });
  };

  return (
    <div className="h-[100dvh] w-screen flex flex-col md:flex-row relative font-sans bg-[#fafafa] text-[#111111] overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        /* Custom Neo-Brutalist Scrollbar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #ffffff;
          border-left: 3px solid #111111;
          border-top: 3px solid #111111;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #111111;
          border: 2.5px solid #ffffff;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #fde047; /* Yellow hover */
        }
      `}} />
      
      {/* Mobile Warning Banner — only visible on small screens */}
      {showMobileWarning && (
        <div className="md:hidden fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white border-[3px] border-[#111111] shadow-[6px_6px_0px_0px_#111111]">
            {/* Header */}
            <div className="bg-[#fde047] border-b-[3px] border-[#111111] px-4 py-3 flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <span className="font-black text-sm uppercase tracking-widest text-[#111111]">Layar Terlalu Kecil</span>
            </div>
            {/* Body */}
            <div className="p-5">
              <p className="font-bold text-sm text-[#111111] leading-relaxed mb-1">
                Editor dirancang untuk <strong>tablet atau desktop</strong>.
              </p>
              <p className="text-xs text-gray-600 font-bold uppercase tracking-wide leading-relaxed mb-5">
                Di layar HP, beberapa fitur seperti drag stiker, sidebar setelan, dan zoom canvas mungkin kurang nyaman digunakan. Untuk pengalaman terbaik, buka di tablet atau komputer.
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="/templates"
                  className="flex items-center justify-center w-full h-11 bg-[#111111] text-white border-[3px] border-[#111111] font-black uppercase text-xs tracking-widest shadow-[3px_3px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  ← Kembali ke Template
                </a>
                <button
                  type="button"
                  onClick={() => setShowMobileWarning(false)}
                  className="flex items-center justify-center w-full h-11 bg-white text-[#111111] border-[3px] border-[#111111] font-black uppercase text-xs tracking-widest shadow-[3px_3px_0px_0px_#111111] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
                >
                  Tetap Lanjutkan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div
        className="order-2 md:order-1 w-full md:w-auto flex-1 md:flex-none relative bg-white border-t-[3px] md:border-t-0 md:border-r-[3px] border-[#111111] p-6 flex flex-col z-20 shadow-[0_-4px_6px_rgba(0,0,0,0.05)] md:shadow-[6px_6px_0px_0px_#111111] overflow-y-auto custom-scrollbar"
        style={{
          width: isDesktop ? `${sidebarWidth}px` : '100%',
        }}
      >
        {/* Resizer Handle */}
        {isDesktop && (
          <div
            onMouseDown={(e) => {
              e.preventDefault();
              setIsResizingSidebar(true);
            }}
            onTouchStart={(e) => {
              setIsResizingSidebar(true);
            }}
            className={`w-[12px] hover:w-[16px] transition-all duration-150 absolute top-0 bottom-0 right-0 translate-x-[6px] z-50 cursor-ew-resize flex items-center justify-center ${
              isResizingSidebar ? 'bg-[#fde047]' : 'bg-transparent'
            }`}
            title="Seret untuk mengubah lebar sidebar"
          >
            <div className="w-[3px] h-full bg-[#111111]"></div>
            <div className="absolute w-[8px] h-[30px] border-[2px] border-[#111111] bg-white rounded-full flex flex-col justify-around py-1 shadow-[1.5px_1.5px_0_#111111]">
              <div className="w-full h-[2px] bg-[#111111]"></div>
              <div className="w-full h-[2px] bg-[#111111]"></div>
            </div>
          </div>
        )}
        {/* Navigation */}
        <nav className="mb-8">
          <Link
            className="inline-flex items-center font-black text-xl hover:underline decoration-[3px] underline-offset-4 text-[#111111] uppercase tracking-tighter"
            href="/templates"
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
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            KEMBALI
          </Link>
        </nav>

        <h1 className="font-black text-3xl uppercase tracking-tighter mb-2 text-[#111111]">
          Editor
        </h1>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-8">
          {template.name}
        </p>

        {/* 1. Frame Color Selector (Solid & Gradient) */}
        <div className="mb-8">
          <label className="flex items-center font-black uppercase text-sm mb-3">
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
              className="w-4 h-4 mr-2"
            >
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
              <path d="M12 8A2 2 0 1 1 12 4A2 2 0 0 1 12 8Z" />
              <path d="M6 12A2 2 0 1 1 6 8A2 2 0 0 1 6 12Z" />
              <path d="M18 12A2 2 0 1 1 18 8A2 2 0 0 1 18 12Z" />
              <path d="M12 16A2 2 0 1 1 12 12A2 2 0 0 1 12 16Z" />
            </svg>
            Warna Frame
          </label>

          {/* Mode Selector Tabs */}
          <div className="flex border-[3px] border-[#111111] mb-4 bg-[#111111] gap-[3px] text-[10px] font-black select-none">
            {(['solid', 'preset', 'custom'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setBgMode(mode);
                  if (mode === 'solid') {
                    setFrameColor('rgb(255, 255, 255)');
                  } else if (mode === 'preset') {
                    setFrameColor('linear-gradient(135deg, #f97316, #fde047)');
                  } else if (mode === 'custom') {
                    setFrameColor(`linear-gradient(${gradAngle}deg, ${gradStart}, ${gradEnd})`);
                  }
                }}
                className={`flex-1 py-1.5 text-center uppercase cursor-pointer transition-colors ${
                  bgMode === mode
                    ? 'bg-[#fde047] text-[#111111]'
                    : 'bg-white text-[#111111] hover:bg-gray-100'
                }`}
              >
                {mode === 'preset' ? 'gradient' : mode}
              </button>
            ))}
          </div>

          {/* Submenus */}
          {bgMode === 'solid' && (
            <div className="flex flex-wrap gap-2">
              {[
                'rgb(255, 255, 255)', // Putih
                'rgb(17, 17, 17)',    // Hitam
                '#fde047',            // Kuning
                '#f9a8d4',            // Pink
                '#4f46e5',            // Ungu
                '#22c55e',            // Hijau Neon
                '#f97316',            // Orange
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => setFrameColor(color)}
                  className={`w-10 h-10 rounded-full border-[3px] border-[#111111] transition-transform active:scale-90 cursor-pointer ${
                    frameColor === color ? 'ring-4 ring-black ring-offset-2 scale-110' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                ></button>
              ))}
              <input
                className="w-10 h-10 rounded-full cursor-pointer opacity-0 absolute pointer-events-none"
                id="colorPicker"
                type="color"
                value={frameColor.startsWith('linear-gradient') || frameColor.startsWith('rgb(') ? '#FFFFFF' : frameColor}
                onChange={(e) => setFrameColor(e.target.value)}
              />
              <label
                htmlFor="colorPicker"
                className="w-10 h-10 rounded-full border-[3px] border-[#111111] bg-[conic-gradient(red,yellow,green,blue,magenta,red)] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-[1.5px_1.5px_0px_0px_#111111]"
                title="Warna Kustom"
              ></label>
            </div>
          )}

          {bgMode === 'preset' && (
            <div className="flex flex-wrap gap-2">
              {[
                { name: 'Sunset', css: 'linear-gradient(135deg, #f97316, #fde047)' },
                { name: 'Cotton Candy', css: 'linear-gradient(135deg, #f9a8d4, #a78bfa)' },
                { name: 'Cyberpunk', css: 'linear-gradient(135deg, #3b82f6, #ec4899)' },
                { name: 'Forest Mist', css: 'linear-gradient(135deg, #34d399, #059669)' },
                { name: 'Neo Purple', css: 'linear-gradient(135deg, #6366f1, #a855f7)' },
                { name: 'Warm Flame', css: 'linear-gradient(135deg, #ff7e5f, #feb47b)' },
                { name: 'Royal Night', css: 'linear-gradient(135deg, #243b55, #141e30)' },
              ].map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setFrameColor(preset.css)}
                  className={`w-10 h-10 rounded-full border-[3px] border-[#111111] transition-transform active:scale-90 cursor-pointer ${
                    frameColor === preset.css ? 'ring-4 ring-black ring-offset-2 scale-110' : ''
                  }`}
                  style={{ background: preset.css }}
                  title={preset.name}
                ></button>
              ))}
            </div>
          )}

          {bgMode === 'custom' && (
            <div className="p-3 bg-gray-50 border-[3px] border-[#111111] shadow-[3.5px_3.5px_0_0_#111111] flex flex-col gap-3 font-mono text-xs select-none">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-black uppercase text-[10px]">Mulai:</span>
                  <input
                    type="color"
                    value={gradStart}
                    onChange={(e) => {
                      const val = e.target.value;
                      setGradStart(val);
                      setFrameColor(`linear-gradient(${gradAngle}deg, ${val}, ${gradEnd})`);
                    }}
                    className="w-8 h-8 rounded border-[2.5px] border-[#111111] cursor-pointer"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black uppercase text-[10px]">Selesai:</span>
                  <input
                    type="color"
                    value={gradEnd}
                    onChange={(e) => {
                      const val = e.target.value;
                      setGradEnd(val);
                      setFrameColor(`linear-gradient(${gradAngle}deg, ${gradStart}, ${val})`);
                    }}
                    className="w-8 h-8 rounded border-[2.5px] border-[#111111] cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-black mb-1 uppercase">
                  <span>Sudut</span>
                  <span>{gradAngle}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={gradAngle}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setGradAngle(val);
                    setFrameColor(`linear-gradient(${val}deg, ${gradStart}, ${gradEnd})`);
                  }}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* 1.5. Galeri Foto Section */}
        <div className="mb-8 border-b-[3px] border-dashed border-[#111111] pb-8">
          <label className="flex items-center font-black uppercase text-sm mb-3">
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
              className="w-4 h-4 mr-2"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            Galeri Foto
          </label>

          {/* Upload Button */}
          <input
            type="file"
            ref={galleryInputRef}
            onChange={handleGalleryUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => galleryInputRef.current?.click()}
            className="w-full bg-[#86efac] text-[#111111] border-[3px] border-[#111111] font-black py-2 px-3 shadow-[2.5px_2.5px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1.5px_1.5px_0_#111111] active:translate-x-[2.5px] active:translate-y-[2.5px] active:shadow-none transition-all cursor-pointer text-xs uppercase flex items-center justify-center gap-2 mb-4"
          >
            ➕ UPLOAD FOTO BARU
          </button>

          {/* Grid of gallery thumbnails */}
          <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
            {galleryPhotos.length === 0 ? (
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center py-4">
                Galeri kosong. Silakan upload!
              </p>
            ) : (
              galleryPhotos.map((photoSrc, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2 bg-gray-50 border-[2.5px] border-[#111111] shadow-[2px_2px_0_#111111]"
                >
                  {/* Thumbnail */}
                  <div className="w-12 h-12 border-[2px] border-[#111111] overflow-hidden shrink-0 bg-gray-200">
                    <img src={photoSrc} alt="Gallery item" className="w-full h-full object-cover" />
                  </div>

                  {/* Slot assignment buttons */}
                  <div className="flex-1 flex flex-col gap-1">
                    <span className="text-[9px] font-black uppercase text-gray-500">Pasang ke slot:</span>
                    <div className="flex flex-wrap gap-1">
                      {template.slots.map((_, slotIdx) => (
                        <button
                          key={slotIdx}
                          onClick={() => {
                            setPhotos((prev) => {
                              const updated = [...prev];
                              updated[slotIdx] = photoSrc;
                              return updated;
                            });
                          }}
                          className="bg-white hover:bg-gray-100 text-[#111111] border-[1.5px] border-[#111111] px-1.5 py-0.5 text-[9px] font-black uppercase active:translate-y-[0.5px] cursor-pointer"
                        >
                          Slot {slotIdx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 1.6. Atur Foto Slot Section */}
        <div className="mb-8 border-b-[3px] border-dashed border-[#111111] pb-8">
          <label className="flex items-center font-black uppercase text-sm mb-3">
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
              className="w-4 h-4 mr-2"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
            Atur Foto Slot
          </label>

          {/* Hidden Slot Replace File Input */}
          <input
            type="file"
            ref={slotReplaceInputRef}
            onChange={(e) => {
              if (e.target.files && e.target.files[0] && replaceSlotIndex !== null) {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (event) => {
                  if (event.target?.result) {
                    const base64 = event.target.result as string;
                    setPhotos((prev) => {
                      const updated = [...prev];
                      if (replaceSlotIndex !== null) {
                        updated[replaceSlotIndex] = base64;
                      }
                      return updated;
                    });
                    setGalleryPhotos((prev) => [...prev, base64]);
                    setReplaceSlotIndex(null);
                  }
                };
                reader.readAsDataURL(file);
              }
            }}
            accept="image/*"
            className="hidden"
          />

          <div className="flex flex-col gap-3">
            {template.slots.map((_, idx) => {
              const photo = photos[idx] || mockImages[idx % mockImages.length];
              return (
                <div
                  key={idx}
                  className="p-3 bg-gray-50 border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0_#111111] flex gap-3 font-mono text-xs select-none items-center"
                >
                  {/* Slot Preview Thumbnail */}
                  <div className="w-12 h-12 border-[2px] border-[#111111] overflow-hidden shrink-0 bg-gray-200">
                    <img src={photo} alt={`Slot ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 flex flex-col gap-1.5">
                    <div className="font-black uppercase text-[10px] text-gray-500">
                      Slot {idx + 1}
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => {
                          setReplaceSlotIndex(idx);
                          slotReplaceInputRef.current?.click();
                        }}
                        className="flex-1 bg-white hover:bg-gray-100 text-[#111111] border-[2px] border-[#111111] py-1 text-[9px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer"
                      >
                        Ganti File
                      </button>
                      <button
                        onClick={() => setCameraModalIndex(idx)}
                        className="flex-1 bg-[#f9a8d4] hover:bg-pink-300 text-[#111111] border-[2px] border-[#111111] py-1 text-[9px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer"
                      >
                        Kamera
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Upload Custom AI Sticker (Real-time Background Remover) */}
        <div className="mb-8 border-b-[3px] border-dashed border-[#111111] pb-8">
          <label className="flex items-center font-black uppercase text-sm mb-1">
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
              className="w-4 h-4 mr-2"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              <line x1="16" y1="5" x2="22" y2="5" />
              <line x1="19" y1="2" x2="19" y2="8" />
            </svg>
            Upload Stiker AI
          </label>
          <p className="text-[10px] text-gray-500 mb-3 font-bold uppercase tracking-wider">
            Unggah dari galeri atau potret kamera, lalu AI otomatis memotong background stiker!
          </p>

          <input
            ref={aiInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAIFileChange}
          />

          {!rawStickerSrc ? (
            <div className="flex gap-2">
              <button
                onClick={handleAIUploadClick}
                className="flex-1 bg-white hover:bg-gray-100 text-[#111111] border-[2px] border-[#111111] py-2 text-[10px] font-black uppercase shadow-[2px_2px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
              >
                📁 Galeri
              </button>
              <button
                onClick={() => setIsStickerCameraActive(true)}
                className="flex-1 bg-[#86efac] hover:bg-green-300 text-[#111111] border-[2px] border-[#111111] py-2 text-[10px] font-black uppercase shadow-[2px_2px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
              >
                📷 Kamera
              </button>
            </div>
          ) : (
            <div className="bg-gray-50 border-[2.5px] border-[#111111] p-3 shadow-[3px_3px_0_#111111] flex flex-col gap-3">
              {/* Preview Container with grid checkerboard background */}
              <div
                className="aspect-square w-full border-[2px] border-[#111111] overflow-hidden flex items-center justify-center relative bg-gray-100"
                style={{
                  backgroundImage: 'radial-gradient(#d1d5db 1px, transparent 1px), radial-gradient(#d1d5db 1px, #ffffff 1px)',
                  backgroundSize: '10px 10px',
                  backgroundPosition: '0 0, 5px 5px'
                }}
              >
                <img
                  src={processedStickerSrc || rawStickerSrc}
                  alt="Stiker preview"
                  className="max-w-full max-h-full object-contain cursor-crosshair"
                  onClick={handleStickerPreviewClick}
                  title="Klik warna pada gambar untuk menghapusnya"
                />
                
                {isProcessingSticker && (
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center select-none">
                    <div className="w-8 h-8 border-[3px] border-[#fde047] border-t-transparent animate-spin mb-1"></div>
                    <span className="text-[9px] font-black text-[#fde047] uppercase tracking-widest animate-pulse">
                      Processing AI...
                    </span>
                  </div>
                )}
              </div>

              {/* Click to Select Key Color Info */}
              <div className="flex items-center justify-between text-[9.5px] font-black uppercase text-gray-500 border-b border-dashed border-gray-300 pb-1.5">
                <span>Warna Dihapus:</span>
                {bgKeyColor ? (
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-3.5 h-3.5 border-[1.5px] border-[#111111] shadow-[1px_1px_0_#111111]"
                      style={{ backgroundColor: `rgb(${bgKeyColor[0]}, ${bgKeyColor[1]}, ${bgKeyColor[2]})` }}
                    ></div>
                    <button
                      onClick={() => setBgKeyColor(null)}
                      className="text-red-500 hover:underline cursor-pointer lowercase text-[8px]"
                    >
                      (reset)
                    </button>
                  </div>
                ) : (
                  <span className="text-[8px] text-gray-400 font-bold">Pojok Kiri-Atas (Auto)</span>
                )}
              </div>

              {/* Sensitivity Control */}
              <div>
                <div className="flex justify-between text-[9px] font-black mb-1 uppercase text-gray-500">
                  <span>Toleransi Background</span>
                  <span>{bgThreshold}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="200"
                  value={bgThreshold}
                  onChange={(e) => setBgThreshold(parseInt(e.target.value))}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </div>

              {/* Remove Background and Action Buttons */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleAutoRemoveBg}
                  disabled={isProcessingSticker}
                  className="w-full bg-[#fde047] text-[#111111] border-[2px] border-[#111111] py-1.5 text-[9px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
                >
                  ✨ Auto Hapus Background
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const newSticker: ActiveSticker = {
                        id: 'sticker-' + Date.now(),
                        emoji: '🖼️',
                        imageSrc: processedStickerSrc || rawStickerSrc,
                        x: 250,
                        y: 400,
                        size: 110,
                        rotation: 0
                      };
                      setStickers((prev) => [...prev, newSticker]);
                      setSelectedStickerId(newSticker.id);
                      setRawStickerSrc(null);
                      setProcessedStickerSrc(null);
                    }}
                    className="flex-1 bg-[#86efac] text-[#111111] border-[2px] border-[#111111] py-1.5 text-[9px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
                  >
                    ➕ Pasang
                  </button>
                  <button
                    onClick={() => {
                      setRawStickerSrc(null);
                      setProcessedStickerSrc(null);
                    }}
                    className="flex-1 bg-white hover:bg-gray-100 text-red-500 border-[2px] border-[#111111] py-1.5 text-[9px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3. Selected Sticker Adjustments Panel */}
        {selectedStickerId && (
          <div className="mb-8 p-4 bg-gray-50 border-[3px] border-[#111111] shadow-[4px_4px_0px_0px_#111111]">
            <div className="flex items-center justify-between mb-3 border-b-2 border-dashed border-[#111111] pb-2">
              <label className="font-black uppercase text-xs text-[#111111]">
                Atur Stiker Aktif
              </label>
              <button
                onClick={() => {
                  setStickers((prev) => prev.filter((s) => s.id !== selectedStickerId));
                  setSelectedStickerId(null);
                }}
                className="text-xs font-bold text-red-500 hover:underline uppercase"
              >
                Hapus
              </button>
            </div>
            
            {/* Size Slider */}
            <div className="mb-4">
              <div className="flex justify-between text-xs font-bold uppercase mb-1">
                <span>Ukuran</span>
                <span>{stickers.find((s) => s.id === selectedStickerId)?.size}px</span>
              </div>
              <input
                type="range"
                min="30"
                max="250"
                value={stickers.find((s) => s.id === selectedStickerId)?.size || 80}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setStickers((prev) =>
                    prev.map((s) => (s.id === selectedStickerId ? { ...s, size: val } : s))
                  );
                }}
                className="w-full accent-[#111111] cursor-pointer"
              />
            </div>

            {/* Rotation Slider */}
            <div className="mb-4">
              <div className="flex justify-between text-xs font-bold uppercase mb-1">
                <span>Rotasi</span>
                <span>{stickers.find((s) => s.id === selectedStickerId)?.rotation || 0}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={stickers.find((s) => s.id === selectedStickerId)?.rotation || 0}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setStickers((prev) =>
                    prev.map((s) => (s.id === selectedStickerId ? { ...s, rotation: val } : s))
                  );
                }}
                className="w-full accent-[#111111] cursor-pointer"
              />
            </div>

            {/* Flip Horizontal Action Button */}
            <div className="mb-4">
              <button
                onClick={() => {
                  setStickers((prev) =>
                    prev.map((s) =>
                      s.id === selectedStickerId ? { ...s, flip: !s.flip } : s
                    )
                  );
                }}
                className="w-full bg-[#fde047] text-[#111111] border-[3px] border-[#111111] font-black py-2 px-3 shadow-[2.5px_2.5px_0_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1.5px_1.5px_0_#111111] active:translate-x-[2.5px] active:translate-y-[2.5px] active:shadow-none transition-all cursor-pointer text-xs uppercase flex items-center justify-center gap-2"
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
                  className="w-4 h-4 shrink-0"
                >
                  <path d="M16 3h5v5" />
                  <path d="M8 3H3v5" />
                  <path d="M21 16v5h-5" />
                  <path d="M3 16v5h5" />
                  <path d="m4 12 16 0" />
                </svg>
                Flip Horizontal
              </button>
            </div>

            {/* Outline Controls (Only for custom image stickers) */}
            {stickers.find((s) => s.id === selectedStickerId)?.imageSrc && (
              <div className="border-t-2 border-dashed border-[#111111] pt-4 select-none">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black uppercase text-[#111111]">Outline Stiker</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={stickers.find((s) => s.id === selectedStickerId)?.hasOutline || false}
                      onChange={(e) => {
                        const val = e.target.checked;
                        setStickers((prev) =>
                          prev.map((s) =>
                            s.id === selectedStickerId
                              ? {
                                  ...s,
                                  hasOutline: val,
                                  outlineColor: s.outlineColor || '#ffffff',
                                  outlineSize: s.outlineSize || 6
                                }
                              : s
                          )
                        );
                      }}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#86efac] border-[2px] border-[#111111]"></div>
                  </label>
                </div>

                {stickers.find((s) => s.id === selectedStickerId)?.hasOutline && (
                  <div className="flex flex-col gap-3 animate-in fade-in duration-200">
                    {/* Outline Size */}
                    <div>
                      <div className="flex justify-between text-[10px] font-black mb-1 uppercase text-gray-500">
                        <span>Tebal Outline</span>
                        <span>{stickers.find((s) => s.id === selectedStickerId)?.outlineSize || 6}px</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="20"
                        value={stickers.find((s) => s.id === selectedStickerId)?.outlineSize || 6}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setStickers((prev) =>
                            prev.map((s) =>
                              s.id === selectedStickerId ? { ...s, outlineSize: val } : s
                            )
                          );
                        }}
                        className="w-full accent-[#111111] cursor-pointer"
                      />
                    </div>

                    {/* Outline Color */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-gray-500">Warna Outline</span>
                      <input
                        type="color"
                        value={stickers.find((s) => s.id === selectedStickerId)?.outlineColor || '#ffffff'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setStickers((prev) =>
                            prev.map((s) =>
                              s.id === selectedStickerId ? { ...s, outlineColor: val } : s
                            )
                          );
                        }}
                        className="w-8 h-8 rounded border-[2px] border-[#111111] cursor-pointer"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* 4. Stickers Library Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <label className="font-black uppercase text-sm">✨ Tambahkan Stiker</label>
            <button
              onClick={handleReset}
              className="text-xs font-bold text-red-500 hover:underline uppercase"
            >
              Reset
            </button>
          </div>
          <div className="grid grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1 border-[3px] border-[#111111] bg-gray-50 shadow-[3px_3px_0_#111111] custom-scrollbar">
            {stickerEmojis.map((emoji, idx) => (
              <button
                key={idx}
                onClick={() => addSticker(emoji)}
                className="aspect-square rounded border-[2px] border-[#111111] bg-white flex items-center justify-center text-2xl hover:bg-yellow-200 transition-colors active:scale-90 cursor-pointer shadow-[1px_1px_0_#111111] hover:shadow-none hover:translate-x-[0.5px] hover:translate-y-[0.5px]"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* 5. User Tips */}
        <div className="mb-auto">
          <p className="text-xs font-black text-[#111111] mb-2 uppercase tracking-wide">TIPS:</p>
          <ul className="text-[11px] font-bold list-disc pl-4 space-y-1.5 opacity-80 uppercase tracking-wide">
            <li>Klik foto untuk unggah/ganti gambar manual.</li>
            <li>Geser (drag) foto di slot untuk ubah posisi.</li>
            <li>Scroll mouse di atas foto untuk perbesar (zoom).</li>
            <li>Geser stiker di frame untuk atur stempel dekorasi.</li>
          </ul>
        </div>

        {/* Hidden inputs for slot uploads */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Editor Frame Preview Workspace */}
      <div
        className="order-1 md:order-2 w-full md:flex-1 h-[45dvh] md:h-full relative bg-repeat overflow-hidden flex items-center justify-center p-4 border-b-[3px] md:border-b-0 md:border-l-[3px] border-[#111111] bg-gray-100 select-none shrink-0"
        style={{
          backgroundImage: 'radial-gradient(#d1d5db 1.5px, transparent 1.5px)',
          backgroundSize: '15px 15px',
        }}
        onClick={() => {
          setSelectedStickerId(null);
          setActiveSlotIndex(null);
        }}
      >
        {/* Floating Zoom Controls */}
        <div className="absolute top-6 right-6 z-40 flex items-center gap-1.5 bg-white border-[3px] border-[#111111] p-1.5 shadow-[4px_4px_0_0_#111111] font-mono select-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setFrameScale((s) => Math.max(0.3, parseFloat((s - 0.1).toFixed(2))));
            }}
            className="w-8 h-8 flex items-center justify-center border-[2.5px] border-[#111111] bg-white hover:bg-gray-100 active:translate-y-[1px] active:shadow-none font-bold text-lg cursor-pointer"
          >
            -
          </button>
          <span className="text-xs font-black px-1 uppercase">{Math.round(frameScale * 100)}%</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setFrameScale((s) => Math.min(2.0, parseFloat((s + 0.1).toFixed(2))));
            }}
            className="w-8 h-8 flex items-center justify-center border-[2.5px] border-[#111111] bg-white hover:bg-gray-100 active:translate-y-[1px] active:shadow-none font-bold text-lg cursor-pointer"
          >
            +
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setFrameScale(0.85);
            }}
            className="text-[10px] font-black uppercase border-[2.5px] border-[#111111] px-2 py-1.5 bg-white hover:bg-gray-100 active:translate-y-[1px] active:shadow-none cursor-pointer"
          >
            Reset
          </button>
        </div>

        {/* Floating Export Menu at the bottom right */}
        <div className="absolute bottom-6 right-6 z-40 flex flex-col items-end">
          {isExportMenuOpen && (
            <div className="mb-2 bg-white border-[3px] border-[#111111] p-1.5 shadow-[4px_4px_0_0_#111111] flex flex-col gap-1.5 font-mono select-none w-40 animate-in slide-in-from-bottom-2 duration-150">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExportMenuOpen(false);
                  handleExport('png');
                }}
                className="w-full text-left px-2 py-1.5 border-[2px] border-transparent hover:border-[#111111] hover:bg-[#86efac] text-xs font-black uppercase cursor-pointer"
              >
                🖼️ Export PNG
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExportMenuOpen(false);
                  handleExport('pdf');
                }}
                className="w-full text-left px-2 py-1.5 border-[2px] border-transparent hover:border-[#111111] hover:bg-[#a78bfa] text-xs font-black uppercase cursor-pointer"
              >
                📄 Export PDF
              </button>
            </div>
          )}
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExportMenuOpen(!isExportMenuOpen);
            }}
            className="bg-[#4f46e5] text-white border-[3px] border-[#111111] font-black py-2.5 px-4 shadow-[4px_4px_0_0_#111111] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2.5px_2.5px_0_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer text-xs uppercase flex items-center gap-2"
          >
            💾 Download / Export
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
              className="w-4 h-4 shrink-0"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        {/* Aspect-Ratio Governed Photobooth Container with Zoom Wrapper */}
        <div
          className="relative flex items-center justify-center select-none"
          style={{
            width: `${420 * frameScale}px`,
            height: `${(420 * ratioH / ratioW) * frameScale}px`,
            transition: 'width 0.2s, height 0.2s',
          }}
        >
          <div
            ref={frameRef}
            id="photobooth-frame"
            className="absolute border-[4px] border-[#111111] shadow-[10px_10px_0_0_#111111] select-none origin-center shrink-0"
            style={{
              width: '420px', // Base editing width
              aspectRatio: template.aspectRatio,
              background: frameColor,
              transform: `scale(${frameScale})`,
              transition: 'transform 0.2s',
            }}
          >
            
            {/* Photo slots */}
            {template.slots.map((slot, index) => {
              const photo = photos[index] || mockImages[index % mockImages.length];
              const offset = photosOffset[index] || { x: 0, y: 0, scale: 1 };
              const isSlotActive = hoveredSlotIndex === index || activeSlotIndex === index;

              return (
                <div
                  key={index}
                  className="absolute overflow-hidden cursor-move bg-gray-200 select-none border-[3px] border-[#111111] group"
                  style={{
                    left: slot.left,
                    top: slot.top,
                    width: slot.width,
                    height: slot.height,
                    borderRadius: slot.borderRadius || '0px',
                  }}
                  onMouseEnter={() => setHoveredSlotIndex(index)}
                  onMouseLeave={() => setHoveredSlotIndex(null)}
                  onMouseDown={(e) => handleSlotMouseDown(e, index)}
                  onTouchStart={(e) => handleSlotTouchStart(e, index)}
                  onWheel={(e) => handleSlotWheel(e, index)}
                  onDoubleClick={() => handleSlotClick(index)}
                >
                  <img
                    src={photo}
                    alt={`Slot ${index + 1}`}
                    className="pointer-events-none select-none origin-center max-w-none w-full h-full object-cover"
                    style={{
                      transform: `translate(${offset.x}px, ${offset.y}px) scale(${offset.scale})`,
                    }}
                  />

                  {/* Slot Action Overlay Buttons */}
                  {isSlotActive && (
                    <div className="absolute top-2 left-2 right-2 z-20 flex gap-1 justify-center animate-in fade-in slide-in-from-top-1 duration-150">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setCameraModalIndex(index);
                        }}
                        className="bg-[#fde047] text-[#111111] border-[1.5px] border-[#111111] px-1.5 py-0.5 text-[8px] font-black uppercase shadow-[1px_1px_0_#111111] hover:scale-105 active:translate-y-[0.5px] cursor-pointer"
                        title="Retake Kamera"
                      >
                        📷 Retake
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setReplaceSlotIndex(index);
                          slotReplaceInputRef.current?.click();
                        }}
                        className="bg-[#86efac] text-[#111111] border-[1.5px] border-[#111111] px-1.5 py-0.5 text-[8px] font-black uppercase shadow-[1px_1px_0_#111111] hover:scale-105 active:translate-y-[0.5px] cursor-pointer"
                        title="Upload File"
                      >
                        📁 Upload
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setPhotos((prev) => {
                            const updated = [...prev];
                            updated[index] = mockImages[index % mockImages.length];
                            return updated;
                          });
                        }}
                        className="bg-red-500 text-white border-[1.5px] border-[#111111] px-1.5 py-0.5 text-[8px] font-black uppercase shadow-[1px_1px_0_#111111] hover:scale-105 active:translate-y-[0.5px] cursor-pointer"
                        title="Reset Foto"
                      >
                        ✕ Hapus
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* SVG Emojis layer has been converted to editable stickers and is rendered in the stickers layer below */}

            {/* Branding Banner at the bottom */}
            <div
              className={`absolute bottom-[2%] w-full text-center font-sans tracking-widest z-10 flex flex-col items-center justify-center select-none ${
                template.textColor === 'text-white' ? 'text-white' : 'text-[#111111]'
              }`}
            >
              <span className="text-[12px] uppercase font-black leading-none">BOOTHIHT</span>
              <span className="text-[8px] font-bold mt-0.5 opacity-80">booth.ktik.me</span>
            </div>

            {/* Watermark Capsule */}
            <div
              className="absolute bottom-4 right-4 z-20 flex items-center justify-center select-none font-bold text-[9px] uppercase tracking-wider bg-[#fde047] text-[#111111] px-3 py-1 border-[2px] border-[#111111] shadow-[2.5px_2.5px_0px_0px_#111111]"
              style={{ pointerEvents: 'none' }}
            >
              📸 BOOTHIHT • booth.ktik.me
            </div>

            {/* User Dragged Stickers Layer */}
            {stickers.map((sticker) => {
              const isSelected = selectedStickerId === sticker.id;
              return (
                <div
                  key={sticker.id}
                  className={`absolute cursor-move select-none z-30 flex items-center justify-center ${
                    isSelected ? 'border-[3px] border-dashed border-[#4f46e5] p-1 bg-white/20' : ''
                  }`}
                  style={{
                    left: `${sticker.x}px`,
                    top: `${sticker.y}px`,
                    transform: `translate(-50%, -50%) rotate(${sticker.rotation || 0}deg)`,
                  }}
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    setDraggingStickerId(sticker.id);
                    setSelectedStickerId(sticker.id);
                    dragStartRef.current = { x: e.clientX, y: e.clientY };
                  }}
                  onTouchStart={(e) => {
                    e.stopPropagation();
                    setDraggingStickerId(sticker.id);
                    setSelectedStickerId(sticker.id);
                    dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                  }}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent the click from bubbling to the background wrapper
                  }}
                >
                  {sticker.imageSrc ? (
                    <img
                      src={sticker.imageSrc}
                      alt="Stiker AI"
                      style={{
                        width: `${sticker.size}px`,
                        height: 'auto',
                        userSelect: 'none',
                        transform: `scaleX(${sticker.flip ? -1 : 1})`,
                        filter: sticker.hasOutline && sticker.outlineSize && sticker.outlineColor
                          ? `drop-shadow(${sticker.outlineSize}px 0px 0px ${sticker.outlineColor}) 
                             drop-shadow(-${sticker.outlineSize}px 0px 0px ${sticker.outlineColor}) 
                             drop-shadow(0px ${sticker.outlineSize}px 0px ${sticker.outlineColor}) 
                             drop-shadow(0px -${sticker.outlineSize}px 0px ${sticker.outlineColor})
                             drop-shadow(${sticker.outlineSize * 0.7}px ${sticker.outlineSize * 0.7}px 0px ${sticker.outlineColor})
                             drop-shadow(-${sticker.outlineSize * 0.7}px ${sticker.outlineSize * 0.7}px 0px ${sticker.outlineColor})
                             drop-shadow(${sticker.outlineSize * 0.7}px -${sticker.outlineSize * 0.7}px 0px ${sticker.outlineColor})
                             drop-shadow(-${sticker.outlineSize * 0.7}px -${sticker.outlineSize * 0.7}px 0px ${sticker.outlineColor})`
                          : undefined
                      }}
                      className="pointer-events-none select-none max-w-none origin-center"
                    />
                  ) : (
                    <span
                      style={{
                        fontSize: `${sticker.size}px`,
                        lineHeight: '1',
                        userSelect: 'none',
                        display: 'inline-block',
                        transform: `scaleX(${sticker.flip ? -1 : 1})`,
                      }}
                      className="select-none origin-center"
                    >
                      {sticker.emoji}
                    </span>
                  )}
                  
                  {/* Delete cross button */}
                  {isSelected && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setStickers((prev) => prev.filter((s) => s.id !== sticker.id));
                        setSelectedStickerId(null);
                      }}
                      className="absolute -top-6 -right-6 w-8 h-8 rounded-full bg-red-500 text-white border-[3px] border-[#111111] flex items-center justify-center text-xs font-black shadow-[2px_2px_0_#111111] active:translate-y-[1px] active:shadow-none cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Instant Camera Modal Overlay */}
      {cameraModalIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-none animate-in fade-in duration-200">
          <div className="bg-white border-[4px] border-[#111111] shadow-[8px_8px_0px_0px_#111111] w-full max-w-md overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b-[3px] border-[#111111] flex items-center justify-between bg-[#f9a8d4]">
              <h3 className="font-black text-lg uppercase tracking-tight text-[#111111]">
                Kamera Instan: Slot {cameraModalIndex + 1}
              </h3>
              <button
                onClick={() => setCameraModalIndex(null)}
                className="w-8 h-8 flex items-center justify-center border-[3px] border-[#111111] bg-white hover:bg-gray-100 active:translate-y-[2px] shadow-[2px_2px_0px_0px_#111111] active:shadow-none cursor-pointer text-xs font-black"
              >
                ✕
              </button>
            </div>

            {/* Video Viewfinder */}
            <div className="aspect-[4/3] bg-black border-b-[3px] border-[#111111] relative overflow-hidden flex items-center justify-center">
              <video
                ref={modalVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]" // Mirrored webcam feed
              />
              <div className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 border-[2px] border-[#111111] uppercase tracking-wider animate-pulse">
                Live Feed
              </div>
            </div>

            {/* Controls */}
            <div className="p-4 flex gap-3 bg-gray-50">
              <button
                onClick={() => setCameraModalIndex(null)}
                className="flex-1 bg-white hover:bg-gray-100 text-[#111111] border-[3px] border-[#111111] font-black py-2 text-xs uppercase shadow-[3px_3px_0_#111111] active:translate-y-[1px] active:shadow-none cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={captureModalPhoto}
                className="flex-1 bg-[#fde047] hover:bg-yellow-300 text-[#111111] border-[3px] border-[#111111] font-black py-2 text-xs uppercase shadow-[3px_3px_0_#111111] active:translate-y-[1px] active:shadow-none cursor-pointer"
              >
                📸 Ambil Foto
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Sticker Webcam Capture Modal */}
      {isStickerCameraActive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm select-none animate-in fade-in duration-200">
          <div className="bg-white border-[4px] border-[#111111] shadow-[8px_8px_0px_0px_#111111] w-full max-w-md overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b-[3px] border-[#111111] flex items-center justify-between bg-[#fde047]">
              <h3 className="font-black text-lg uppercase tracking-tight text-[#111111]">
                Kamera Stiker AI
              </h3>
              <button
                onClick={() => setIsStickerCameraActive(false)}
                className="w-8 h-8 flex items-center justify-center border-[3px] border-[#111111] bg-white hover:bg-gray-100 active:translate-y-[2px] shadow-[2px_2px_0px_0px_#111111] active:shadow-none cursor-pointer text-xs font-black"
              >
                ✕
              </button>
            </div>

            {/* Video Viewfinder */}
            <div className="aspect-[4/3] bg-black border-b-[3px] border-[#111111] relative overflow-hidden flex items-center justify-center">
              <video
                ref={stickerVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]" // Mirrored webcam feed
              />
              <div className="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 border-[2px] border-[#111111] uppercase tracking-wider animate-pulse">
                Live Feed
              </div>
            </div>

            {/* Controls */}
            <div className="p-4 flex gap-3 bg-gray-50">
              <button
                onClick={() => setIsStickerCameraActive(false)}
                className="flex-1 bg-white hover:bg-gray-100 text-[#111111] border-[3px] border-[#111111] font-black py-2 text-xs uppercase shadow-[3px_3px_0_#111111] active:translate-y-[1px] active:shadow-none cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  const video = stickerVideoRef.current;
                  if (video) {
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth || 640;
                    canvas.height = video.videoHeight || 480;
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                      ctx.translate(canvas.width, 0);
                      ctx.scale(-1, 1);
                      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                      const base64 = canvas.toDataURL('image/jpeg');
                      setBgKeyColor(null); // Reset color selection
                      setRawStickerSrc(base64);
                      setProcessedStickerSrc(base64);
                    }
                  }
                  setIsStickerCameraActive(false);
                }}
                className="flex-1 bg-[#86efac] hover:bg-green-300 text-[#111111] border-[3px] border-[#111111] font-black py-2 text-xs uppercase shadow-[3px_3px_0_#111111] active:translate-y-[1px] active:shadow-none cursor-pointer"
              >
                📸 Ambil Foto
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center">
        <div className="font-black text-2xl uppercase tracking-widest text-[#111111] animate-pulse">
          Loading Editor...
        </div>
      </div>
    }>
      <EditorContent />
    </Suspense>
  );
}
