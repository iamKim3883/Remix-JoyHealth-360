import React from 'react';

interface SystemThumbnailMiniIllustrationProps {
  systemId: string;
  className?: string;
}

export const SystemThumbnailMiniIllustration: React.FC<SystemThumbnailMiniIllustrationProps> = ({
  systemId,
  className = 'w-full h-32'
}) => {
  switch (systemId) {
    // 1. Hệ Vận Động (Bộ Xương & Khớp)
    case 'locomotor':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          <defs>
            <linearGradient id="skelMiniGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="22" r="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="96" cy="20" rx="2" ry="2.5" fill="#38bdf8" />
          <ellipse cx="104" cy="20" rx="2" ry="2.5" fill="#38bdf8" />
          <line x1="100" y1="36" x2="100" y2="70" stroke="#bae6fd" strokeWidth="4" strokeDasharray="3 2" />
          <line x1="75" y1="42" x2="125" y2="42" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          {/* Ribs */}
          <path d="M100 48 C85 48 85 58 100 58" stroke="#38bdf8" strokeWidth="2" fill="none" />
          <path d="M100 48 C115 48 115 58 100 58" stroke="#38bdf8" strokeWidth="2" fill="none" />
          <path d="M100 56 C82 56 82 68 100 68" stroke="#38bdf8" strokeWidth="2" fill="none" />
          <path d="M100 56 C118 56 118 68 100 68" stroke="#38bdf8" strokeWidth="2" fill="none" />
          {/* Pelvis */}
          <path d="M88 72 C80 68 80 80 100 82 C120 80 120 68 112 72 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Arms & Legs */}
          <line x1="75" y1="42" x2="65" y2="75" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          <line x1="125" y1="42" x2="135" y2="75" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          <line x1="90" y1="82" x2="82" y2="114" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          <line x1="110" y1="82" x2="118" y2="114" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // 2. Hệ Tiêu Hóa (Dạ dày & Ruột)
    case 'digestive':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          <path d="M100 10 L100 35" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
          {/* Liver */}
          <path d="M78 35 C95 32 105 35 106 48 C106 62 90 68 74 60 C68 50 70 38 78 35 Z" fill="#b45309" stroke="#f59e0b" strokeWidth="1.5" />
          {/* Stomach */}
          <path d="M100 35 C118 32 130 45 128 62 C125 78 110 74 98 68 C92 62 98 48 100 35 Z" fill="#f59e0b" stroke="#fbbf24" strokeWidth="2" />
          {/* Large Intestine frame */}
          <path d="M70 105 L70 78 C70 72 80 70 100 70 C120 70 130 72 130 78 L130 108" stroke="#a855f7" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8" />
          {/* Small Intestine coils */}
          <path d="M82 82 Q115 85 85 94 Q115 98 90 106" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    // 3. Hệ Hô Hấp (Phổi & Khí quản)
    case 'respiratory':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Trachea */}
          <line x1="100" y1="12" x2="100" y2="42" stroke="#bae6fd" strokeWidth="6" strokeDasharray="2 1.5" />
          {/* Bronchi */}
          <path d="M100 42 L80 58" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          <path d="M100 42 L120 58" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
          {/* Right Lung (3 lobes) */}
          <path d="M80 32 C70 32 55 45 52 68 C50 90 56 108 80 110 C88 110 90 90 88 68 C88 45 85 32 80 32 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          {/* Left Lung (2 lobes) */}
          <path d="M120 32 C125 32 142 45 145 68 C148 90 142 108 120 110 C112 110 110 90 112 75 C108 70 108 60 112 50 C112 40 115 32 120 32 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
          {/* Diaphragm line */}
          <path d="M48 114 Q100 98 152 114" stroke="#f43f5e" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    // 4. Hệ Tuần Hoàn (Trái Tim & Mạch Máu)
    case 'circulatory':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Aortic Arch & Vena Cava */}
          <path d="M100 40 C100 22 112 16 118 25 L118 38" stroke="#ef4444" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M92 20 L92 42" stroke="#0284c7" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Heart body */}
          <path d="M100 42 C85 22 68 40 82 62 L100 80 L118 62 C132 40 115 22 100 42 Z" fill="#dc2626" stroke="#f87171" strokeWidth="2" />
          {/* Arteries red branches */}
          <path d="M118 25 L150 18 M118 25 L160 38" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" />
          {/* Veins blue branches */}
          <path d="M92 20 L50 18 M92 20 L40 38" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
          {/* Bottom pulse wave */}
          <path d="M40 100 L75 100 L85 88 L95 112 L105 92 L115 104 L125 100 L160 100" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    // 5. Hệ Bài Tiết (Thận & Bàng quang)
    case 'excretory':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Blood vessels trunk */}
          <line x1="95" y1="15" x2="95" y2="85" stroke="#0284c7" strokeWidth="4" />
          <line x1="105" y1="15" x2="105" y2="85" stroke="#ef4444" strokeWidth="4" />
          {/* Right Kidney (Left on drawing) */}
          <path d="M75 35 C62 35 55 45 58 60 C60 70 70 74 76 68 C80 64 80 45 75 35 Z" fill="#991b1b" stroke="#f87171" strokeWidth="1.5" />
          {/* Left Kidney (Right on drawing) */}
          <path d="M125 30 C138 30 145 40 142 55 C140 65 130 69 124 63 C120 59 120 40 125 30 Z" fill="#991b1b" stroke="#f87171" strokeWidth="1.5" />
          {/* Ureters */}
          <path d="M75 68 C78 85 88 95 94 102" stroke="#fbbf24" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M125 63 C122 80 112 95 106 102" stroke="#fbbf24" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Bladder */}
          <ellipse cx="100" cy="105" rx="14" ry="10" fill="#eab308" stroke="#fde047" strokeWidth="1.5" />
        </svg>
      );

    // 6. Hệ Thần Kinh (Não & Tủy sống)
    case 'nervous':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Cerebrum */}
          <ellipse cx="100" cy="30" rx="24" ry="18" fill="#7e22ce" stroke="#c084fc" strokeWidth="2" />
          <path d="M88 22 Q100 34 112 22 Q96 38 104 42" stroke="#e9d5ff" strokeWidth="1.5" fill="none" />
          {/* Cerebellum */}
          <ellipse cx="86" cy="45" rx="10" ry="7" fill="#6b21a8" stroke="#c084fc" strokeWidth="1" />
          {/* Spinal cord */}
          <line x1="100" y1="46" x2="100" y2="114" stroke="#fbbf24" strokeWidth="4.5" strokeLinecap="round" />
          {/* Nerve impulses */}
          <g stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round">
            <line x1="100" y1="58" x2="68" y2="66" />
            <line x1="100" y1="58" x2="132" y2="66" />
            <line x1="100" y1="74" x2="62" y2="82" />
            <line x1="100" y1="74" x2="138" y2="82" />
            <line x1="100" y1="90" x2="65" y2="98" />
            <line x1="100" y1="90" x2="135" y2="98" />
            <line x1="100" y1="106" x2="75" y2="114" />
            <line x1="100" y1="106" x2="125" y2="114" />
          </g>
        </svg>
      );

    // 7. Hệ Nội Tiết (Các Tuyến Nội Tiết)
    case 'endocrine':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Pituitary gland */}
          <circle cx="100" cy="20" r="5" fill="#f43f5e" stroke="#fda4af" strokeWidth="1.5" />
          {/* Thyroid butterfly */}
          <path d="M94 40 C88 36 85 46 90 52 C95 56 98 50 100 48 C102 50 105 56 110 52 C115 46 112 36 106 40 Z" fill="#ec4899" stroke="#fbcfe8" strokeWidth="1.2" />
          {/* Adrenals on kidneys */}
          <path d="M76 74 L84 66 L90 74 Z" fill="#f59e0b" stroke="#fef08a" strokeWidth="1" />
          <path d="M124 74 L116 66 L110 74 Z" fill="#f59e0b" stroke="#fef08a" strokeWidth="1" />
          <ellipse cx="83" cy="80" rx="9" ry="6" fill="#7f1d1d" opacity="0.6" />
          <ellipse cx="117" cy="80" rx="9" ry="6" fill="#7f1d1d" opacity="0.6" />
          {/* Pancreas */}
          <ellipse cx="100" cy="94" rx="16" ry="5" fill="#10b981" stroke="#86efac" strokeWidth="1" />
          {/* Gonads */}
          <circle cx="90" cy="112" r="5" fill="#ec4899" />
          <circle cx="110" cy="112" r="5" fill="#ec4899" />
        </svg>
      );

    // 8. Hệ Sinh Dục (Cơ Quan Sinh Sản)
    case 'reproductive':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Female Uterus & Ovaries */}
          <g>
            <path d="M100 45 C86 35 78 45 84 60 L94 85 L106 85 L116 60 C122 45 114 35 100 45 Z" fill="#be185d" stroke="#f472b6" strokeWidth="1.5" />
            <path d="M84 48 C70 32 55 42 52 52" stroke="#f472b6" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M116 48 C130 32 145 42 148 52" stroke="#f472b6" strokeWidth="2" fill="none" strokeLinecap="round" />
            <ellipse cx="52" cy="56" rx="6" ry="8" fill="#fb7185" stroke="#f43f5e" strokeWidth="1" />
            <ellipse cx="148" cy="56" rx="6" ry="8" fill="#fb7185" stroke="#f43f5e" strokeWidth="1" />
          </g>
          {/* DNA / Fertility sparkles */}
          <circle cx="100" cy="102" r="3" fill="#38bdf8" />
          <circle cx="85" cy="105" r="2" fill="#ec4899" />
          <circle cx="115" cy="105" r="2" fill="#38bdf8" />
        </svg>
      );

    // 9. Các Giác Quan (Mắt, Tai, Mũi, Lưỡi, Da)
    case 'senses':
      return (
        <svg viewBox="0 0 200 120" className={className}>
          {/* Center Eye */}
          <ellipse cx="100" cy="55" rx="25" ry="15" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="100" cy="55" r="8" fill="#0284c7" />
          <circle cx="100" cy="55" r="4" fill="#0f172a" />
          <circle cx="102" cy="53" r="1.5" fill="#ffffff" />
          {/* Ear on Right */}
          <path d="M152 42 C162 42 165 52 158 60 C154 64 156 70 150 70" stroke="#f59e0b" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Nose on Left */}
          <path d="M48 44 L44 60 C42 66 52 66 50 60" stroke="#10b981" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Tongue at bottom */}
          <path d="M92 92 C92 84 108 84 108 92 C108 106 92 106 92 92 Z" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.2" />
          {/* Hand fingertip touch */}
          <circle cx="100" cy="20" r="8" fill="#eab308" fillOpacity="0.3" stroke="#fde047" strokeWidth="1.5" />
          <circle cx="100" cy="20" r="3" fill="#eab308" />
        </svg>
      );

    default:
      return null;
  }
};
