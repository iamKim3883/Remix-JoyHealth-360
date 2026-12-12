import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RefreshCw, Maximize2, Minimize2, Sparkles, Layers, Eye, Image as ImageIcon } from 'lucide-react';

const ORGAN_REALISTIC_IMAGE_MAP: Record<string, { src: string; caption: string }> = {
  // Circulatory / Heart
  heart: { src: '/images/organs/heart.jpg', caption: 'Giải phẫu 3D Tim, các van tim, tâm thất & hệ mạch vành' },
  cardiac_muscle: { src: '/images/organs/heart.jpg', caption: 'Cơ tim & hệ thống dẫn truyền điện thế' },
  arteries: { src: '/images/organs/heart.jpg', caption: 'Động mạch chủ & các nhánh động mạch lớn' },
  veins: { src: '/images/organs/heart.jpg', caption: 'Tĩnh mạch chủ trên và dưới dẫn máu về tim' },
  capillaries: { src: '/images/organs/heart.jpg', caption: 'Mao mạch & vi tuần hoàn trao đổi chất' },
  blood_components: { src: '/images/organs/heart.jpg', caption: 'Huyết tương, hồng cầu & tiểu cầu' },

  // Nervous / Brain
  brain: { src: '/images/organs/brain.jpg', caption: 'Giải phẫu 3D Não bộ, vỏ não, bán cầu đại não & thân não' },
  cerebrum: { src: '/images/organs/brain.jpg', caption: 'Đại não, vỏ não, rãnh cuộn & thùy não' },
  cerebellum: { src: '/images/organs/brain.jpg', caption: 'Tiểu não điều hòa thăng bằng & vận động' },
  brainstem: { src: '/images/organs/brain.jpg', caption: 'Thân não, cầu não & hành tủy' },
  diencephalon: { src: '/images/organs/brain.jpg', caption: 'Gian não, đồi thị & vùng dưới đồi' },
  hypothalamus: { src: '/images/organs/brain.jpg', caption: 'Vùng dưới đồi & kết nối tuyến yên' },
  spinal_cord: { src: '/images/organs/brain.jpg', caption: 'Tủy sống & các cung phản xạ thần kinh' },
  peripheral_nerves: { src: '/images/organs/brain.jpg', caption: 'Hệ thống dây thần kinh ngoại biên' },
  pineal: { src: '/images/organs/brain.jpg', caption: 'Tuyến tùng & thụ thể nhịp sinh học' },
  pituitary: { src: '/images/organs/brain.jpg', caption: 'Tuyến yên & hệ thống nội tiết thần kinh' },

  // Respiratory / Lungs
  lungs: { src: '/images/organs/lungs.jpg', caption: 'Giải phẫu 3D Phổi, khí quản & mạng lưới phế quản' },
  alveoli: { src: '/images/organs/lungs.jpg', caption: 'Túi phế nang & mao mạch trao đổi O2/CO2' },
  bronchi: { src: '/images/organs/lungs.jpg', caption: 'Phế quản gốc & tiểu phế quản dẫn khí' },
  trachea: { src: '/images/organs/lungs.jpg', caption: 'Khí quản với các vòng sụn hình chữ C' },
  larynx: { src: '/images/organs/lungs.jpg', caption: 'Thanh quản & nếp gấp dây thanh âm' },
  pharynx: { src: '/images/organs/lungs.jpg', caption: 'Họng & ngã tư hầu - phế quản' },
  throat: { src: '/images/organs/lungs.jpg', caption: 'Họng hầu & niêm mạc đường thở' },
  nose: { src: '/images/organs/lungs.jpg', caption: 'Khoang mũi, niêm mạc & xoang hô hấp' },
  smell_nose: { src: '/images/organs/lungs.jpg', caption: 'Cơ quan khứu giác & thụ thể thần kinh ngửi' },

  // Digestive
  stomach: { src: '/images/organs/digestive.jpg', caption: 'Giải phẫu 3D Dạ dày, Gan, Tụy & Ruột non, Ruột già' },
  liver: { src: '/images/organs/digestive.jpg', caption: 'Gan - nhà máy hóa chất & giải độc cơ thể' },
  small_intestine: { src: '/images/organs/digestive.jpg', caption: 'Ruột non & hệ vi nhung mao hấp thu dinh dưỡng' },
  large_intestine: { src: '/images/organs/digestive.jpg', caption: 'Ruột già (Đại tràng) tái hấp thu nước' },
  pancreas: { src: '/images/organs/digestive.jpg', caption: 'Tụy tạng & dịch tụy tiêu hóa' },
  pancreas_endocrine: { src: '/images/organs/digestive.jpg', caption: 'Tiểu đảo tụy tiết Insulin & Glucagon' },
  gallbladder: { src: '/images/organs/digestive.jpg', caption: 'Túi mật dự trữ dịch mật tiêu hóa chất béo' },
  mouth: { src: '/images/organs/digestive.jpg', caption: 'Khoang miệng, răng & tuyến nước bọt' },
  esophagus: { src: '/images/organs/digestive.jpg', caption: 'Thực quản & nhu động co bóp thức ăn' },
  rectum_anus: { src: '/images/organs/digestive.jpg', caption: 'Trực tràng & cơ thắt hậu môn' },
  taste_tongue: { src: '/images/organs/digestive.jpg', caption: 'Lưỡi & các nhú vị giác cảm nhận vị' },

  // Excretory / Kidneys
  kidney: { src: '/images/organs/kidneys.jpg', caption: 'Giải phẫu 3D Cặp Thận, Bể thận, Niệu quản & Bàng quang' },
  nephron: { src: '/images/organs/kidneys.jpg', caption: 'Đơn vị thận (Nephron) & quản cầu lọc máu' },
  adrenal: { src: '/images/organs/kidneys.jpg', caption: 'Tuyến thượng thận tiết hormone cortisol/adrenaline' },
  ureters: { src: '/images/organs/kidneys.jpg', caption: 'Niệu quản dẫn nước tiểu xuống bàng quang' },
  bladder: { src: '/images/organs/kidneys.jpg', caption: 'Bàng quang cơ đàn hồi dự trữ nước tiểu' },
  urethra: { src: '/images/organs/kidneys.jpg', caption: 'Niệu đạo bài xuất nước tiểu' },

  // Locomotor / Skeleton & Muscles
  skeleton: { src: '/images/organs/skeleton.jpg', caption: 'Giải phẫu 3D Khung xương & Hệ cơ người chi tiết' },
  skeleton_bones: { src: '/images/organs/skeleton.jpg', caption: 'Khung xương nâng đỡ & bảo vệ các cơ quan' },
  joint: { src: '/images/organs/skeleton.jpg', caption: 'Khớp xương, sụn khớp & bao hoạt dịch' },
  skeletal_muscle: { src: '/images/organs/skeleton.jpg', caption: 'Hệ cơ vân co giãn tạo chuyển động' },
  smooth_muscle: { src: '/images/organs/skeleton.jpg', caption: 'Cơ trơn cấu tạo thành nội tạng' },
  touch_skin: { src: '/images/organs/skeleton.jpg', caption: 'Da, lớp biểu bì & mạng lưới thụ thể xúc giác' },

  // Sensory / Vision
  eye: { src: '/images/organs/eye.jpg', caption: 'Giải phẫu 3D Cầu mắt, Giác mạc, Thủy tinh thể & Võng mạc' },
  ear: { src: '/images/organs/eye.jpg', caption: 'Cơ quan giác quan & tiếp nhận sóng âm' },

  // Endocrine & Reproductive
  thyroid: { src: '/images/organs/endocrine.jpg', caption: 'Giải phẫu 3D Tuyến giáp, Tuyến cận giáp & trục điều hòa hormone' },
  gonads: { src: '/images/organs/endocrine.jpg', caption: 'Tuyến sinh dục nội tiết & các hormone sinh học tuổi dậy thì 3D' },
  testes: { src: '/images/organs/reproductive.jpg', caption: 'Cơ quan sinh dục & sinh sản học đường 3D chuẩn xác' },
  ovaries: { src: '/images/organs/reproductive.jpg', caption: 'Buồng trứng, nang trứng & chu kỳ nội tiết sinh học 3D' },
  uterus: { src: '/images/organs/reproductive.jpg', caption: 'Tử cung & giải phẫu hệ cơ quan sinh sản 3D chi tiết' },
  vagina: { src: '/images/organs/reproductive.jpg', caption: 'Cấu trúc cơ quan sinh dục nữ & sinh học tuổi dậy thì 3D' },
  fallopian_tubes: { src: '/images/organs/reproductive.jpg', caption: 'Ống dẫn trứng (vòi Falop) & cơ chế thụ tinh sinh học 3D' },
  male_ducts: { src: '/images/organs/reproductive.jpg', caption: 'Ống dẫn tinh & hệ thống tuyến sinh sản nam giới 3D' },
  penis: { src: '/images/organs/reproductive.jpg', caption: 'Cấu tạo giải phẫu cơ quan sinh dục & sinh sản nam 3D' }
};

interface OrganIllustrationViewerProps {
  illustrationType: string;
  organName: string;
  color?: string;
  accentColor?: string;
  category?: string;
}

export const OrganIllustrationViewer: React.FC<OrganIllustrationViewerProps> = ({
  illustrationType,
  organName,
  color = '#38bdf8',
  accentColor = '#0284c7',
  category
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [displayMode, setDisplayMode] = useState<'realistic' | 'diagram'>('realistic');
  const [activeLayer, setActiveLayer] = useState<'all' | 'structure' | 'vessels'>('all');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoom(1);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  // Render high fidelity, medical-styled SVG vector art for each organ type
  const renderSVG = () => {
    switch (illustrationType) {
      // 1. SKELETON
      case 'skeleton':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="boneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <filter id="boneGlow">
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#38bdf8" floodOpacity="0.4" />
              </filter>
            </defs>
            {/* Skull */}
            <circle cx="200" cy="50" r="28" fill="url(#boneGrad)" stroke="#38bdf8" strokeWidth="2.5" filter="url(#boneGlow)" />
            <path d="M190 70 L210 70 L206 82 L194 82 Z" fill="#94a3b8" />
            <ellipse cx="192" cy="46" rx="5" ry="6" fill="#0f172a" />
            <ellipse cx="208" cy="46" rx="5" ry="6" fill="#0f172a" />
            <path d="M200 52 L198 60 L202 60 Z" fill="#334155" />
            {/* Cervical Spine */}
            <line x1="200" y1="82" x2="200" y2="105" stroke="#f1f5f9" strokeWidth="6" strokeDasharray="3 2" />
            {/* Clavicles */}
            <path d="M200 100 C170 95 140 105 130 110" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M200 100 C230 95 260 105 270 110" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Sternum & Ribcage */}
            <rect x="197" y="105" width="6" height="50" rx="3" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="1.5" />
            {[-1, 1].map((dir, i) => (
              <g key={i}>
                <path d={`M200 115 C${200 + dir * 55} 115 ${200 + dir * 55} 145 200 145`} stroke="#e2e8f0" strokeWidth="3" fill="none" />
                <path d={`M200 125 C${200 + dir * 65} 125 ${200 + dir * 65} 160 200 160`} stroke="#e2e8f0" strokeWidth="3" fill="none" />
                <path d={`M200 135 C${200 + dir * 60} 135 ${200 + dir * 60} 170 200 170`} stroke="#e2e8f0" strokeWidth="3" fill="none" />
                <path d={`M200 145 C${200 + dir * 50} 145 ${200 + dir * 50} 180 195 180`} stroke="#cbd5e1" strokeWidth="2.5" fill="none" />
              </g>
            ))}
            {/* Spine Column */}
            <line x1="200" y1="155" x2="200" y2="215" stroke="#cbd5e1" strokeWidth="7" strokeDasharray="4 2" />
            {/* Pelvis */}
            <path d="M165 210 C150 200 145 220 155 240 C170 260 200 250 200 235 C200 250 230 260 245 240 C255 220 250 200 235 210 Z" fill="url(#boneGrad)" stroke="#38bdf8" strokeWidth="2" />
            {/* Arms */}
            <line x1="130" y1="110" x2="115" y2="165" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
            <circle cx="115" cy="165" r="4" fill="#38bdf8" />
            <line x1="115" y1="165" x2="105" y2="225" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
            <circle cx="105" cy="225" r="4" fill="#cbd5e1" />
            <line x1="270" y1="110" x2="285" y2="165" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
            <circle cx="285" cy="165" r="4" fill="#38bdf8" />
            <line x1="285" y1="165" x2="295" y2="225" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
            <circle cx="295" cy="225" r="4" fill="#cbd5e1" />
            {/* Legs */}
            <circle cx="175" cy="245" r="5" fill="#38bdf8" />
            <line x1="175" y1="245" x2="170" y2="315" stroke="#f1f5f9" strokeWidth="6" strokeLinecap="round" />
            <circle cx="170" cy="315" r="5" fill="#38bdf8" />
            <line x1="170" y1="315" x2="165" y2="380" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
            <circle cx="225" cy="245" r="5" fill="#38bdf8" />
            <line x1="225" y1="245" x2="230" y2="315" stroke="#f1f5f9" strokeWidth="6" strokeLinecap="round" />
            <circle cx="230" cy="315" r="5" fill="#38bdf8" />
            <line x1="230" y1="315" x2="235" y2="380" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );

      // 2. JOINTS
      case 'joint':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="boneUpper" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            {/* Upper Bone (Femur) */}
            <path d="M175 40 L225 40 L225 140 C225 155 245 165 245 180 C245 195 215 200 200 200 C185 200 155 195 155 180 C155 165 175 155 175 140 Z" fill="url(#boneUpper)" stroke="#94a3b8" strokeWidth="3" />
            {/* Cartilage Upper */}
            <path d="M157 185 C170 198 230 198 243 185" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Synovial Capsule & Fluid Cavity */}
            <ellipse cx="200" cy="205" rx="55" ry="12" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 2" />
            {/* Meniscus / Joint Space */}
            <path d="M152 205 Q200 215 248 205" stroke="#06b6d4" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Lower Cartilage */}
            <path d="M158 225 C170 212 230 212 242 225" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Lower Bone (Tibia) */}
            <path d="M155 230 C155 215 185 210 200 210 C215 210 245 215 245 230 C245 245 225 255 225 270 L225 360 L175 360 L175 270 C175 255 155 245 155 230 Z" fill="url(#boneUpper)" stroke="#94a3b8" strokeWidth="3" />
            {/* Collateral Ligaments */}
            <path d="M155 150 C140 190 140 220 155 260" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M245 150 C260 190 260 220 245 260" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" />
            {/* Labels overlay */}
            <text x="70" y="205" fill="#f59e0b" fontSize="12" fontWeight="bold">Dây chằng</text>
            <line x1="130" y1="202" x2="145" y2="202" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="270" y="200" fill="#38bdf8" fontSize="12" fontWeight="bold">Sụn khớp & Dịch</text>
            <line x1="250" y1="202" x2="265" y2="202" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        );

      // 3. SKELETAL MUSCLE
      case 'skeletal_muscle':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="muscleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#f87171" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
            {/* Tendon Left */}
            <path d="M40 200 C70 190 100 185 130 180 L130 220 C100 215 70 210 40 200 Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            <text x="45" y="175" fill="#94a3b8" fontSize="11" fontWeight="bold">Gân bám xương</text>
            {/* Belly of Muscle */}
            <path d="M130 180 C180 140 220 140 270 180 L270 220 C220 260 180 260 130 220 Z" fill="url(#muscleGrad)" stroke="#b91c1c" strokeWidth="3" />
            {/* Striations (Vân ngang) */}
            {[150, 170, 190, 210, 230, 250].map((x, idx) => (
              <line key={idx} x1={x} y1="165" x2={x} y2="235" stroke="#fecaca" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.8" />
            ))}
            {/* Tendon Right */}
            <path d="M270 180 C300 185 330 190 360 200 C330 210 300 215 270 220 Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            {/* Cross Section Cutout showing fascicles */}
            <ellipse cx="270" cy="200" rx="15" ry="30" fill="#991b1b" stroke="#fca5a5" strokeWidth="2" />
            <circle cx="270" cy="190" r="4" fill="#fca5a5" />
            <circle cx="270" cy="200" r="4" fill="#fca5a5" />
            <circle cx="270" cy="210" r="4" fill="#fca5a5" />
            <text x="170" y="285" fill="#f87171" fontSize="13" fontWeight="bold">Bó sợi cơ có vân ngang</text>
          </svg>
        );

      // 4. SMOOTH MUSCLE
      case 'smooth_muscle':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Spindle Shaped Cells */}
            {[
              { x: 120, y: 120, rot: 15 },
              { x: 230, y: 130, rot: -10 },
              { x: 160, y: 190, rot: 5 },
              { x: 260, y: 210, rot: 20 },
              { x: 120, y: 260, rot: -15 },
              { x: 220, y: 280, rot: 10 }
            ].map((c, i) => (
              <g key={i} transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}>
                <path d="M-90 0 C-40 -25 40 -25 90 0 C40 25 -40 25 -90 0 Z" fill="#f59e0b" fillOpacity="0.45" stroke="#d97706" strokeWidth="2.5" />
                {/* Nucleus */}
                <ellipse cx="0" cy="0" rx="16" ry="7" fill="#78350f" />
              </g>
            ))}
            <text x="80" y="360" fill="#f59e0b" fontSize="13" fontWeight="bold">Tế bào cơ trơn hình thoi (Đơn nhân, không vân)</text>
          </svg>
        );

      // 5. CARDIAC MUSCLE
      case 'cardiac_muscle':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <path d="M60 140 L340 140 L340 180 L250 180 L200 220 L340 220 L340 260 L60 260 L60 220 L150 220 L200 180 L60 180 Z" fill="#e11d48" fillOpacity="0.4" stroke="#be123c" strokeWidth="3" />
            {/* Intercalated Discs (Đĩa cài) */}
            {[100, 170, 240, 300].map((x, i) => (
              <line key={i} x1={x} y1="138" x2={x} y2="182" stroke="#fda4af" strokeWidth="4" />
            ))}
            {[100, 160, 230, 290].map((x, i) => (
              <line key={i} x1={x} y1="218" x2={x} y2="262" stroke="#fda4af" strokeWidth="4" />
            ))}
            {/* Nuclei */}
            <ellipse cx="130" cy="160" rx="12" ry="7" fill="#881337" />
            <ellipse cx="270" cy="160" rx="12" ry="7" fill="#881337" />
            <ellipse cx="120" cy="240" rx="12" ry="7" fill="#881337" />
            <ellipse cx="260" cy="240" rx="12" ry="7" fill="#881337" />
            <text x="85" y="310" fill="#fda4af" fontSize="13" fontWeight="bold">Sợi cơ tim phân nhánh đan xen với Đĩa cài</text>
          </svg>
        );

      // 6. MOUTH
      case 'mouth':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Lips */}
            <ellipse cx="200" cy="200" rx="130" ry="85" fill="#e11d48" stroke="#be123c" strokeWidth="4" />
            <ellipse cx="200" cy="200" rx="105" ry="60" fill="#450a0a" />
            {/* Upper Teeth */}
            <path d="M120 165 Q200 180 280 165 L280 155 Q200 165 120 155 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Tongue */}
            <path d="M140 215 C140 180 260 180 260 215 C260 240 200 245 140 215 Z" fill="#fb7185" stroke="#f43f5e" strokeWidth="2" />
            {/* Uvula */}
            <path d="M195 165 C195 185 205 185 205 165 Z" fill="#e11d48" />
            <text x="120" y="325" fill="#f43f5e" fontSize="13" fontWeight="bold">Răng • Lưỡi • Tuyến nước bọt</text>
          </svg>
        );

      // 7. STOMACH
      case 'stomach':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="stomGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="100%" stopColor="#ea580c" />
              </linearGradient>
            </defs>
            {/* Esophagus tube */}
            <path d="M170 50 L170 110 L205 110 L205 50 Z" fill="#c2410c" />
            {/* Stomach J Shape */}
            <path d="M170 110 C100 110 70 160 70 230 C70 320 140 350 230 350 C310 350 340 300 340 250 C340 220 300 190 260 190 C220 190 200 150 205 110 Z" fill="url(#stomGrad)" stroke="#fdba74" strokeWidth="4" />
            {/* Rugae Folds */}
            <path d="M120 200 Q150 240 130 280 M160 190 Q190 250 170 310 M200 210 Q240 260 230 320" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
            {/* Duodenum */}
            <path d="M340 250 C360 250 370 280 350 300 L320 310" stroke="#f59e0b" strokeWidth="12" fill="none" strokeLinecap="round" />
            <text x="130" y="380" fill="#fed7aa" fontSize="13" fontWeight="bold">Dạ dày chữ J • Dịch vị Axit & Pepsin</text>
          </svg>
        );

      // 8. SMALL INTESTINE
      case 'small_intestine':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Looping Intestinal coils */}
            <path d="M120 100 C280 90 280 140 130 140 C100 160 100 190 290 180 C300 210 110 210 110 240 C110 270 290 260 290 290 C280 320 140 310 150 340" fill="none" stroke="#f59e0b" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M120 100 C280 90 280 140 130 140 C100 160 100 190 290 180 C300 210 110 210 110 240 C110 270 290 260 290 290 C280 320 140 310 150 340" fill="none" stroke="#fef08a" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
            {/* Villi Inset */}
            <g transform="translate(40, 260)">
              <rect width="90" height="90" rx="16" fill="#1e293b" stroke="#eab308" strokeWidth="2" />
              <path d="M15 75 C15 50 25 50 25 75 C25 40 35 40 35 75 C35 30 45 30 45 75 C45 40 55 40 55 75 C55 50 65 50 65 75" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" />
              <text x="18" y="22" fill="#facc15" fontSize="10" fontWeight="bold">Nhung mao</text>
            </g>
          </svg>
        );

      // 9. LIVER & GALLBLADDER
      case 'liver':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Liver Lobes */}
            <path d="M80 180 C80 110 160 100 280 110 C340 115 350 160 330 200 C300 250 200 270 120 260 C80 255 80 210 80 180 Z" fill="#991b1b" stroke="#ef4444" strokeWidth="3" />
            {/* Gallbladder underneath */}
            <ellipse cx="220" cy="265" rx="22" ry="38" fill="#16a34a" stroke="#4ade80" strokeWidth="3" transform="rotate(-25 220 265)" />
            {/* Bile Ducts */}
            <path d="M225 240 L240 285 L260 320" stroke="#86efac" strokeWidth="4" fill="none" strokeLinecap="round" />
            <text x="100" y="350" fill="#fca5a5" fontSize="13" fontWeight="bold">Gan (Sản xuất mật) • Túi mật (Dự trữ mật)</text>
          </svg>
        );

      // 10. RESPIRATORY: LUNGS & ALVEOLI
      case 'lungs':
      case 'bronchi':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Trachea */}
            <path d="M190 40 L190 120 L210 120 L210 40 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
            {[60, 80, 100].map((y, i) => (
              <line key={i} x1="190" y1={y} x2="210" y2={y} stroke="#bae6fd" strokeWidth="2" />
            ))}
            {/* Bronchi division */}
            <path d="M190 120 L140 170 M210 120 L260 170" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
            {/* Right Lung (3 lobes) */}
            <path d="M140 140 C110 130 60 160 60 220 C60 300 110 330 160 320 C170 270 170 190 140 140 Z" fill="#06b6d4" fillOpacity="0.6" stroke="#22d3ee" strokeWidth="3" />
            {/* Left Lung (2 lobes) */}
            <path d="M260 140 C290 130 340 160 340 220 C340 300 290 330 240 320 C230 290 230 240 260 140 Z" fill="#06b6d4" fillOpacity="0.6" stroke="#22d3ee" strokeWidth="3" />
            {/* Tree Branching inside */}
            <path d="M140 170 L110 200 M140 170 L130 240 M130 240 L100 270 M260 170 L290 200 M260 170 L270 240 M270 240 L300 270" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
            <text x="100" y="370" fill="#67e8f9" fontSize="13" fontWeight="bold">Phổi phải (3 thùy) • Phổi trái (2 thùy)</text>
          </svg>
        );

      // 11. ALVEOLI
      case 'alveoli':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Cluster of Alveolar Sacs */}
            {[
              { cx: 160, cy: 160, r: 35 },
              { cx: 220, cy: 150, r: 40 },
              { cx: 180, cy: 220, r: 45 },
              { cx: 250, cy: 210, r: 38 },
              { cx: 130, cy: 230, r: 32 },
              { cx: 210, cy: 280, r: 36 }
            ].map((s, i) => (
              <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#0891b2" fillOpacity="0.7" stroke="#67e8f9" strokeWidth="3" />
            ))}
            {/* Capillary Mesh overlay */}
            <path d="M100 140 Q170 130 220 180 T300 220" stroke="#ef4444" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M110 250 Q180 270 250 240 T320 180" stroke="#3b82f6" strokeWidth="4" fill="none" strokeLinecap="round" />
            <text x="80" y="360" fill="#67e8f9" fontSize="13" fontWeight="bold">Túi phế nang màng mỏng & Mạng mao mạch O₂ / CO₂</text>
          </svg>
        );

      // 12. CIRCULATORY: HEART
      case 'heart':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
            </defs>
            {/* Vena Cava (Blue) */}
            <path d="M130 40 L130 140 L160 140 L160 40 Z" fill="#2563eb" stroke="#60a5fa" strokeWidth="2" />
            {/* Aorta Arch (Red) */}
            <path d="M180 120 C180 40 260 40 260 120" stroke="#dc2626" strokeWidth="26" fill="none" strokeLinecap="round" />
            <path d="M200 45 L200 25 M225 45 L225 25 M245 55 L255 35" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
            {/* 4 Chambers Muscle Body */}
            <path d="M130 140 C80 160 80 250 200 350 C320 250 320 160 270 140 C230 120 170 120 130 140 Z" fill="url(#heartGrad)" stroke="#fca5a5" strokeWidth="3" />
            {/* Septum Line */}
            <path d="M200 160 L200 340" stroke="#7f1d1d" strokeWidth="6" strokeDasharray="6 4" />
            {/* Valves indicator */}
            <circle cx="165" cy="200" r="10" fill="#3b82f6" fillOpacity="0.8" />
            <text x="160" y="204" fill="#ffffff" fontSize="10" fontWeight="bold">V3</text>
            <circle cx="235" cy="200" r="10" fill="#ef4444" fillOpacity="0.8" />
            <text x="230" y="204" fill="#ffffff" fontSize="10" fontWeight="bold">V2</text>
            <text x="80" y="375" fill="#fca5a5" fontSize="12" fontWeight="bold">4 Ngăn: 2 Tâm nhĩ (trên) & 2 Tâm thất (dưới)</text>
          </svg>
        );

      // 13. BLOOD COMPONENTS
      case 'blood_components':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Red Blood Cells (Biconcave Discs) */}
            {[
              { cx: 120, cy: 120, r: 35 },
              { cx: 180, cy: 200, r: 40 },
              { cx: 100, cy: 260, r: 32 }
            ].map((c, i) => (
              <g key={i}>
                <circle cx={c.cx} cy={c.cy} r={c.r} fill="#dc2626" stroke="#b91c1c" strokeWidth="3" />
                <ellipse cx={c.cx} cy={c.cy} rx={c.r * 0.55} ry={c.r * 0.45} fill="#991b1b" />
              </g>
            ))}
            {/* White Blood Cell */}
            <g transform="translate(260, 140)">
              <circle cx="0" cy="0" r="45" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3" />
              <path d="M-15 -15 C-5 -30 20 -20 15 0 C25 20 0 30 -15 15 C-30 0 -25 -5 -15 -15 Z" fill="#818cf8" />
              <text x="-28" y="60" fill="#93c5fd" fontSize="11" fontWeight="bold">Bạch cầu</text>
            </g>
            {/* Platelets */}
            {[
              { cx: 250, cy: 260 },
              { cx: 280, cy: 280 },
              { cx: 230, cy: 290 }
            ].map((p, i) => (
              <polygon key={i} points={`${p.cx},${p.cy-8} ${p.cx+8},${p.cy-2} ${p.cx+5},${p.cy+8} ${p.cx-6},${p.cy+6}`} fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            ))}
            <text x="70" y="360" fill="#fca5a5" fontSize="12" fontWeight="bold">Hồng cầu (Đĩa lõm) • Bạch cầu • Tiểu cầu</text>
          </svg>
        );

      // 14. EXCRETORY: KIDNEY & NEPHRON
      case 'kidney':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Bean shaped kidney */}
            <path d="M200 60 C120 60 80 140 80 200 C80 270 130 340 200 340 C280 340 310 270 300 240 C270 240 240 220 240 200 C240 180 270 160 300 160 C310 130 280 60 200 60 Z" fill="#b45309" stroke="#f59e0b" strokeWidth="4" />
            {/* Renal Pelvis & Ureter */}
            <path d="M240 180 L290 200 L240 220 Z" fill="#fde047" />
            <path d="M270 205 C290 220 300 280 300 380" stroke="#facc15" strokeWidth="12" fill="none" strokeLinecap="round" />
            {/* Pyramids */}
            {[100, 140, 180, 220, 260].map((y, i) => (
              <polygon key={i} points={`150,${y} 180,${y+15} 150,${y+30}`} fill="#78350f" opacity="0.7" />
            ))}
            <text x="90" y="375" fill="#fde047" fontSize="13" fontWeight="bold">Thận hình hạt đậu • Lọc máu tạo nước tiểu</text>
          </svg>
        );

      // 15. NEPHRON
      case 'nephron':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Bowman's Capsule */}
            <path d="M100 120 C70 120 60 170 90 180 C120 190 140 150 120 120" stroke="#facc15" strokeWidth="5" fill="none" />
            {/* Glomerulus (Capillary Ball) */}
            <circle cx="95" cy="150" r="20" fill="#ef4444" fillOpacity="0.7" stroke="#b91c1c" strokeWidth="3" />
            {/* Proximal Tubule */}
            <path d="M120 175 Q150 140 180 180 T220 160" stroke="#facc15" strokeWidth="6" fill="none" />
            {/* Loop of Henle */}
            <path d="M220 160 L220 300 C220 340 250 340 250 300 L250 170" stroke="#facc15" strokeWidth="5" fill="none" />
            {/* Distal Tubule to Collecting Duct */}
            <path d="M250 170 Q280 140 310 170 L310 340" stroke="#eab308" strokeWidth="7" fill="none" />
            <text x="60" y="375" fill="#fde047" fontSize="12" fontWeight="bold">Cầu thận • Nang Bowman • Ống thận • Quai Henle</text>
          </svg>
        );

      // 16. NERVOUS: BRAIN & SPINAL CORD
      case 'cerebrum':
      case 'cerebellum':
      case 'brainstem':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Cerebrum (Upper Wrinkled Hemisphere) */}
            <path d="M120 220 C80 210 60 160 80 110 C110 50 250 40 300 90 C340 130 340 190 300 230 C270 230 250 220 230 220 C200 220 160 230 120 220 Z" fill="#a855f7" fillOpacity="0.5" stroke="#c084fc" strokeWidth="3.5" />
            {/* Brain Sulci (Wrinkles) */}
            <path d="M110 110 Q160 130 140 170 M160 80 Q200 130 190 190 M230 70 Q250 120 270 170 M100 160 Q180 160 260 150" stroke="#e9d5ff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Cerebellum (Rear bottom) */}
            <path d="M240 230 C270 230 310 250 290 300 C270 320 230 310 220 280 Z" fill="#ec4899" fillOpacity="0.6" stroke="#f472b6" strokeWidth="3" />
            {/* Brainstem & Spinal Cord */}
            <path d="M180 230 L180 360 L210 360 L210 230 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <text x="80" y="380" fill="#e9d5ff" fontSize="12" fontWeight="bold">Đại não (Tư duy) • Tiểu não (Thăng bằng) • Thân não</text>
          </svg>
        );

      // 17. ENDOCRINE: THYROID & ADRENAL
      case 'thyroid':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Trachea Rings Background */}
            <rect x="175" y="60" width="50" height="260" rx="8" fill="#334155" stroke="#64748b" strokeWidth="2" />
            {[100, 140, 180, 220, 260].map((y, i) => (
              <line key={i} x1="175" y1={y} x2="225" y2={y} stroke="#94a3b8" strokeWidth="3" />
            ))}
            {/* Butterfly Thyroid */}
            <path d="M200 200 C150 190 100 140 110 240 C115 280 160 270 190 230 L210 230 C240 270 285 280 290 240 C300 140 250 190 200 200 Z" fill="#a855f7" stroke="#c084fc" strokeWidth="3" />
            {/* 4 Parathyroid dots */}
            <circle cx="130" cy="200" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="135" cy="250" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="270" cy="200" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="265" cy="250" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="100" y="350" fill="#d8b4fe" fontSize="13" fontWeight="bold">Tuyến giáp hình bướm & 4 Tuyến cận giáp</text>
          </svg>
        );

      // 18. REPRODUCTIVE: UTERUS & OVARIES
      case 'uterus':
      case 'ovaries':
      case 'fallopian_tubes':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Uterus Pear Body */}
            <path d="M160 140 C160 110 240 110 240 140 C240 180 220 220 220 270 L180 270 C180 220 160 180 160 140 Z" fill="#ec4899" fillOpacity="0.6" stroke="#f472b6" strokeWidth="3" />
            {/* Fallopian Tubes */}
            <path d="M160 130 C110 110 90 140 80 160" stroke="#f472b6" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M240 130 C290 110 310 140 320 160" stroke="#f472b6" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Fimbriae */}
            <path d="M75 160 L65 170 M80 165 L75 175 M85 160 L85 175" stroke="#f472b6" strokeWidth="3" />
            <path d="M325 160 L335 170 M320 165 L325 175 M315 160 L315 175" stroke="#f472b6" strokeWidth="3" />
            {/* Ovaries */}
            <ellipse cx="65" cy="180" rx="16" ry="12" fill="#fb7185" stroke="#fda4af" strokeWidth="2" />
            <ellipse cx="335" cy="180" rx="16" ry="12" fill="#fb7185" stroke="#fda4af" strokeWidth="2" />
            {/* Cervix / Vagina */}
            <rect x="185" y="270" width="30" height="60" rx="4" fill="#be185d" stroke="#f472b6" strokeWidth="2" />
            <text x="110" y="360" fill="#fbcfe8" fontSize="13" fontWeight="bold">Tử cung • Vòi trứng • 2 Buồng trứng</text>
          </svg>
        );

      // 19. MALE REPRODUCTIVE: TESTES
      case 'testes':
      case 'male_ducts':
      case 'penis':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Testis Egg Shape */}
            <ellipse cx="160" cy="250" rx="35" ry="45" fill="#3b82f6" fillOpacity="0.6" stroke="#60a5fa" strokeWidth="3" />
            {/* Epididymis Cap */}
            <path d="M130 220 C140 195 185 200 190 230 C195 260 185 290 170 295" stroke="#93c5fd" strokeWidth="7" fill="none" strokeLinecap="round" />
            {/* Vas Deferens tube */}
            <path d="M170 295 C210 295 240 240 240 140 C240 110 220 90 200 90" stroke="#60a5fa" strokeWidth="4" fill="none" strokeDasharray="5 3" />
            <text x="100" y="340" fill="#93c5fd" fontSize="13" fontWeight="bold">Tinh hoàn (Sản xuất tinh trùng & Testosterone)</text>
          </svg>
        );

      // 20. SENSES: EYE (VISION)
      case 'eye':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Eyeball outer sclera */}
            <circle cx="200" cy="200" r="100" fill="#f8fafc" stroke="#38bdf8" strokeWidth="4" />
            {/* Cornea bulge */}
            <path d="M105 170 C90 190 90 210 105 230" stroke="#0ea5e9" strokeWidth="8" strokeLinecap="round" fill="none" />
            {/* Iris & Pupil */}
            <circle cx="150" cy="200" r="45" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
            <circle cx="150" cy="200" r="22" fill="#0f172a" />
            <circle cx="142" cy="192" r="6" fill="#ffffff" />
            {/* Lens behind pupil */}
            <ellipse cx="170" cy="200" rx="10" ry="32" fill="#bae6fd" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="2" />
            {/* Retina back lining */}
            <path d="M220 120 C275 145 275 255 220 280" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Optic Nerve */}
            <path d="M290 190 L360 180 L360 220 L290 210 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="2" />
            <text x="90" y="340" fill="#7dd3fc" fontSize="13" fontWeight="bold">Mắt (Thị giác) • Tiếp nhận kích thích Ánh sáng</text>
          </svg>
        );

      // 21. SENSES: EAR (HEARING)
      case 'ear':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Outer Ear Pinna */}
            <path d="M100 120 C140 80 170 100 160 170 C150 230 110 250 120 290 C125 310 105 310 95 280 C80 230 70 150 100 120 Z" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="4" />
            {/* Ear Canal */}
            <path d="M130 190 L210 190" stroke="#d97706" strokeWidth="12" strokeLinecap="round" />
            {/* Tympanic Membrane (Eardrum) */}
            <line x1="210" y1="175" x2="210" y2="205" stroke="#ef4444" strokeWidth="4" />
            {/* Ossicles (3 bones) */}
            <path d="M210 190 L230 180 L245 190" stroke="#f8fafc" strokeWidth="3" fill="none" />
            {/* Cochlea (Ốc tai hình vỏ ốc) */}
            <path d="M270 190 C290 170 320 180 320 200 C320 220 280 230 260 205 C250 190 260 170 280 175" stroke="#06b6d4" strokeWidth="7" fill="none" strokeLinecap="round" />
            <text x="85" y="350" fill="#fde68a" fontSize="13" fontWeight="bold">Tai (Thính giác) • Tiếp nhận kích thích Sóng âm</text>
          </svg>
        );

      // 22. SENSES: NOSE (SMELL)
      case 'smell_nose':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Nasal Profile */}
            <path d="M120 80 L130 170 L90 230 L150 240 L180 230 C240 230 270 180 260 120" stroke="#ec4899" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Olfactory Bulb & Nerves */}
            <ellipse cx="200" cy="110" rx="35" ry="12" fill="#f43f5e" stroke="#fda4af" strokeWidth="2" />
            {[180, 195, 210, 225].map((x, i) => (
              <line key={i} x1={x} y1="122" x2={x} y2="155" stroke="#fbcfe8" strokeWidth="2.5" strokeDasharray="3 2" />
            ))}
            {/* Odor molecules dots in air */}
            {[
              { cx: 90, cy: 260 },
              { cx: 110, cy: 250 },
              { cx: 130, cy: 210 },
              { cx: 160, cy: 190 },
              { cx: 190, cy: 170 }
            ].map((d, i) => (
              <circle key={i} cx={d.cx} cy={d.cy} r="4" fill="#a855f7" className="animate-pulse" />
            ))}
            <text x="60" y="340" fill="#fbcfe8" fontSize="12" fontWeight="bold">Khứu giác (Mũi) • Kích thích Phân tử hóa chất không khí</text>
          </svg>
        );

      // 23. SENSES: TASTE (TONGUE)
      case 'taste_tongue':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Tongue body */}
            <path d="M140 100 C100 160 100 240 150 300 C180 330 220 330 250 300 C300 240 300 160 260 100 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="4" />
            {/* Median sulcus line */}
            <path d="M200 120 L200 280" stroke="#9f1239" strokeWidth="2.5" strokeDasharray="6 4" />
            {/* 5 Taste Zones Pins */}
            <circle cx="200" cy="295" r="7" fill="#facc15" />
            <text x="185" y="315" fill="#facc15" fontSize="10" fontWeight="bold">Ngọt</text>
            <circle cx="140" cy="260" r="7" fill="#38bdf8" />
            <circle cx="260" cy="260" r="7" fill="#38bdf8" />
            <text x="130" y="280" fill="#38bdf8" fontSize="10" fontWeight="bold">Mặn</text>
            <circle cx="130" cy="200" r="7" fill="#4ade80" />
            <circle cx="270" cy="200" r="7" fill="#4ade80" />
            <text x="120" y="220" fill="#4ade80" fontSize="10" fontWeight="bold">Chua</text>
            <circle cx="200" cy="150" r="7" fill="#c084fc" />
            <text x="185" y="140" fill="#c084fc" fontSize="10" fontWeight="bold">Đắng</text>
            <text x="60" y="365" fill="#fecdd3" fontSize="12" fontWeight="bold">Vị giác (Lưỡi) • 5 vị: Ngọt, Mặn, Chua, Đắng, Umami</text>
          </svg>
        );

      // 24. SENSES: TOUCH (SKIN)
      case 'touch_skin':
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Epidermis Layer */}
            <rect x="60" y="100" width="280" height="40" rx="4" fill="#fda4af" stroke="#f43f5e" strokeWidth="2" />
            <text x="70" y="125" fill="#881337" fontSize="11" fontWeight="bold">Biểu bì (Epidermis)</text>
            {/* Dermis Layer */}
            <rect x="60" y="140" width="280" height="110" fill="#fb7185" fillOpacity="0.4" stroke="#f43f5e" strokeWidth="2" />
            <text x="70" y="165" fill="#ffe4e6" fontSize="11" fontWeight="bold">Trung bì (Dermis)</text>
            {/* Subcutaneous Layer */}
            <rect x="60" y="250" width="280" height="70" rx="4" fill="#fde047" fillOpacity="0.4" stroke="#ca8a04" strokeWidth="2" />
            <text x="70" y="275" fill="#ca8a04" fontSize="11" fontWeight="bold">Hạ bì (Mỡ & Mạch máu)</text>
            {/* Tactile Receptors */}
            {/* Meissner (light touch) */}
            <ellipse cx="140" cy="150" rx="8" ry="12" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.5" />
            <text x="125" y="140" fill="#38bdf8" fontSize="9">Chạm</text>
            {/* Pacinian (deep pressure) */}
            <ellipse cx="240" cy="220" rx="16" ry="10" fill="#a855f7" stroke="#7e22ce" strokeWidth="1.5" />
            <text x="220" y="210" fill="#d8b4fe" fontSize="9">Áp lực</text>
            {/* Free nerve endings (Pain & Temp) */}
            <path d="M190 240 L190 130 L180 115 M190 130 L200 115" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            <text x="180" y="100" fill="#ef4444" fontSize="9">Đau / Nhiệt</text>
            <text x="60" y="355" fill="#a7f3d0" fontSize="12" fontWeight="bold">Xúc giác (Da) • Chạm, Áp lực, Nhiệt độ, Cảm giác đau</text>
          </svg>
        );

      // DEFAULT FALLBACK
      default:
        return (
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            <circle cx="200" cy="200" r="110" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="4" />
            <circle cx="200" cy="200" r="60" fill={accentColor} fillOpacity="0.5" />
            <text x="145" y="206" fill="#ffffff" fontSize="18" fontWeight="bold">GIẢI PHẪU</text>
            <text x="130" y="235" fill="#94a3b8" fontSize="12">{organName}</text>
          </svg>
        );
    }
  };

  const realisticData = ORGAN_REALISTIC_IMAGE_MAP[illustrationType] || ORGAN_REALISTIC_IMAGE_MAP['heart'];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[340px] sm:h-[400px] rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-750 flex items-center justify-center overflow-hidden group shadow-inner"
    >
      {/* Background Grid Lines & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div
        className="absolute w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none transition-transform duration-700 group-hover:scale-125"
        style={{ backgroundColor: color }}
      />

      {/* Top Floating Badge & View Mode Switcher */}
      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 z-10">
        <div className="px-3 py-1 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md flex items-center gap-2 shadow-md">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }} />
          <span className="text-[11px] font-bold text-slate-200 tracking-wide uppercase">
            {organName}
          </span>
          {category && (
            <span className="text-[10px] text-slate-400 font-mono pl-1 border-l border-slate-700">
              {category}
            </span>
          )}
        </div>

        {/* Realistic / Diagram Toggle */}
        <div className="flex items-center bg-slate-900/90 border border-slate-750 rounded-xl p-0.5 shadow-md">
          <button
            type="button"
            onClick={() => setDisplayMode('realistic')}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
              displayMode === 'realistic'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🔬 Ảnh 3D Chân Thật
          </button>
          <button
            type="button"
            onClick={() => setDisplayMode('diagram')}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
              displayMode === 'diagram'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📐 Sơ Đồ Cấu Trúc
          </button>
        </div>
      </div>

      {/* Control Buttons (Zoom, Reset, Fullscreen) */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10 bg-slate-900/80 p-1 rounded-xl border border-slate-800 backdrop-blur-md">
        <button
          onClick={handleZoomIn}
          title="Phóng to"
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleZoomOut}
          title="Thu nhỏ"
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={handleResetZoom}
          title="Khôi phục gốc"
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
          className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border-l border-slate-750 pl-2"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Main Visual Display (Realistic 3D Image or Vector Diagram) */}
      {displayMode === 'realistic' && realisticData ? (
        <div
          className="w-full h-full max-w-[340px] max-h-[340px] flex flex-col items-center justify-center transition-transform duration-200 select-none p-3 pt-12"
          style={{ transform: `scale(${zoom})` }}
        >
          <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl bg-slate-900 w-full group/img">
            <img
              src={realisticData.src}
              alt={organName}
              className="w-full h-[220px] sm:h-[240px] object-cover rounded-2xl transition-transform duration-500 group-hover/img:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-2 left-2 right-2 text-center p-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-emerald-500/30">
              <span className="text-[10px] font-bold text-emerald-300 line-clamp-1">
                ✨ {realisticData.caption}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="w-full h-full max-w-[360px] max-h-[360px] flex items-center justify-center transition-transform duration-200 select-none p-4"
          style={{ transform: `scale(${zoom})` }}
        >
          {renderSVG()}
        </div>
      )}

      {/* Bottom Hint Footer */}
      <div className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-400 bg-slate-950/70 px-2 py-0.5 rounded-md backdrop-blur-sm pointer-events-none">
        {displayMode === 'realistic' ? 'Ảnh 3D Y Khoa Chân Thật' : 'Sơ đồ 2D giải phẫu'} • Tỉ lệ: {Math.round(zoom * 100)}%
      </div>
    </div>
  );
};
