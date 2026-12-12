import React, { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Maximize2,
  Minimize2,
  MapPin,
  Sparkles,
  Layers,
  Eye,
  Info,
  AlertCircle,
  FileText
} from 'lucide-react';

interface Anatomy2DDiagramProps {
  organId: string;
  organName: string;
  color: string;
  glowColor: string;
  parts: { name: string; desc: string }[];
  isPathological?: boolean;
  diseaseName?: string;
  diseaseDesc?: string;
}

export const Anatomy2DDiagram: React.FC<Anatomy2DDiagramProps> = ({
  organId,
  organName,
  color,
  glowColor,
  parts,
  isPathological = false,
  diseaseName,
  diseaseDesc
}) => {
  const [viewMode, setViewMode] = useState<'external' | 'cutaway'>('external');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showPins, setShowPins] = useState<boolean>(true);
  const [selectedPart, setSelectedPart] = useState<{ name: string; desc: string } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2.2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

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

  // Render Detailed High-Precision SVG Anatomical Diagrams for 2D View
  const renderOrganSVG = () => {
    switch (organId) {
      // 1. DẠ DÀY (STOMACH 2D DIAGRAM)
      case 'stomach':
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px] drop-shadow-2xl">
            <defs>
              <linearGradient id="stomachGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isPathological ? "#9f1239" : "#e11d48"} />
                <stop offset="100%" stopColor={isPathological ? "#881337" : "#be123c"} />
              </linearGradient>
              <linearGradient id="mucosaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#9f1239" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Esophagus (Thực quản) */}
            <path d="M210 30 L210 90 L245 90 L245 30 Z" fill="#991b1b" stroke="#334155" strokeWidth="2" />
            <path d="M218 30 L218 90 M237 30 L237 90" stroke="#fecdd3" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Main Stomach Curved J-Shape Body */}
            <path
              d="M210 90 C140 90 100 140 100 210 C100 300 170 340 260 340 C340 340 380 290 380 240 C380 210 340 180 300 180 C260 180 230 140 245 90 Z"
              fill="url(#stomachGrad)"
              stroke="#fb7185"
              strokeWidth="3"
            />

            {/* Fundus Dome (Đáy vị) */}
            <path d="M180 100 C150 100 110 130 110 180 C150 150 180 130 220 120 Z" fill="#f43f5e" opacity="0.8" />

            {/* Duodenum Outlet (Tá tràng) */}
            <path d="M350 240 Q400 240 420 280 T400 330" fill="none" stroke="#f59e0b" strokeWidth="24" strokeLinecap="round" />
            <path d="M350 240 Q400 240 420 280 T400 330" fill="none" stroke="#fbbf24" strokeWidth="16" strokeLinecap="round" />

            {/* Arterial & Venous Vascular Arcades (Mạch máu vị) */}
            <path d="M120 180 Q100 250 180 320 T330 310" fill="none" stroke="#ef4444" strokeWidth="3" />
            <path d="M130 190 Q115 250 190 310 T320 300" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
            {/* Vascular Branches */}
            <line x1="120" y1="210" x2="145" y2="215" stroke="#ef4444" strokeWidth="2" />
            <line x1="130" y1="250" x2="160" y2="252" stroke="#ef4444" strokeWidth="2" />
            <line x1="170" y1="290" x2="195" y2="270" stroke="#ef4444" strokeWidth="2" />

            {/* CUTAWAY VIEW: Gastric Rugae Internal Folds */}
            {viewMode === 'cutaway' && (
              <g id="internal_rugae" opacity="0.95">
                <path
                  d="M140 200 C160 210 150 250 180 260 C210 270 230 250 250 290"
                  fill="none"
                  stroke="#fda4af"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M170 170 C190 190 180 220 210 240 C240 260 260 230 290 270"
                  fill="none"
                  stroke="#fda4af"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M200 140 C220 160 220 200 250 210 C270 220 280 200 320 230"
                  fill="none"
                  stroke="#fda4af"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Pyloric Sphincter Valve Ring */}
                <circle cx="340" cy="235" r="14" fill="none" stroke="#facc15" strokeWidth="6" />
              </g>
            )}

            {/* PATHOLOGICAL DISEASE VIEW: Gastric Ulcer Erosion */}
            {isPathological && (
              <g id="ulcer_pathology" filter="url(#glow)">
                <circle cx="210" cy="250" r="22" fill="#450a0a" stroke="#f43f5e" strokeWidth="4" />
                <circle cx="210" cy="250" r="14" fill="#881337" stroke="#facc15" strokeWidth="2" />
                <path d="M195 250 Q210 240 225 250" stroke="#ef4444" strokeWidth="3" fill="none" />
                <text x="210" y="290" textAnchor="middle" fill="#fecdd3" fontSize="11" fontWeight="bold">
                  Ổ Loét Niêm Mạc Hoại Tử
                </text>
              </g>
            )}
          </svg>
        );

      // 2. TRÁI TIM (HEART 2D DIAGRAM)
      case 'heart':
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px] drop-shadow-2xl">
            <defs>
              <linearGradient id="myoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
            </defs>

            {/* Superior & Inferior Vena Cava (Tĩnh mạch chủ) */}
            <path d="M310 40 L310 160 M310 260 L310 360" stroke="#1d4ed8" strokeWidth="28" strokeLinecap="round" />

            {/* Aorta Arch (Quai Động mạch chủ) */}
            <path d="M220 180 C200 60 300 40 320 100 L320 160" fill="none" stroke="#ef4444" strokeWidth="30" strokeLinecap="round" />
            {/* 3 Carotid Branches */}
            <line x1="235" y1="68" x2="235" y2="30" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
            <line x1="255" y1="60" x2="255" y2="28" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />
            <line x1="275" y1="62" x2="280" y2="30" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" />

            {/* Pulmonary Trunk (Thân Động mạch phổi) */}
            <path d="M260 170 C240 120 160 110 140 120" fill="none" stroke="#2563eb" strokeWidth="22" strokeLinecap="round" />

            {/* Heart Muscle Body (Thắt & Mỏm tim) */}
            <path
              d="M170 160 C110 180 110 270 230 360 C360 280 370 180 310 160 C280 140 210 140 170 160 Z"
              fill="url(#myoGrad)"
              stroke="#fca5a5"
              strokeWidth="3"
            />

            {/* Coronary Arteries (Động mạch vành LAD & RCA) */}
            <path d="M230 160 Q210 230 180 310" fill="none" stroke="#facc15" strokeWidth="4" />
            <path d="M230 160 Q270 220 290 280" fill="none" stroke="#ef4444" strokeWidth="4" />

            {/* CUTAWAY VIEW: 4 Chambers & Valves */}
            {viewMode === 'cutaway' && (
              <g id="heart_chambers">
                {/* Right Atrium & Ventricle */}
                <path d="M280 180 Q320 200 310 250 T250 320" fill="none" stroke="#1e3a8a" strokeWidth="18" opacity="0.8" />
                {/* Left Ventricle Thick Muscle Wall */}
                <path d="M180 190 Q150 240 220 330" fill="none" stroke="#9f1239" strokeWidth="26" opacity="0.9" />
                {/* Interventricular Septum (Vách liên thất) */}
                <path d="M240 170 L235 340" stroke="#881337" strokeWidth="16" />
                {/* Mitral & Tricuspid Valves */}
                <ellipse cx="200" cy="210" rx="14" ry="5" fill="#bfdbfe" />
                <ellipse cx="280" cy="210" rx="14" ry="5" fill="#bfdbfe" />
              </g>
            )}

            {/* PATHOLOGICAL DISEASE VIEW: Atherosclerotic Plaque Blockage */}
            {isPathological && (
              <g id="cad_pathology">
                <circle cx="215" cy="225" r="14" fill="#ca8a04" stroke="#fef08a" strokeWidth="3" />
                <path d="M190 270 Q220 280 230 330" fill="none" stroke="#450a0a" strokeWidth="20" opacity="0.8" />
                <text x="215" y="255" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="bold">
                  Mảng Xơ Vữa & Tắc Mạch
                </text>
              </g>
            )}
          </svg>
        );

      // 3. BỘ NÃO (BRAIN 2D DIAGRAM)
      case 'brain':
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px] drop-shadow-2xl">
            {/* Frontal Lobe (Thùy trán) */}
            <path d="M120 220 Q110 120 230 100 Q320 90 380 150 Q400 220 360 260 Q300 270 230 250 Q140 250 120 220 Z" fill="#9333ea" opacity="0.85" stroke="#e9d5ff" strokeWidth="2" />
            
            {/* Parietal & Occipital Lobes */}
            <path d="M230 100 Q340 90 390 170 Q410 230 370 260 Q320 250 250 240 Z" fill="#c084fc" opacity="0.8" />

            {/* Cerebellum (Tiểu não) */}
            <path d="M330 260 Q400 270 380 330 Q320 350 290 310 Z" fill="#e11d48" stroke="#fda4af" strokeWidth="2" />
            {/* Folia Stripes */}
            <path d="M310 290 Q350 280 370 310 M315 305 Q350 295 365 325" stroke="#fecdd3" strokeWidth="2" fill="none" />

            {/* Brainstem (Thân nào) */}
            <path d="M260 250 L280 250 L275 360 L245 360 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />

            {/* Gyri & Sulci Ridges */}
            <g stroke="#581c87" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M150 180 C180 150 200 210 230 170 C260 140 290 200 330 160" />
              <path d="M140 210 C170 190 210 230 250 190 C290 170 310 220 350 200" />
              <path d="M180 130 C220 120 240 160 280 130 C320 110 350 150 370 140" />
            </g>

            {/* PATHOLOGICAL VIEW: Stroke Ischemia Area */}
            {isPathological && (
              <g id="stroke_area">
                <circle cx="180" cy="180" r="35" fill="#450a0a" opacity="0.85" stroke="#f43f5e" strokeWidth="3" />
                <text x="180" y="185" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="bold">
                  Ổ Hoại Tử Nhồi Máu
                </text>
              </g>
            )}
          </svg>
        );

      // 4. HAI LÁ PHỔI (LUNGS 2D DIAGRAM)
      case 'lungs':
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px] drop-shadow-2xl">
            {/* Trachea & Cartilage Rings */}
            <path d="M230 40 L270 40 L270 170 L230 170 Z" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
            {[60, 80, 100, 120, 140, 160].map((y) => (
              <line key={y} x1="230" y1={y} x2="270" y2={y} stroke="#1d4ed8" strokeWidth="3" />
            ))}

            {/* Main Bronchi */}
            <path d="M230 170 L140 220 M270 170 L360 220" stroke="#bfdbfe" strokeWidth="14" strokeLinecap="round" />

            {/* Right Lung (3 Lobes) */}
            <path
              d="M270 170 C340 160 410 200 410 300 C410 350 360 360 300 350 C270 340 260 280 270 170 Z"
              fill={isPathological ? "#be123c" : "#0284c7"}
              opacity="0.85"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Right Lung Fissures */}
            <line x1="290" y1="220" x2="400" y2="240" stroke="#e0f2fe" strokeWidth="2.5" />
            <line x1="300" y1="270" x2="380" y2="310" stroke="#e0f2fe" strokeWidth="2.5" />

            {/* Left Lung (2 Lobes & Cardiac Notch) */}
            <path
              d="M230 170 C160 160 90 200 90 300 C90 350 140 360 200 350 C220 300 200 240 230 170 Z"
              fill={isPathological ? "#be123c" : "#0284c7"}
              opacity="0.85"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Left Oblique Fissure */}
            <line x1="110" y1="240" x2="190" y2="320" stroke="#e0f2fe" strokeWidth="2.5" />

            {/* Bronchial Tree Branching in Cutaway View */}
            {viewMode === 'cutaway' && (
              <g stroke="#f0f9ff" strokeWidth="2.5" fill="none">
                <path d="M140 220 Q120 250 110 290 M140 220 Q160 260 150 310" />
                <path d="M360 220 Q380 250 390 290 M360 220 Q340 260 340 310" />
              </g>
            )}

            {/* ASTHMA PATHOLOGY VIEW: Bronchospasm & Mucus */}
            {isPathological && (
              <g id="asthma_spasm">
                <circle cx="140" cy="220" r="16" fill="#ca8a04" stroke="#fef08a" strokeWidth="3" />
                <text x="140" y="250" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="bold">
                  Co Thắt & Nhầy Bít
                </text>
              </g>
            )}
          </svg>
        );

      // 5. ĐÔI THẬN (KIDNEYS 2D DIAGRAM)
      case 'kidneys':
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px] drop-shadow-2xl">
            {/* Kidney Bean Parenchyma */}
            <path
              d="M180 80 C110 80 100 200 120 300 C140 370 260 370 280 300 C290 260 230 220 230 180 C230 130 250 80 180 80 Z"
              fill="#9f1239"
              stroke="#fda4af"
              strokeWidth="3"
            />

            {/* Renal Artery & Vein */}
            <path d="M230 170 L380 150" stroke="#ef4444" strokeWidth="18" strokeLinecap="round" />
            <path d="M230 200 L380 190" stroke="#1d4ed8" strokeWidth="18" strokeLinecap="round" />

            {/* Ureter (Niệu quản) */}
            <path d="M220 220 Q240 300 260 380" fill="none" stroke="#facc15" strokeWidth="14" strokeLinecap="round" />

            {/* Renal Pyramids (Tháp thận) & Pelvis in Cutaway Mode */}
            {(viewMode === 'cutaway' || isPathological) && (
              <g id="kidney_internal">
                {/* 6 Triangular Pyramids */}
                <polygon points="160,120 180,150 140,150" fill="#881337" stroke="#f43f5e" strokeWidth="1.5" />
                <polygon points="140,180 170,190 140,210" fill="#881337" stroke="#f43f5e" strokeWidth="1.5" />
                <polygon points="150,240 180,240 160,270" fill="#881337" stroke="#f43f5e" strokeWidth="1.5" />
                <polygon points="180,290 210,280 190,310" fill="#881337" stroke="#f43f5e" strokeWidth="1.5" />

                {/* Renal Pelvis Funnel */}
                <path d="M190 170 Q220 190 220 220 Z" fill="#fef08a" opacity="0.8" />
              </g>
            )}

            {/* KIDNEY STONE PATHOLOGY */}
            {isPathological && (
              <g id="stone_pathology">
                <polygon points="200,200 212,195 218,208 205,215" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                <text x="210" y="235" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="bold">
                  Sỏi Đài Bể Thận
                </text>
              </g>
            )}
          </svg>
        );

      // 6. GAN (LIVER 2D DIAGRAM)
      case 'liver':
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px] drop-shadow-2xl">
            {/* Large Right Lobe & Wedge Left Lobe */}
            <path
              d="M120 120 C80 180 80 280 180 320 C280 340 420 260 420 180 C420 120 300 100 220 100 C170 100 140 100 120 120 Z"
              fill={isPathological ? "#ca8a04" : "#854d0e"}
              stroke="#fef08a"
              strokeWidth="3"
            />

            {/* Falciform Ligament Divider */}
            <line x1="250" y1="105" x2="240" y2="310" stroke="#fef08a" strokeWidth="3.5" strokeDasharray="4 2" />

            {/* Gallbladder (Túi mật) */}
            <path d="M210 280 C200 310 220 340 235 320 Q230 290 210 280 Z" fill="#15803d" stroke="#4ade80" strokeWidth="2" />

            {/* Hepatic Portal Triad Vessels */}
            <circle cx="250" cy="240" r="14" fill="#1d4ed8" />
            <circle cx="270" cy="240" r="10" fill="#dc2626" />

            {/* CIRRHOSIS PATHOLOGY NODULES */}
            {isPathological && (
              <g id="cirrhosis_nodules">
                {[
                  [140, 180], [180, 160], [220, 190], [300, 160], [350, 200], [160, 240], [320, 240]
                ].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="12" fill="#854d0e" stroke="#fef08a" strokeWidth="2" />
                ))}
                <text x="250" y="280" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="bold">
                  Nốt Xơ Hóa Nhu Mô Gan
                </text>
              </g>
            )}
          </svg>
        );

      // Default Generic Organ Diagram
      default:
        return (
          <svg viewBox="0 0 500 400" className="w-full h-full max-h-[380px]">
            <ellipse cx="250" cy="200" rx="140" ry="100" fill={color} opacity="0.8" stroke="#ffffff" strokeWidth="3" />
            <text x="250" y="205" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">
              {organName} - Minh Họa Giải Phẫu
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-3xl overflow-hidden bg-slate-950 border ${
        isPathological ? 'border-rose-800/60 shadow-rose-950/40' : 'border-slate-800 shadow-slate-950/60'
      } shadow-2xl transition-all group select-none`}
    >
      {/* TOP BAR OVERLAY: Mode Indicators & Badges */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 backdrop-blur-md flex items-center gap-2 shadow-lg">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: isPathological ? '#f43f5e' : color }}
            />
            <span className="text-xs font-black tracking-wide text-slate-100 uppercase">
              {organName} (MINH HỌA 2D Y KHOA)
            </span>
          </div>

          {/* Educational Source Citation Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md text-[11px] text-slate-300 font-medium">
            <Info className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>Nguồn giải phẫu y khoa (Vinmec / Long Châu / NIH Atlas)</span>
          </div>
        </div>

        {/* View Mode Toggle: External vs Cutaway */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md pointer-events-auto shadow-md">
          <button
            onClick={() => setViewMode('external')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'external'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Hình Thể Ngoài</span>
          </button>
          <button
            onClick={() => setViewMode('cutaway')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'cutaway'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Mặt Cắt Giải Phẫu</span>
          </button>
        </div>
      </div>

      {/* Pathological Disease Warning Banner if active */}
      {isPathological && (
        <div className="absolute top-16 left-4 right-4 z-20 pointer-events-none flex justify-center">
          <div className="px-4 py-2 rounded-2xl bg-rose-950/90 border border-rose-700/80 backdrop-blur-md text-rose-200 text-xs font-bold flex items-center gap-2 shadow-xl animate-bounce">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>Minh họa giải phẫu bệnh lý: {diseaseName || 'Tổn thương mô'}</span>
          </div>
        </div>
      )}

      {/* 2D CANVAS / SVG CONTAINER WITH ZOOM & PAN */}
      <div className="w-full h-[400px] sm:h-[440px] flex items-center justify-center p-6 overflow-hidden relative">
        <div
          style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease-out' }}
          className="w-full h-full flex items-center justify-center"
        >
          {renderOrganSVG()}
        </div>

        {/* INTERACTIVE PINS ON ANATOMICAL PARTS */}
        {showPins && parts.length > 0 && (
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div className="relative w-full h-full max-w-lg max-h-[380px] mx-auto">
              {parts.map((part, idx) => {
                const angles = [0.4, 2.1, 3.6, 5.0];
                const angle = angles[idx % angles.length];
                const radius = 100 + (idx % 2) * 25;
                const left = 50 + (Math.cos(angle) * radius) / 4;
                const top = 50 + (Math.sin(angle) * radius) / 4;

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedPart(part)}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="absolute pointer-events-auto -translate-x-1/2 -translate-y-1/2 group"
                  >
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-6 h-6 rounded-full bg-emerald-400/30 animate-ping" />
                      <div className="w-7 h-7 rounded-full bg-slate-900 border-2 border-emerald-400 text-emerald-300 font-bold text-[10px] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        {idx + 1}
                      </div>
                    </div>

                    {/* Tooltip on Hover */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-9 hidden group-hover:block w-48 p-2.5 rounded-xl bg-slate-900/95 border border-slate-700 text-left text-xs z-30 shadow-2xl pointer-events-none">
                      <p className="font-bold text-emerald-400 mb-0.5">{part.name}</p>
                      <p className="text-[11px] text-slate-300 leading-tight">{part.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* SELECTED PART DETAIL CARD MODAL OVERLAY */}
      {selectedPart && (
        <div className="absolute bottom-20 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-30 p-4 rounded-2xl bg-slate-900/95 border border-emerald-500/50 backdrop-blur-xl shadow-2xl space-y-1.5 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Chi Tiết Giải Phẫu Cấu Trúc
            </span>
            <button
              onClick={() => setSelectedPart(null)}
              className="text-slate-400 hover:text-slate-100 text-xs font-bold px-2 py-0.5 rounded-lg bg-slate-800"
            >
              Đóng ✕
            </button>
          </div>
          <h4 className="font-bold text-sm text-slate-100">{selectedPart.name}</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{selectedPart.desc}</p>
        </div>
      )}

      {/* BIOLOGICAL MATERIAL LEGEND BAR */}
      <div className="px-4 py-2 bg-slate-900/90 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-slate-300">
        <span className="text-slate-400 font-bold">Chú thích mô giải phẫu:</span>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
          <span>Mô cơ / Niêm mạc</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
          <span>Động mạch</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
          <span>Tĩnh mạch</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-300" />
          <span>Sụn / Khí quản</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span>Thần kinh / Mật</span>
        </div>
      </div>

      {/* BOTTOM CONTROL TOOLBAR */}
      <div className="px-4 py-3 bg-slate-900/95 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPins(!showPins)}
            className={`p-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
              showPins
                ? 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Ẩn / Hiện Chú Thích Cấu Trúc"
          >
            <MapPin className="w-4 h-4" />
            <span className="hidden sm:inline">Chú Thích ({parts.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomIn}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Phóng To"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Thu Nhỏ"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Đặt Bằng Mặc Định"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 transition-all"
            title="Toàn Màn Hình"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
