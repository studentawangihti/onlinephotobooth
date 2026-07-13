'use client';

import Link from 'next/link';

export interface TemplateSlot {
  left: string;
  top: string;
  width: string;
  height: string;
  borderRadius?: string;
  border?: string;
}

export interface TemplateEmoji {
  text: string;
  x: number;
  y: number;
  size: number;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  aspectRatio: string;
  viewBox: string;
  bgColor: string;
  textColor: string;
  slots: TemplateSlot[];
  emojis: TemplateEmoji[];
}

export const templates: Template[] = [
  {
    id: 'strip-3',
    name: 'Classic 3 Strip',
    description: '3 Photos • strip-3',
    aspectRatio: '600 / 1500',
    viewBox: '0 0 600 1500',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '8.33333%', top: '3.33333%', width: '83.3333%', height: '23.3333%' },
      { left: '8.33333%', top: '30%', width: '83.3333%', height: '23.3333%' },
      { left: '8.33333%', top: '56.6667%', width: '83.3333%', height: '23.3333%' },
    ],
    emojis: [
      { text: '⚠️', x: -40, y: 1425, size: 250 },
      { text: '🎸', x: 400, y: 898, size: 220 },
      { text: '🕺', x: -50, y: 480, size: 200 },
      { text: '✨', x: 200, y: 128, size: 120 },
      { text: '🎉', x: 420, y: 262, size: 180 },
      { text: '🎤', x: -30, y: 994, size: 160 },
    ],
  },
  {
    id: 'strip-4',
    name: 'Classic 4 Strip',
    description: '4 Photos • strip-4',
    aspectRatio: '600 / 1900',
    viewBox: '0 0 600 1900',
    bgColor: 'rgb(255, 255, 255)',
    textColor: 'text-[#111111]',
    slots: [
      { left: '8.33333%', top: '2.63158%', width: '83.3333%', height: '18.4211%' },
      { left: '8.33333%', top: '23.6842%', width: '83.3333%', height: '18.4211%' },
      { left: '8.33333%', top: '44.7368%', width: '83.3333%', height: '18.4211%' },
      { left: '8.33333%', top: '65.7895%', width: '83.3333%', height: '18.4211%' },
    ],
    emojis: [
      { text: '🔥', x: 0, y: 1902, size: 280 },
      { text: '💯', x: 350, y: 1280, size: 200 },
      { text: '💥', x: -50, y: 925, size: 250 },
      { text: '😎', x: 380, y: 498, size: 220 },
      { text: '🙌', x: 200, y: 182, size: 180 },
      { text: '🧨', x: 420, y: 1721, size: 190 },
    ],
  },
  {
    id: 'strip-3-spaced',
    name: 'Spaced 3 Strip',
    description: '3 Photos • strip-3-spaced',
    aspectRatio: '600 / 1800',
    viewBox: '0 0 600 1800',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '8.33333%', top: '2.77778%', width: '83.3333%', height: '22.2222%' },
      { left: '8.33333%', top: '30.5556%', width: '83.3333%', height: '22.2222%' },
      { left: '8.33333%', top: '58.3333%', width: '83.3333%', height: '22.2222%' },
    ],
    emojis: [
      { text: '🚀', x: 350, y: 1752, size: 280 },
      { text: '🪐', x: -60, y: 1125, size: 250 },
      { text: '👽', x: 400, y: 598, size: 220 },
      { text: '🌟', x: -30, y: 160, size: 200 },
      { text: '🛸', x: 150, y: 1512, size: 180 },
      { text: '☄️', x: -20, y: 585, size: 150 },
    ],
  },
  {
    id: 'strip-3-rounded',
    name: 'Rounded 3 Strip',
    description: '3 Photos • strip-3-rounded',
    aspectRatio: '600 / 1500',
    viewBox: '0 0 600 1500',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '8.33333%', top: '3.33333%', width: '83.3333%', height: '23.3333%', borderRadius: '8px' },
      { left: '8.33333%', top: '30%', width: '83.3333%', height: '23.3333%', borderRadius: '8px' },
      { left: '8.33333%', top: '56.6667%', width: '83.3333%', height: '23.3333%', borderRadius: '8px' },
    ],
    emojis: [
      { text: '🧸', x: 200, y: 1502, size: 280 },
      { text: '🎈', x: -50, y: 952, size: 280 },
      { text: '☁️', x: 350, y: 480, size: 200 },
      { text: '🎀', x: 150, y: 132, size: 180 },
      { text: '🍭', x: 400, y: 125, size: 150 },
      { text: '🎠', x: -40, y: 1298, size: 220 },
    ],
  },
  {
    id: 'strip-3-wavy',
    name: 'Wavy 3 Strip',
    description: '3 Photos • strip-3-wavy',
    aspectRatio: '600 / 1500',
    viewBox: '0 0 600 1500',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '8.33333%', top: '3.33333%', width: '83.3333%', height: '23.3333%', borderRadius: '0px 8px' },
      { left: '8.33333%', top: '30%', width: '83.3333%', height: '23.3333%', borderRadius: '0px 8px' },
      { left: '8.33333%', top: '56.6667%', width: '83.3333%', height: '23.3333%', borderRadius: '0px 8px' },
    ],
    emojis: [
      { text: '🌸', x: 10, y: 195, size: 250 },
      { text: '🦋', x: 450, y: 944, size: 160 },
      { text: '🐝', x: -20, y: 476, size: 140 },
      { text: '🌷', x: 180, y: 1425, size: 250 },
      { text: '🌺', x: -50, y: 898, size: 220 },
      { text: '🍄', x: 400, y: 462, size: 180 },
    ],
  },
  {
    id: 'strip-3-deco',
    name: 'Deco 3 Strip',
    description: '3 Photos • strip-3-deco',
    aspectRatio: '600 / 1500',
    viewBox: '0 0 600 1500',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '8.33333%', top: '3.33333%', width: '83.3333%', height: '23.3333%', borderRadius: '0px 8px' },
      { left: '8.33333%', top: '30%', width: '83.3333%', height: '23.3333%', borderRadius: '0px 8px' },
      { left: '8.33333%', top: '56.6667%', width: '83.3333%', height: '23.3333%', borderRadius: '0px 8px' },
    ],
    emojis: [
      { text: '👑', x: 180, y: 1425, size: 250 },
      { text: '💎', x: -40, y: 898, size: 220 },
      { text: '🥂', x: 400, y: 498, size: 220 },
      { text: '✨', x: 10, y: 142, size: 180 },
      { text: '💄', x: 450, y: 1044, size: 160 },
      { text: '👜', x: -30, y: 412, size: 180 },
    ],
  },
  {
    id: '4r-single-h',
    name: 'Landscape Single',
    description: '1 Photos • 4r-single-h',
    aspectRatio: '1200 / 800',
    viewBox: '0 0 1200 800',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '4.16667%', top: '6.25%', width: '91.6667%', height: '75%' },
    ],
    emojis: [
      { text: '✈️', x: 950, y: 775, size: 250 },
      { text: '🌴', x: -30, y: 820, size: 300 },
      { text: '🏖️', x: -50, y: 232, size: 280 },
      { text: '☀️', x: 1000, y: 194, size: 260 },
      { text: '🗺️', x: 450, y: 755, size: 150 },
      { text: '🍹', x: 800, y: 152, size: 180 },
    ],
  },
  {
    id: '4r-grid-4',
    name: 'Grid 2x2',
    description: '4 Photos • 4r-grid-4',
    aspectRatio: '1200 / 800',
    viewBox: '0 0 1200 800',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '4.16667%', top: '6.25%', width: '43.75%', height: '34.375%' },
      { left: '52.0833%', top: '6.25%', width: '43.75%', height: '34.375%' },
      { left: '4.16667%', top: '46.875%', width: '43.75%', height: '34.375%' },
      { left: '52.0833%', top: '46.875%', width: '43.75%', height: '34.375%' },
    ],
    emojis: [
      { text: '🎨', x: 480, y: 502, size: 280 },
      { text: '🖌️', x: -50, y: 775, size: 250 },
      { text: '🌈', x: 950, y: 212, size: 280 },
      { text: '🎬', x: 1000, y: 775, size: 250 },
      { text: '✂️', x: 500, y: 744, size: 160 },
      { text: '✏️', x: 0, y: 152, size: 180 },
    ],
  },
  {
    id: '4r-left-large',
    name: 'Left Focus',
    description: '3 Photos • 4r-left-large',
    aspectRatio: '1200 / 800',
    viewBox: '0 0 1200 800',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '4.16667%', top: '6.25%', width: '58.3333%', height: '75%' },
      { left: '66.6667%', top: '6.25%', width: '29.1667%', height: '34.375%' },
      { left: '66.6667%', top: '46.875%', width: '29.1667%', height: '34.375%' },
    ],
    emojis: [
      { text: '🎮', x: 600, y: 720, size: 300 },
      { text: '👾', x: 1000, y: 398, size: 220 },
      { text: '🕹️', x: -50, y: 802, size: 280 },
      { text: '🎧', x: 1000, y: 185, size: 250 },
      { text: '🏆', x: 300, y: 124, size: 160 },
      { text: '🎯', x: -20, y: 152, size: 180 },
    ],
  },
  {
    id: '4r-single-v',
    name: 'Portrait Single',
    description: '1 Photos • 4r-single-v',
    aspectRatio: '800 / 1200',
    viewBox: '0 0 800 1200',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '6.25%', top: '4.16667%', width: '87.5%', height: '75%' },
    ],
    emojis: [
      { text: '🛹', x: 550, y: 1102, size: 280 },
      { text: '🧱', x: -50, y: 1075, size: 250 },
      { text: '🏙️', x: 600, y: 205, size: 250 },
      { text: '🚦', x: -40, y: 212, size: 280 },
      { text: '👟', x: 350, y: 1094, size: 160 },
      { text: '🧢', x: 200, y: 125, size: 150 },
    ],
  },
  {
    id: '4r-2-stacked',
    name: 'Stacked Double',
    description: '2 Photos • 4r-2-stacked',
    aspectRatio: '800 / 1200',
    viewBox: '0 0 800 1200',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '6.25%', top: '4.16667%', width: '87.5%', height: '35.4167%' },
      { left: '6.25%', top: '43.75%', width: '87.5%', height: '35.4167%' },
    ],
    emojis: [
      { text: '🍔', x: -50, y: 1102, size: 280 },
      { text: '🍟', x: 600, y: 1120, size: 300 },
      { text: '🍕', x: 600, y: 575, size: 250 },
      { text: '🍩', x: -30, y: 575, size: 250 },
      { text: '🌭', x: -10, y: 142, size: 180 },
      { text: '🥤', x: 650, y: 134, size: 160 },
    ],
  },
  {
    id: 'polaroid-sq',
    name: 'Classic Polaroid',
    description: '1 Photos • polaroid-sq',
    aspectRatio: '800 / 1000',
    viewBox: '0 0 800 1000',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '6.25%', top: '5%', width: '87.5%', height: '70%' },
    ],
    emojis: [
      { text: '📻', x: 580, y: 875, size: 250 },
      { text: '📼', x: -50, y: 875, size: 250 },
      { text: '💾', x: -30, y: 168, size: 220 },
      { text: '🎟️', x: 600, y: 168, size: 220 },
      { text: '🕹️', x: 300, y: 885, size: 150 },
      { text: '📺', x: -20, y: 462, size: 180 },
    ],
  },
  {
    id: 'polaroid-h',
    name: 'Wide Polaroid',
    description: '1 Photos • polaroid-h',
    aspectRatio: '800 / 1000',
    viewBox: '0 0 800 1000',
    bgColor: 'rgb(255, 255, 255)',
    textColor: 'text-[#111111]',
    slots: [
      { left: '6.25%', top: '5%', width: '87.5%', height: '50%' },
    ],
    emojis: [
      { text: '🍿', x: -40, y: 768, size: 320 },
      { text: '🎬', x: 550, y: 652, size: 280 },
      { text: '🎞️', x: 600, y: 168, size: 220 },
      { text: '🎟️', x: -30, y: 168, size: 220 },
      { text: '🎥', x: 280, y: 902, size: 280 },
      { text: '😎', x: 650, y: 285, size: 150 },
    ],
  },
  {
    id: 'polaroid-wavy',
    name: 'Wavy Polaroid',
    description: '1 Photos • polaroid-wavy',
    aspectRatio: '800 / 1000',
    viewBox: '0 0 800 1000',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '6.25%', top: '5%', width: '87.5%', height: '70%', border: '1px dashed rgba(0, 0, 0, 0.2)' },
    ],
    emojis: [
      { text: '🧸', x: 550, y: 920, size: 300 },
      { text: '🍓', x: -50, y: 875, size: 250 },
      { text: '🥞', x: -30, y: 168, size: 220 },
      { text: '🍉', x: 600, y: 195, size: 250 },
      { text: '🍒', x: 350, y: 894, size: 160 },
      { text: '🐜', x: 100, y: 98, size: 120 },
    ],
  },
  {
    id: 'polaroid-deco',
    name: 'Deco Polaroid',
    description: '1 Photos • polaroid-deco',
    aspectRatio: '800 / 1000',
    viewBox: '0 0 800 1000',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '6.25%', top: '5%', width: '87.5%', height: '70%', borderRadius: '0px 8px' },
    ],
    emojis: [
      { text: '💅', x: -50, y: 902, size: 280 },
      { text: '💄', x: 580, y: 875, size: 250 },
      { text: '💍', x: -30, y: 168, size: 220 },
      { text: '💋', x: 600, y: 195, size: 250 },
      { text: '🎀', x: 300, y: 124, size: 160 },
      { text: '💖', x: 650, y: 435, size: 150 },
    ],
  },
  {
    id: 'polaroid-2-stacked',
    name: 'Double Polaroid',
    description: '2 Photos • polaroid-2-stacked',
    aspectRatio: '800 / 1200',
    viewBox: '0 0 800 1200',
    bgColor: 'rgb(17, 17, 17)',
    textColor: 'text-white',
    slots: [
      { left: '6.25%', top: '4.16667%', width: '87.5%', height: '37.5%' },
      { left: '6.25%', top: '45.8333%', width: '87.5%', height: '37.5%' },
    ],
    emojis: [
      { text: '🔮', x: -50, y: 1152, size: 280 },
      { text: '🌙', x: 580, y: 1125, size: 250 },
      { text: '🌌', x: 600, y: 598, size: 220 },
      { text: '🦇', x: -30, y: 580, size: 200 },
      { text: '✨', x: 350, y: 1144, size: 160 },
      { text: '🪐', x: 650, y: 142, size: 180 },
    ],
  },
];

export default function TemplatesPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#fafafa] text-[#111111]">
      {/* Navbar */}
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

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:20px_20px]">
        <div className="max-w-[1200px] mx-auto">
          {/* Back Button */}
          <nav className="mb-12 flex items-center justify-between">
            <Link
              href="/"
              className="font-black text-2xl uppercase tracking-tighter hover:underline decoration-4 underline-offset-4"
            >
              ← Kembali
            </Link>
          </nav>

          {/* Heading */}
          <div className="mb-12">
            <div className="inline-block bg-[#fde047] text-[#111111] border-[3px] border-[#111111] px-3 py-1 font-black text-xs uppercase tracking-widest mb-4 shadow-[3px_3px_0px_0px_#111111]">
              Langkah 1
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">
              Pilih Template
            </h1>
            <p className="text-gray-700 font-bold text-lg max-w-2xl uppercase tracking-wide leading-normal">
              Pilih layout frame untuk photobooth lo. Nanti lo bakal foto sesuai dengan jumlah slot yang ada di template ini.
            </p>
          </div>

          {/* Grid of Templates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((template) => (
              <div
                key={template.id}
                className="bg-white border-[3px] border-[#111111] p-5 shadow-[6px_6px_0px_0px_#111111] flex flex-col"
              >
                {/* Photo Frame Preview — pointer-events-none so it never blocks link taps */}
                <div className="aspect-[3/4] border-[3px] border-[#111111] w-full mb-5 relative overflow-hidden bg-gray-200 flex items-center justify-center p-4 shadow-inner pointer-events-none select-none">
                  <div
                    className="relative shadow-md overflow-hidden border-[2px] border-[#111111]"
                    style={{
                      width: 'auto',
                      height: '100%',
                      aspectRatio: template.aspectRatio,
                      backgroundColor: '#ffffff',
                    }}
                  >
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none z-20"
                      viewBox={template.viewBox}
                    >
                      {template.emojis.map((emoji, index) => (
                        <text
                          key={index}
                          x={emoji.x}
                          y={emoji.y}
                          fontSize={emoji.size}
                          fontFamily="sans-serif"
                          style={{ filter: 'drop-shadow(rgba(0,0,0,0.3) 0px 4px 6px)' }}
                        >
                          {emoji.text}
                        </text>
                      ))}
                    </svg>

                    {template.slots.map((slot, index) => (
                      <div
                        key={index}
                        className="absolute bg-gray-300 overflow-hidden flex items-center justify-center shadow-inner"
                        style={{
                          left: slot.left,
                          top: slot.top,
                          width: slot.width,
                          height: slot.height,
                          borderRadius: slot.borderRadius || '0px',
                          border: slot.border || 'none',
                        }}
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
                          className="w-3.5 h-3.5 text-gray-500/50"
                        >
                          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                          <circle cx="12" cy="13" r="3" />
                        </svg>
                      </div>
                    ))}

                    <div
                      className="absolute bottom-[2%] w-full text-center z-10 flex flex-col items-center font-mono leading-none select-none"
                      style={{ color: '#111111' }}
                    >
                      <span className="text-[6px] font-black uppercase tracking-[0.2em]">BOOTHIHT</span>
                      <span className="text-[3.5px] font-bold mt-0.5 opacity-80">booth.ktik.me</span>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <h2 className="text-xl font-black uppercase mb-1 text-[#111111]">{template.name}</h2>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-4 flex-1">
                  {template.description}
                </p>

                {/* Direct navigation links — NO React state, works everywhere */}
                <div className="flex flex-col gap-2">
                  <Link
                    href={`/booth?template=${template.id}`}
                    className="flex items-center justify-center gap-2 w-full h-11 bg-[#fde047] text-[#111111] border-[3px] border-[#111111] font-black uppercase text-xs tracking-widest shadow-[3px_3px_0px_0px_#111111] hover:shadow-[1px_1px_0_#111111] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
                  >
                    📷 Kamera
                  </Link>
                  <Link
                    href={`/editor?template=${template.id}`}
                    className="flex items-center justify-center gap-2 w-full h-11 bg-[#111111] text-white border-[3px] border-[#111111] font-black uppercase text-xs tracking-widest shadow-[3px_3px_0px_0px_#111111] hover:shadow-[1px_1px_0_#111111] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all"
                  >
                    🖼️ Upload Galeri
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-white py-10 text-center border-t-[6px] border-[#fde047]">
        <p className="font-mono text-sm">
          © 2026 BOOTHIHT. Open Source Project by{' '}
          <a
            href="https://awgverse.site/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#fde047] transition-colors hover:underline font-bold"
          >
            awgxidn
          </a>
          .
        </p>
        <div className="flex items-center justify-center gap-4 mt-4 text-xs font-black uppercase opacity-60">
          <a className="hover:text-[#fde047] transition-colors" href="#">Terms of Service</a>
          <span>•</span>
          <a className="hover:text-[#fde047] transition-colors" href="#">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
