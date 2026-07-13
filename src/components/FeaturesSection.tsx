import React from 'react';

interface FeatureItem {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bgColor: string;      // Card background color
  textColor: string;    // Card text color
  iconBgColor: string;  // Icon container background color
  iconColor: string;    // Icon color
  badgeColor: string;   // Bottom CTA link color
}

const features: FeatureItem[] = [
  {
    number: '01',
    title: 'LIVE CAMERA',
    description: 'Nyalakan webcam dan jepret gaya terkerenmu! Dilengkapi mirror mode, hitung mundur (countdown) otomatis, dan efek flash simulasi.',
    bgColor: 'bg-[#fde047]', // Kuning mencolok
    textColor: 'text-[#111111]',
    iconBgColor: 'bg-white',
    iconColor: 'text-[#111111]',
    badgeColor: 'border-[#111111]',
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
        />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'DRAG & DROP EDITOR',
    description: 'Salah slot? Tinggal seret dan swap posisinya! Bebas perbesar (zoom), perkecil, dan geser foto biar pas presisi di tengah frame.',
    bgColor: 'bg-[#f9a8d4]', // Pink mencolok
    textColor: 'text-[#111111]',
    iconBgColor: 'bg-white',
    iconColor: 'text-[#111111]',
    badgeColor: 'border-[#111111]',
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h-4.5m4.5 0L15 9M20.25 20.25v-4.5m0 4.5h-4.5m4.5 0L15 15"
        />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'AI & MASKING',
    description: 'Bikin stikermu sendiri! Unggah foto apa saja lalu hapus background dengan AI toleransi piksel, lalu beri outline putih tebal biar estetik.',
    bgColor: 'bg-[#4f46e5]', // Ungu kontras tinggi
    textColor: 'text-white',
    iconBgColor: 'bg-[#fde047]', // Icon kuning untuk kontras tinggi di atas ungu
    iconColor: 'text-[#111111]',
    badgeColor: 'border-[#fde047]',
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 21l5.096-.813L21 13.283 16.717 9 9.813 15.904z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.962 7.754l-1.716-1.716M9.5 3a1.5 1.5 0 013 0v3a1.5 1.5 0 01-3 0V3zM4.5 8.5a1.5 1.5 0 013 0v1a1.5 1.5 0 01-3 0v-1zM3 14.5a1.5 1.5 0 010-3h3a1.5 1.5 0 010 3H3z"
        />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'HIGH-RES EXPORT',
    description: 'Cetak karya fotomu tanpa takut pecah! Ekspor ke resolusi tinggi berformat PNG solid atau file dokumen PDF siap print kapan saja.',
    bgColor: 'bg-[#86efac]', // Hijau lime/mint neo-brutalist
    textColor: 'text-[#111111]',
    iconBgColor: 'bg-white',
    iconColor: 'text-[#111111]',
    badgeColor: 'border-[#111111]',
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section id="fitur" className="relative w-full py-24 px-6 md:px-12 lg:px-20 border-t-[3px] border-[#111111] bg-white bg-[radial-gradient(#d1d5db_1.5px,transparent_1.5px)] [background-size:24px_24px] overflow-hidden scroll-mt-6">
      {/* Neo-Brutalist Spinning Badge/Sticker (Hanya terlihat di desktop) */}
      <div className="absolute top-12 right-12 hidden lg:flex items-center justify-center w-28 h-28 bg-[#fde047] border-[3px] border-[#111111] shadow-[5px_5px_0px_0px_#111111] rounded-full rotate-6 animate-pulse select-none z-10">
        <span className="text-center font-black text-[10px] text-[#111111] tracking-wider leading-tight uppercase">
          ⚡ CRAFTED<br />WITH LOVE ⚡<br />
          <span className="text-xs text-[#4f46e5]">PHOTOBOOTH</span>
        </span>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16 md:mb-20 text-left max-w-3xl relative z-10">
          <span className="inline-block bg-[#f9a8d4] text-[#111111] border-[3px] border-[#111111] px-4 py-2 text-xs md:text-sm font-black tracking-widest uppercase shadow-[4px_4px_0px_0px_#111111] mb-6">
            FITUR UTAMA APLIKASI
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-[#111111] tracking-tight uppercase leading-none mb-6">
            KENDALI PENUH DI TANGANMU.
          </h2>
          <div className="h-[3px] w-48 bg-[#111111] mb-6"></div>
          <p className="text-base md:text-lg font-bold text-[#111111]/80 leading-relaxed uppercase">
            Dari jepretan kamera webcam instan hingga penempelan stiker AI bebas background, semua dirancang untuk ngasih vibes photobooth fisik yang retro, jujur, dan rebel!
          </p>
        </div>

        {/* Feature Grid (4 columns on desktop, responsive layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {features.map((feature) => (
            <div
              key={feature.number}
              className={`group relative overflow-hidden p-6 md:p-8 flex flex-col justify-between min-h-[360px] border-[3px] border-[#111111] ${feature.bgColor} ${feature.textColor} shadow-[6px_6px_0px_0px_#111111] hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-[0px_0px_0px_0px_#111111] transition-all duration-200 ease-in-out`}
            >
              {/* Background Big Number */}
              <span className={`absolute top-4 right-6 text-5xl font-black opacity-20 select-none font-mono tracking-tighter`}>
                {feature.number}
              </span>

              {/* Icon Wrapper */}
              <div>
                <div
                  className={`w-14 h-14 border-[3px] border-[#111111] ${feature.iconBgColor} ${feature.iconColor} flex items-center justify-center shadow-[3px_3px_0px_0px_#111111] group-hover:rotate-6 transition-transform duration-200 mb-8`}
                >
                  {feature.icon}
                </div>

                {/* Feature Title */}
                <h3 className="text-xl md:text-2xl font-black tracking-wider uppercase mb-3 leading-tight">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="text-sm font-semibold leading-relaxed opacity-90">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Interactive Tag */}
              <div className="mt-8">
                <span className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest border-b-[2px] ${feature.badgeColor} pb-0.5 cursor-pointer`}>
                  COBA SEKARANG
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    ➔
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
