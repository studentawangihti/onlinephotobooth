import React from 'react';
import Link from 'next/link';
import FeaturesSection from '../components/FeaturesSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Mock Navbar */}
      <nav className="w-full border-b-[3px] border-[#111111] bg-white py-4 px-6 md:px-12 flex justify-between items-center relative z-20">
        <Link href="/" className="text-2xl font-black tracking-tighter uppercase text-[#111111]">
          BOOTH<span className="bg-[#fde047] px-2 py-0.5 border-[2.5px] border-[#111111] shadow-[2.5px_2.5px_0px_0px_#111111] ml-1">IHT</span>
        </Link>
        <div className="flex items-center gap-3 md:gap-6">
          <Link href="/templates" className="font-black text-xs md:text-sm uppercase tracking-wider hover:underline text-[#111111]">
            Templates
          </Link>
          <Link href="/gallery" className="font-black text-xs md:text-sm uppercase tracking-wider hover:underline text-[#111111]">
            Galeri
          </Link>
          <a href="#fitur" className="hidden sm:inline-block font-black text-xs md:text-sm uppercase tracking-wider hover:underline text-[#111111]">
            Fitur
          </a>
          <button className="bg-[#f9a8d4] text-[#111111] border-[3px] border-[#111111] px-3 md:px-4 py-1.5 md:py-2 font-black uppercase text-[10px] md:text-xs shadow-[2.5px_2.5px_0px_0px_#111111] md:shadow-[3px_3px_0px_0px_#111111] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[0px_0px_0px_0px_#111111] transition-all cursor-pointer">
            MASUK
          </button>
        </div>
      </nav>

      {/* Mock Hero Section */}
      <section className="relative py-24 px-6 text-center border-b-[3px] border-[#111111] bg-[#f9a8d4] bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:16px_16px] text-[#111111] overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-8xl font-black mb-6 uppercase tracking-tighter leading-none">
            ONLINE<br />
            <span className="bg-[#fde047] px-4 py-1 inline-block border-[3.5px] border-[#111111] shadow-[6px_6px_0px_0px_#111111] rotate-1">PHOTOBOOTH</span>
          </h1>
          <p className="text-lg md:text-xl font-bold uppercase tracking-wider max-w-2xl mx-auto mb-10 text-[#111111]/85 bg-white border-[3px] border-[#111111] p-4 shadow-[4px_4px_0px_0px_#111111]">
            Lupakan box foto konvensional yang monoton. Bikin kolase foto strip, polaroid, dan layout brutalist estetik dengan tabrakan warna kontras tinggi — langsung dari browser tanpa ribet!
          </p>
          <Link href="/templates" className="inline-block bg-[#4f46e5] text-white border-[3px] border-[#111111] px-8 py-4 font-black uppercase text-lg shadow-[6px_6px_0px_0px_#111111] hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-[0px_0px_0px_0px_#111111] transition-all duration-200">
            MULAI SEKARANG ➔
          </Link>
        </div>
      </section>

      {/* Mock Marquee Section */}
      <div className="relative flex overflow-hidden select-none bg-[#111111] text-white py-3 border-b-[3px] border-[#111111] font-mono font-black text-sm tracking-widest relative z-10">
        <div className="flex min-w-full shrink-0 items-center justify-around gap-4 animate-marquee uppercase">
          <span>✦ LIVE CAMERA ✦</span>
          <span>DRAG & DROP EDITOR ✦</span>
          <span>SELF-HOSTED AI ✦</span>
          <span>HIGH-RES EXPORT ✦</span>
          <span>STYLE TEMPLATES ✦</span>
          <span>BRUTALIST EFFECTS ✦</span>
        </div>
        <div aria-hidden="true" className="flex min-w-full shrink-0 items-center justify-around gap-4 animate-marquee uppercase">
          <span>✦ LIVE CAMERA ✦</span>
          <span>DRAG & DROP EDITOR ✦</span>
          <span>SELF-HOSTED AI ✦</span>
          <span>HIGH-RES EXPORT ✦</span>
          <span>STYLE TEMPLATES ✦</span>
          <span>BRUTALIST EFFECTS ✦</span>
        </div>
      </div>

      {/* Features Section */}
      <FeaturesSection />

      {/* Mock Footer */}
      <footer className="bg-[#111111] text-white py-12 px-6 text-center font-mono font-black uppercase text-sm border-t-[3px] border-[#111111]">
        <p>© 2026 BOOTH BY AWGXIDN - NO RIGHTS RESERVED. BUILD By @awgxidn.</p>
      </footer>
    </main>
  );
}
