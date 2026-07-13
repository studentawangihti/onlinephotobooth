'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<'exports' | 'snaps'>('exports');
  const [exportedPhotos, setExportedPhotos] = useState<string[]>([]);
  const [capturedSnaps, setCapturedSnaps] = useState<string[]>([]);

  // Load photos from localStorage on mount
  useEffect(() => {
    // Load exports (checking new key first, then fallback to old legacy key)
    const savedExports = localStorage.getItem('booth-by-awgxidn-gallery-exports') || localStorage.getItem('boothlev-gallery-exports');
    if (savedExports) {
      try {
        setExportedPhotos(JSON.parse(savedExports));
      } catch (e) {
        console.error('Gagal memuat galeri ekspor:', e);
      }
    }

    // Load raw camera snaps
    const savedSnaps = localStorage.getItem('captured-photos');
    if (savedSnaps) {
      try {
        setCapturedSnaps(JSON.parse(savedSnaps));
      } catch (e) {
        console.error('Gagal memuat mentahan kamera:', e);
      }
    }
  }, []);

  const handleDeleteExport = (index: number) => {
    const updated = exportedPhotos.filter((_, idx) => idx !== index);
    setExportedPhotos(updated);
    localStorage.setItem('booth-by-awgxidn-gallery-exports', JSON.stringify(updated));
    // Proactively clean legacy key if any
    localStorage.removeItem('boothlev-gallery-exports');
  };

  const handleDeleteSnap = (index: number) => {
    const updated = capturedSnaps.filter((_, idx) => idx !== index);
    setCapturedSnaps(updated);
    localStorage.setItem('captured-photos', JSON.stringify(updated));
  };

  const handleDownload = (base64: string, filename: string) => {
    const link = document.createElement('a');
    link.href = base64;
    link.download = filename;
    link.click();
  };

  const activePhotos = activeTab === 'exports' ? exportedPhotos : capturedSnaps;

  return (
    <main className="min-h-screen bg-white text-[#111111] font-sans pb-16">
      {/* Webkit Custom Scrollbar Style */}
      <style dangerouslySetInnerHTML={{ __html: `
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
          background: #fde047;
        }
      `}} />

      {/* Navbar */}
      <nav className="w-full border-b-[3px] border-[#111111] bg-white py-4 px-6 md:px-12 flex justify-between items-center relative z-20 select-none">
        <Link href="/" className="text-2xl font-black tracking-tighter uppercase text-[#111111]">
          BOOTH<span className="bg-[#fde047] px-2 py-0.5 border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0px_0px_#111111] ml-1">IHT</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/templates" className="font-black text-sm uppercase tracking-wider hover:underline text-[#111111]">
            Templates
          </Link>
          <Link href="/gallery" className="font-black text-sm uppercase tracking-wider hover:underline text-[#111111] underline decoration-[3px] underline-offset-4">
            Galeri
          </Link>
          <Link href="/#fitur" className="hidden md:inline-block font-black text-sm uppercase tracking-wider hover:underline text-[#111111]">
            Fitur
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-12">
        {/* Header Title */}
        <div className="mb-10 text-left">
          <span className="inline-block bg-[#f9a8d4] text-[#111111] border-[3px] border-[#111111] px-4 py-2 text-xs md:text-sm font-black tracking-widest uppercase shadow-[4px_4px_0px_0px_#111111] mb-6">
            Galeri Pribadi Anda
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[#111111] tracking-tight uppercase leading-none mb-4">
            📸 HASIL JEPRETAN & FRAME
          </h1>
          <div className="h-[3px] w-36 bg-[#111111] mb-6"></div>

          {/* Privacy Alert Capsule */}
          <div className="bg-[#fde047] text-[#111111] border-[3px] border-[#111111] p-4 shadow-[4px_4px_0px_0px_#111111] font-mono text-xs font-black uppercase tracking-wider flex items-center gap-3">
            <span className="text-xl">🔒</span>
            <p>
              100% PRIVATE & LOCAL: Semua file foto tersimpan aman di browser perangkat Anda. Tidak ada unggahan cloud, tidak ada tracking, dan tidak ada database terpusat. Karya Anda sepenuhnya milik Anda!
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-[3px] border-[#111111] bg-[#111111] p-1 gap-1 mb-8 font-black uppercase text-xs select-none">
          <button
            onClick={() => setActiveTab('exports')}
            className={`flex-1 py-3 text-center cursor-pointer transition-colors ${
              activeTab === 'exports' ? 'bg-[#fde047] text-[#111111]' : 'bg-white text-[#111111] hover:bg-gray-100'
            }`}
          >
            🖼️ Hasil Foto Frame ({exportedPhotos.length})
          </button>
          <button
            onClick={() => setActiveTab('snaps')}
            className={`flex-1 py-3 text-center cursor-pointer transition-colors ${
              activeTab === 'snaps' ? 'bg-[#fde047] text-[#111111]' : 'bg-white text-[#111111] hover:bg-gray-100'
            }`}
          >
            📷 Snaps Kamera ({capturedSnaps.length})
          </button>
        </div>

        {/* Gallery Grid */}
        {activePhotos.length === 0 ? (
          <div className="border-[3px] border-dashed border-[#111111] p-16 text-center select-none bg-gray-50">
            <span className="text-6xl block mb-4">🏜️</span>
            <h3 className="font-black text-lg uppercase mb-2">Hening Di Sini...</h3>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">
              Belum ada mahakarya foto yang tersimpan di browser ini. Yuk jepret gaya terbaikmu sekarang juga!
            </p>
            <Link
              href="/templates"
              className="inline-block bg-[#4f46e5] text-white border-[3px] border-[#111111] px-6 py-3 font-black uppercase text-sm shadow-[4px_4px_0px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[0px_0px_0px_0px_#111111] transition-all"
            >
              Mulai Photo Booth ➔
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {activePhotos.map((photoSrc, idx) => (
              <div
                key={idx}
                className="bg-white border-[3px] border-[#111111] shadow-[6px_6px_0px_0px_#111111] flex flex-col justify-between overflow-hidden group select-none hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#111111] transition-all"
              >
                {/* Photo View Container */}
                <div
                  className="aspect-[3/4] bg-gray-100 border-b-[3px] border-[#111111] flex items-center justify-center overflow-hidden relative"
                  style={{
                    backgroundImage: 'radial-gradient(#d1d5db 1px, transparent 1px), radial-gradient(#d1d5db 1px, #ffffff 1px)',
                    backgroundSize: '10px 10px',
                    backgroundPosition: '0 0, 5px 5px'
                  }}
                >
                  <img
                    src={photoSrc}
                    alt={`Gallery item ${idx + 1}`}
                    className="w-full h-full object-contain hover:scale-102 transition-transform duration-200"
                  />
                </div>

                {/* Card Controls */}
                <div className="p-4 bg-gray-50 flex flex-col gap-2.5">
                  <div className="flex justify-between items-center text-[10px] font-bold font-mono text-gray-500 uppercase">
                    <span>Item #{idx + 1}</span>
                    <span>Lokal</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDownload(photoSrc, `booth-by-awgxidn-${activeTab}-${idx + 1}.png`)}
                      className="flex-1 bg-white hover:bg-gray-100 text-[#111111] border-[2px] border-[#111111] py-1.5 text-[10px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
                    >
                      💾 Unduh
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Hapus foto ini dari galeri privat browser Anda?')) {
                          if (activeTab === 'exports') {
                            handleDeleteExport(idx);
                          } else {
                            handleDeleteSnap(idx);
                          }
                        }
                      }}
                      className="bg-red-500 hover:bg-red-600 text-white border-[2px] border-[#111111] px-2.5 py-1.5 text-[10px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer"
                      title="Hapus dari perangkat"
                    >
                      ✕
                    </button>
                  </div>
                  {activeTab === 'snaps' && (
                    <Link
                      href="/templates"
                      className="w-full bg-[#fde047] hover:bg-yellow-300 text-[#111111] border-[2px] border-[#111111] py-1.5 text-[10px] font-black uppercase shadow-[1.5px_1.5px_0_#111111] active:translate-y-[0.5px] active:shadow-none cursor-pointer flex items-center justify-center"
                    >
                      🎨 Gunakan di Editor
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
