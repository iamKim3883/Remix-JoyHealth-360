import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RefreshCw, Maximize2, Minimize2, Sparkles, Layers, Info, Image as ImageIcon } from 'lucide-react';
import { BodySystemItem } from '../types';

const SYSTEM_REALISTIC_MAP: Record<string, { src: string; caption: string }> = {
  locomotor: { src: '/images/organs/skeleton.jpg', caption: 'Hệ Vận Động: Khung xương & Cơ bắp 3D y khoa chi tiết' },
  circulatory: { src: '/images/organs/heart.jpg', caption: 'Hệ Tuần Hoàn: Trái tim 3D, tâm thất, tâm nhĩ & hệ mạch vành' },
  respiratory: { src: '/images/organs/lungs.jpg', caption: 'Hệ Hô Hấp: Khí quản, 2 lá phổi & cây phế quản 3D chân thực' },
  digestive: { src: '/images/organs/digestive.jpg', caption: 'Hệ Tiêu Hóa: Dạ dày, Gan, Tụy tạng & Ruột non, Ruột già 3D' },
  nervous: { src: '/images/organs/brain.jpg', caption: 'Hệ Thần Kinh: Bán cầu đại não, Thùy trán, Tiểu não & Thân não 3D' },
  excretory: { src: '/images/organs/kidneys.jpg', caption: 'Hệ Bài Tiết: Cặp thận, Bể thận & Bàng quang 3D chi tiết' },
  sensory: { src: '/images/organs/eye.jpg', caption: 'Hệ Giác Quan: Cấu tạo Mắt (Thị giác), Giác mạc, Thủy tinh thể & Võng mạc 3D' },
  endocrine: { src: '/images/organs/endocrine.jpg', caption: 'Hệ Nội Tiết: Tuyến giáp, Tuyến yên, Tuyến thượng thận & Tụy tạng 3D chuẩn xác' },
  reproductive: { src: '/images/organs/reproductive.jpg', caption: 'Hệ Sinh Dục & Sinh Sản: Cấu trúc giải phẫu & nội tiết sinh học tuổi dậy thì 3D' },
};

interface SystemLargeIllustrationProps {
  system: BodySystemItem;
}

export const SystemLargeIllustration: React.FC<SystemLargeIllustrationProps> = ({ system }) => {
  const [zoom, setZoom] = useState<number>(1);
  const [displayMode, setDisplayMode] = useState<'realistic' | 'diagram'>('realistic');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.0));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.75));
  const handleReset = () => setZoom(1);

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

  // Render high fidelity, medical-styled SVG vector art for the entire system
  const renderSystemSVG = () => {
    switch (system.id) {
      // 1. HỆ VẬN ĐỘNG (BỘ XƯƠNG & HỆ CƠ)
      case 'locomotor':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="boneSystemGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
              <linearGradient id="muscleSystemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
            </defs>

            {/* Silhouette outline of human body */}
            <path
              d="M300 40 C280 40 270 55 270 75 C270 95 285 105 285 110 C260 115 220 125 210 170 L195 260 C190 290 205 295 210 275 L225 190 L240 185 L245 280 L230 460 C230 475 255 475 255 460 L275 320 L290 320 L285 460 C285 475 315 475 315 460 L355 320 L370 320 L390 460 C390 475 415 475 415 460 L400 280 L405 185 L420 190 L435 275 C440 295 455 290 450 260 L435 170 C425 125 385 115 360 110 C360 105 375 95 375 75 C375 55 365 40 345 40 Z"
              fill="#0f172a"
              fillOpacity="0.45"
              stroke="#334155"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* Skeleton Side (Left Half) */}
            <g id="skeleton-side">
              {/* Skull */}
              <circle cx="295" cy="70" r="26" fill="url(#boneSystemGrad)" stroke="#38bdf8" strokeWidth="2" />
              <ellipse cx="288" cy="68" rx="4" ry="5" fill="#0f172a" />
              <ellipse cx="302" cy="68" rx="4" ry="5" fill="#0f172a" />
              {/* Cervical Vertebrae */}
              <line x1="300" y1="96" x2="300" y2="115" stroke="#e2e8f0" strokeWidth="7" strokeDasharray="3 2" />
              {/* Clavicle & Shoulder */}
              <path d="M300 115 C260 110 235 120 225 125" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" fill="none" />
              {/* Sternum & Ribs */}
              <rect x="296" y="120" width="8" height="60" rx="4" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
              <path d="M300 130 C265 130 250 155 295 160" stroke="#94a3b8" strokeWidth="3" fill="none" />
              <path d="M300 142 C260 142 245 170 295 175" stroke="#94a3b8" strokeWidth="3" fill="none" />
              <path d="M300 154 C260 154 248 182 295 188" stroke="#94a3b8" strokeWidth="3" fill="none" />
              {/* Spine */}
              <line x1="300" y1="180" x2="300" y2="245" stroke="#f1f5f9" strokeWidth="8" strokeDasharray="4 2" />
              {/* Pelvis */}
              <path d="M265 240 C250 230 245 250 255 270 C270 290 300 280 300 265 Z" fill="url(#boneSystemGrad)" stroke="#38bdf8" strokeWidth="2" />
              {/* Left Arm Bone */}
              <line x1="225" y1="125" x2="210" y2="185" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
              <circle cx="210" cy="185" r="5" fill="#38bdf8" />
              <line x1="210" y1="185" x2="200" y2="250" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
              {/* Left Leg Bones */}
              <circle cx="275" cy="275" r="6" fill="#38bdf8" />
              <line x1="275" y1="275" x2="265" y2="360" stroke="#f1f5f9" strokeWidth="7" strokeLinecap="round" />
              <circle cx="265" cy="360" r="6" fill="#0284c7" />
              <line x1="265" y1="360" x2="255" y2="445" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
            </g>

            {/* Muscle Side (Right Half) */}
            <g id="muscle-side">
              {/* Pectoral Muscle */}
              <path d="M305 125 C345 125 365 145 355 170 C340 185 305 180 305 175 Z" fill="url(#muscleSystemGrad)" stroke="#f87171" strokeWidth="1.5" />
              {/* Deltoid & Biceps */}
              <ellipse cx="370" cy="140" rx="14" ry="20" fill="url(#muscleSystemGrad)" stroke="#f87171" />
              <path d="M370 155 C390 175 395 210 380 230 C370 215 365 190 365 170 Z" fill="#dc2626" />
              {/* Abdominal Muscles (6-pack) */}
              <g fill="#b91c1c" stroke="#fca5a5" strokeWidth="1">
                <rect x="306" y="185" width="22" height="15" rx="3" />
                <rect x="306" y="203" width="22" height="15" rx="3" />
                <rect x="306" y="221" width="22" height="15" rx="3" />
              </g>
              {/* Quadriceps (Thigh) */}
              <path d="M320 275 C345 285 355 330 340 370 C330 365 315 320 315 285 Z" fill="url(#muscleSystemGrad)" stroke="#f87171" strokeWidth="1.5" />
              {/* Calf Muscle */}
              <ellipse cx="342" cy="405" rx="12" ry="30" fill="#dc2626" stroke="#fca5a5" />
            </g>

            {/* Hotspots & Labels */}
            <g>
              {/* Head / Skull label */}
              <circle cx="220" cy="65" r="7" fill="#38bdf8" className="animate-ping opacity-75" />
              <circle cx="220" cy="65" r="5" fill="#38bdf8" />
              <line x1="225" y1="65" x2="270" y2="68" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="120" y="70" fill="#38bdf8" fontSize="13" fontWeight="bold">Hộp sọ (~22 xương)</text>

              {/* Lồng ngực */}
              <circle cx="170" cy="150" r="5" fill="#06b6d4" />
              <line x1="175" y1="150" x2="260" y2="150" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="70" y="155" fill="#06b6d4" fontSize="13" fontWeight="bold">Lồng ngực (Bảo vệ tim, phổi)</text>

              {/* Khớp gối */}
              <circle cx="180" cy="360" r="5" fill="#38bdf8" />
              <line x1="185" y1="360" x2="265" y2="360" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="80" y="365" fill="#38bdf8" fontSize="13" fontWeight="bold">Khớp gối & Sụn khớp</text>

              {/* Cơ bắp chủ động */}
              <circle cx="460" cy="160" r="5" fill="#ef4444" />
              <line x1="385" y1="160" x2="455" y2="160" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="470" y="165" fill="#ef4444" fontSize="13" fontWeight="bold">Cơ vân bám xương</text>

              {/* Cơ đùi */}
              <circle cx="450" cy="320" r="5" fill="#f87171" />
              <line x1="345" y1="320" x2="445" y2="320" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="460" y="325" fill="#f87171" fontSize="13" fontWeight="bold">Hơn 600 cơ sinh lực kéo</text>
            </g>
          </svg>
        );

      // 2. HỆ TIÊU HÓA
      case 'digestive':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="liverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>
              <linearGradient id="stomachGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
            {/* Outline of upper body */}
            <path
              d="M300 30 C285 30 275 45 275 65 C275 80 285 90 285 100 C250 110 220 120 210 180 L205 280 C205 320 230 440 230 470 L370 470 C370 440 395 320 395 280 L390 180 C380 120 350 110 315 100 C315 90 325 80 325 65 C325 45 315 30 300 30 Z"
              fill="#0f172a"
              fillOpacity="0.4"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Oral Cavity */}
            <ellipse cx="300" cy="65" rx="14" ry="10" fill="#f43f5e" stroke="#fb7185" strokeWidth="1.5" />
            {/* Esophagus */}
            <path d="M300 75 L300 170" stroke="#fb923c" strokeWidth="8" strokeLinecap="round" />
            {/* Liver (Right side of body, left on drawing) */}
            <path d="M245 170 C280 165 300 170 305 190 C305 225 280 235 235 220 C225 195 230 175 245 170 Z" fill="url(#liverGrad)" stroke="#f59e0b" strokeWidth="2" />
            {/* Gallbladder */}
            <ellipse cx="275" cy="220" rx="9" ry="6" fill="#10b981" stroke="#34d399" strokeWidth="1.5" />
            {/* Stomach */}
            <path d="M300 170 C330 165 355 185 350 225 C345 255 315 250 295 240 C285 230 295 205 300 170 Z" fill="url(#stomachGrad)" stroke="#fbbf24" strokeWidth="2.5" />
            {/* Pancreas (Behind stomach) */}
            <path d="M285 235 C310 230 340 235 345 245 C345 255 315 255 285 245 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" />
            {/* Large Intestine (Frame) */}
            <path d="M240 370 L240 270 C240 255 260 250 300 250 C340 250 360 255 360 270 L360 380 L330 380 L330 420" stroke="#a855f7" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85" />
            {/* Small Intestine (Coils inside) */}
            <g fill="none" stroke="#f97316" strokeWidth="9" strokeLinecap="round">
              <path d="M265 280 Q335 285 270 305 Q335 315 270 330 Q335 345 270 360 Q325 365 310 380" />
            </g>
            {/* Rectum & Anus */}
            <rect x="294" y="420" width="12" height="25" rx="4" fill="#9333ea" stroke="#c084fc" strokeWidth="1.5" />

            {/* Labels */}
            <g>
              <circle cx="160" cy="70" r="5" fill="#fb7185" />
              <line x1="165" y1="70" x2="285" y2="70" stroke="#fb7185" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="60" y="75" fill="#fb7185" fontSize="13" fontWeight="bold">Khoang miệng & Tuyến nước bọt</text>

              <circle cx="170" cy="120" r="5" fill="#fb923c" />
              <line x1="175" y1="120" x2="295" y2="120" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="90" y="125" fill="#fb923c" fontSize="13" fontWeight="bold">Thực quản (~25 cm)</text>

              <circle cx="150" cy="195" r="5" fill="#f59e0b" />
              <line x1="155" y1="195" x2="245" y2="195" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="35" y="200" fill="#f59e0b" fontSize="13" fontWeight="bold">Gan & Túi mật (Tiết mật)</text>

              <circle cx="440" cy="205" r="5" fill="#fbbf24" />
              <line x1="350" y1="205" x2="435" y2="205" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="210" fill="#fbbf24" fontSize="13" fontWeight="bold">Dạ dày (Nhào trộn & Axit HCl)</text>

              <circle cx="440" cy="315" r="5" fill="#f97316" />
              <line x1="335" y1="315" x2="435" y2="315" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="320" fill="#f97316" fontSize="13" fontWeight="bold">Ruột non (Dài 6-7m, Hấp thụ 90%)</text>

              <circle cx="150" cy="330" r="5" fill="#a855f7" />
              <line x1="155" y1="330" x2="240" y2="330" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="30" y="335" fill="#a855f7" fontSize="13" fontWeight="bold">Ruột già (Hấp thụ nước, tạo phân)</text>
            </g>
          </svg>
        );

      // 3. HỆ HÔ HẤP
      case 'respiratory':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="lungLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>
              <linearGradient id="lungRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>
            </defs>
            {/* Outline Chest */}
            <path
              d="M300 40 C280 40 270 60 270 85 L260 110 C220 120 190 140 180 200 L180 320 C180 360 200 400 300 410 C400 400 420 360 420 320 L420 200 C410 140 380 120 340 110 L330 85 C330 60 320 40 300 40 Z"
              fill="#0f172a"
              fillOpacity="0.4"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Nose & Larynx */}
            <path d="M295 60 L305 60 L300 80 Z" fill="#38bdf8" />
            <rect x="292" y="90" width="16" height="20" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
            {/* Trachea (Cartilage rings) */}
            <line x1="300" y1="110" x2="300" y2="180" stroke="#bae6fd" strokeWidth="12" strokeDasharray="3 2" />
            {/* Carina / Bifurcation */}
            <path d="M300 180 L260 220" stroke="#7dd3fc" strokeWidth="8" strokeLinecap="round" />
            <path d="M300 180 L340 220" stroke="#7dd3fc" strokeWidth="8" strokeLinecap="round" />
            {/* Right Lung (3 lobes) - Left in image */}
            <path d="M260 160 C240 160 210 185 205 240 C200 290 210 330 260 340 C275 340 280 300 275 240 C275 190 270 160 260 160 Z" fill="url(#lungRight)" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Left Lung (2 lobes, cardiac notch) - Right in image */}
            <path d="M340 160 C350 160 380 185 385 240 C390 290 380 330 340 340 C325 340 320 300 325 270 C315 260 315 240 325 220 C325 190 330 160 340 160 Z" fill="url(#lungLeft)" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Bronchial Tree branches */}
            <g stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7">
              <path d="M260 220 L235 245 M260 220 L245 280 M245 280 L230 305" />
              <path d="M340 220 L365 245 M340 220 L355 280 M355 280 L370 305" />
            </g>
            {/* Diaphragm Muscle Dome */}
            <path d="M190 360 Q300 320 410 360" stroke="#f43f5e" strokeWidth="7" fill="none" strokeLinecap="round" />

            {/* Labels */}
            <g>
              <circle cx="170" cy="70" r="5" fill="#38bdf8" />
              <line x1="175" y1="70" x2="290" y2="70" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="40" y="75" fill="#38bdf8" fontSize="13" fontWeight="bold">Mũi & Thanh quản (Phát âm)</text>

              <circle cx="160" cy="140" r="5" fill="#7dd3fc" />
              <line x1="165" y1="140" x2="294" y2="140" stroke="#7dd3fc" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="50" y="145" fill="#7dd3fc" fontSize="13" fontWeight="bold">Khí quản (Vòng sụn chữ C)</text>

              <circle cx="150" cy="240" r="5" fill="#38bdf8" />
              <line x1="155" y1="240" x2="225" y2="240" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="30" y="245" fill="#38bdf8" fontSize="13" fontWeight="bold">Phổi phải (3 thùy)</text>

              <circle cx="440" cy="240" r="5" fill="#38bdf8" />
              <line x1="365" y1="240" x2="435" y2="240" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="245" fill="#38bdf8" fontSize="13" fontWeight="bold">Phổi trái (2 thùy, có hố tim)</text>

              <circle cx="440" cy="300" r="5" fill="#06b6d4" />
              <line x1="360" y1="300" x2="435" y2="300" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="305" fill="#06b6d4" fontSize="13" fontWeight="bold">~300-500 triệu phế nang (Trao đổi khí)</text>

              <circle cx="160" cy="370" r="5" fill="#f43f5e" />
              <line x1="165" y1="370" x2="245" y2="355" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="50" y="375" fill="#f43f5e" fontSize="13" fontWeight="bold">Cơ hoành (Cơ hô hấp chính)</text>
            </g>
          </svg>
        );

      // 4. HỆ TUẦN HOÀN
      case 'circulatory':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="heartBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
            </defs>
            {/* Outline Body */}
            <path
              d="M300 30 C285 30 275 45 275 65 C275 80 285 90 285 100 C250 110 220 120 210 180 L205 280 C205 320 230 440 230 470 L370 470 C370 440 395 320 395 280 L390 180 C380 120 350 110 315 100 C315 90 325 80 325 65 C325 45 315 30 300 30 Z"
              fill="#0f172a"
              fillOpacity="0.4"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Heart 4 Chambers in center */}
            <g id="heart-center">
              <path d="M300 180 C270 140 240 180 270 220 L300 250 L330 220 C360 180 330 140 300 180 Z" fill="url(#heartBodyGrad)" stroke="#fca5a5" strokeWidth="2.5" />
              {/* Chambers divider */}
              <line x1="300" y1="180" x2="300" y2="245" stroke="#fecaca" strokeWidth="2" strokeDasharray="3 2" />
              <line x1="265" y1="205" x2="335" y2="205" stroke="#fecaca" strokeWidth="2" strokeDasharray="3 2" />
            </g>
            {/* Systemic Arteries (Red loops) */}
            <g stroke="#ef4444" strokeWidth="3.5" fill="none" strokeLinecap="round">
              {/* Ascending Aorta */}
              <path d="M300 180 C300 140 320 130 330 145 L330 170" />
              {/* Carotid Arteries to head */}
              <path d="M305 140 L305 60" />
              {/* Subclavian Arteries to arms */}
              <path d="M300 145 C270 140 230 160 215 220" />
              <path d="M330 145 C360 140 370 160 385 220" />
              {/* Descending Aorta */}
              <path d="M308 245 L308 350 L270 450" />
              <path d="M308 350 L345 450" />
            </g>
            {/* Systemic Veins (Blue loops) */}
            <g stroke="#0284c7" strokeWidth="3.5" fill="none" strokeLinecap="round">
              {/* Superior Vena Cava */}
              <path d="M292 60 L292 180" />
              <path d="M292 140 C250 140 220 165 210 220" />
              {/* Inferior Vena Cava */}
              <path d="M292 230 L292 350 L255 450" />
              <path d="M292 350 L330 450" />
            </g>

            {/* Labels */}
            <g>
              <circle cx="440" cy="180" r="5" fill="#ef4444" />
              <line x1="325" y1="180" x2="435" y2="180" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="185" fill="#ef4444" fontSize="13" fontWeight="bold">Trái tim 4 ngăn (Bơm ~5 lít máu/phút)</text>

              <circle cx="150" cy="140" r="5" fill="#ef4444" />
              <line x1="155" y1="140" x2="295" y2="140" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="40" y="145" fill="#ef4444" fontSize="13" fontWeight="bold">Động mạch chủ (Máu giàu O2)</text>

              <circle cx="150" cy="270" r="5" fill="#0284c7" />
              <line x1="155" y1="270" x2="292" y2="270" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="40" y="275" fill="#0284c7" fontSize="13" fontWeight="bold">Tĩnh mạch chủ (Máu giàu CO2)</text>

              <circle cx="440" cy="270" r="5" fill="#f43f5e" />
              <line x1="315" y1="270" x2="435" y2="270" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="275" fill="#f43f5e" fontSize="13" fontWeight="bold">Mao mạch (Nơi trao đổi chất vi mô)</text>

              <circle cx="440" cy="380" r="5" fill="#38bdf8" />
              <line x1="335" y1="380" x2="435" y2="380" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="385" fill="#38bdf8" fontSize="13" fontWeight="bold">2 Vòng tuần hoàn (Lớn & Nhỏ)</text>
            </g>
          </svg>
        );

      // 5. HỆ BÀI TIẾT
      case 'excretory':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="kidneyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
            </defs>
            {/* Outline Torso */}
            <path
              d="M200 80 L400 80 L390 440 C350 460 250 460 210 440 Z"
              fill="#0f172a"
              fillOpacity="0.4"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Aorta & Vena Cava trunk */}
            <line x1="290" y1="80" x2="290" y2="340" stroke="#0284c7" strokeWidth="8" />
            <line x1="310" y1="80" x2="310" y2="340" stroke="#ef4444" strokeWidth="8" />
            {/* Renal Arteries & Veins */}
            <path d="M310 180 L350 190" stroke="#ef4444" strokeWidth="5" />
            <path d="M290 190 L250 200" stroke="#0284c7" strokeWidth="5" />
            <path d="M310 195 L250 200" stroke="#ef4444" strokeWidth="4" />
            <path d="M290 180 L350 190" stroke="#0284c7" strokeWidth="4" />
            {/* Left Kidney (Right in diagram) */}
            <path d="M350 160 C380 160 395 185 390 220 C385 245 365 255 350 240 C340 230 340 180 350 160 Z" fill="url(#kidneyGrad)" stroke="#f87171" strokeWidth="2" />
            {/* Right Kidney (Left in diagram) - Slightly lower */}
            <path d="M250 175 C220 175 205 200 210 235 C215 260 235 270 250 255 C260 245 260 195 250 175 Z" fill="url(#kidneyGrad)" stroke="#f87171" strokeWidth="2" />
            {/* Ureters (2 tubes) */}
            <path d="M245 255 C250 300 270 340 285 380" stroke="#fbbf24" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M355 240 C350 290 330 340 315 380" stroke="#fbbf24" strokeWidth="5" fill="none" strokeLinecap="round" />
            {/* Bladder */}
            <path d="M275 380 C270 360 330 360 325 380 C335 410 265 410 275 380 Z" fill="#eab308" fillOpacity="0.8" stroke="#fef08a" strokeWidth="2.5" />
            {/* Urethra */}
            <line x1="300" y1="410" x2="300" y2="445" stroke="#ca8a04" strokeWidth="6" strokeLinecap="round" />

            {/* Labels */}
            <g>
              <circle cx="140" cy="200" r="5" fill="#f87171" />
              <line x1="145" y1="200" x2="215" y2="200" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="35" y="205" fill="#f87171" fontSize="13" fontWeight="bold">Thận phải (Lọc 180L máu/ngày)</text>

              <circle cx="460" cy="190" r="5" fill="#f87171" />
              <line x1="385" y1="190" x2="455" y2="190" stroke="#f87171" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="470" y="195" fill="#f87171" fontSize="13" fontWeight="bold">Thận trái (Chứa ~1 triệu Nephron)</text>

              <circle cx="140" cy="300" r="5" fill="#fbbf24" />
              <line x1="145" y1="300" x2="255" y2="300" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="35" y="305" fill="#fbbf24" fontSize="13" fontWeight="bold">Niệu quản (Dẫn nước tiểu, ~25cm)</text>

              <circle cx="460" cy="385" r="5" fill="#eab308" />
              <line x1="325" y1="385" x2="455" y2="385" stroke="#eab308" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="470" y="390" fill="#eab308" fontSize="13" fontWeight="bold">Bàng quang (Túi chứa 300-500ml)</text>

              <circle cx="440" cy="430" r="5" fill="#ca8a04" />
              <line x1="305" y1="430" x2="435" y2="430" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="435" fill="#ca8a04" fontSize="13" fontWeight="bold">Niệu đạo (Thải nước tiểu ra ngoài)</text>
            </g>
          </svg>
        );

      // 6. HỆ THẦN KINH
      case 'nervous':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#6b21a8" />
              </linearGradient>
            </defs>
            {/* Outline Body */}
            <path
              d="M300 40 C280 40 270 55 270 75 C270 95 285 105 285 110 C260 115 220 125 210 170 L195 260 C190 290 205 295 210 275 L225 190 L240 185 L245 280 L230 460 C230 475 255 475 255 460 L275 320 L290 320 L285 460 C285 475 315 475 315 460 L355 320 L370 320 L390 460 C390 475 415 475 415 460 L400 280 L405 185 L420 190 L435 275 C440 295 455 290 450 260 L435 170 C425 125 385 115 360 110 C360 105 375 95 375 75 C375 55 365 40 345 40 Z"
              fill="#0f172a"
              fillOpacity="0.4"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* Cerebrum */}
            <ellipse cx="300" cy="70" rx="30" ry="24" fill="url(#brainGrad)" stroke="#c084fc" strokeWidth="2" />
            <path d="M285 60 Q300 75 315 60 Q295 80 305 85" stroke="#f3e8ff" strokeWidth="2" fill="none" />
            {/* Cerebellum */}
            <ellipse cx="282" cy="95" rx="14" ry="10" fill="#7c3aed" stroke="#c084fc" strokeWidth="1.5" />
            {/* Brainstem */}
            <rect x="295" y="90" width="10" height="25" rx="3" fill="#6d28d9" />
            {/* Spinal Cord (Center highway) */}
            <line x1="300" y1="115" x2="300" y2="320" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" />
            {/* 31 pairs of Peripheral Nerves radiating */}
            <g stroke="#38bdf8" strokeWidth="2.5" opacity="0.8" strokeLinecap="round">
              {/* Cervical & Brachial Plexus to arms */}
              <path d="M300 130 C270 135 240 160 215 220 L200 270" />
              <path d="M300 130 C330 135 360 160 385 220 L400 270" />
              {/* Thoracic intercostal nerves */}
              <path d="M300 160 C260 165 240 180 230 190" />
              <path d="M300 160 C340 165 360 180 370 190" />
              <path d="M300 190 C260 195 240 210 235 220" />
              <path d="M300 190 C340 195 360 210 365 220" />
              <path d="M300 220 C260 225 245 240 240 250" />
              <path d="M300 220 C340 225 355 240 360 250" />
              {/* Lumbar & Sacral Plexus to legs (Sciatic Nerve) */}
              <path d="M300 300 C280 320 270 380 260 450" strokeWidth="3" />
              <path d="M300 300 C320 320 330 380 340 450" strokeWidth="3" />
            </g>

            {/* Labels */}
            <g>
              <circle cx="170" cy="70" r="5" fill="#a855f7" />
              <line x1="175" y1="70" x2="275" y2="70" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="70" y="75" fill="#a855f7" fontSize="13" fontWeight="bold">Đại não (Ý thức & Trí nhớ)</text>

              <circle cx="160" cy="105" r="5" fill="#7c3aed" />
              <line x1="165" y1="105" x2="270" y2="100" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="40" y="110" fill="#7c3aed" fontSize="13" fontWeight="bold">Tiểu não (Thăng bằng & Phối hợp)</text>

              <circle cx="440" cy="200" r="5" fill="#fbbf24" />
              <line x1="305" y1="200" x2="435" y2="200" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="205" fill="#fbbf24" fontSize="13" fontWeight="bold">Tủy sống (Dẫn truyền xung & Phản xạ)</text>

              <circle cx="440" cy="280" r="5" fill="#38bdf8" />
              <line x1="375" y1="280" x2="435" y2="280" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="285" fill="#38bdf8" fontSize="13" fontWeight="bold">Thần kinh ngoại biên (31 đôi dây tủy)</text>

              <circle cx="140" cy="380" r="5" fill="#38bdf8" />
              <line x1="145" y1="380" x2="275" y2="380" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="20" y="385" fill="#38bdf8" fontSize="13" fontWeight="bold">Dây thần kinh tọa (Dài nhất cơ thể)</text>
            </g>
          </svg>
        );

      // 7. HỆ NỘI TIẾT
      case 'endocrine':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="endoGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#be185d" />
              </linearGradient>
            </defs>
            {/* Outline */}
            <path
              d="M300 40 C280 40 270 55 270 75 C270 95 285 105 285 110 C260 115 220 125 210 170 L205 280 C205 320 230 440 230 470 L370 470 C370 440 395 320 395 280 L390 170 C380 125 340 115 315 110 C315 105 330 95 330 75 C330 55 320 40 300 40 Z"
              fill="#0f172a"
              fillOpacity="0.4"
              stroke="#334155"
              strokeWidth="2"
            />
            {/* 1. Pituitary Gland (Base of brain) */}
            <circle cx="300" cy="75" r="7" fill="#f43f5e" stroke="#fda4af" strokeWidth="2" className="animate-pulse" />
            {/* 2. Thyroid Gland (Throat) */}
            <path d="M288 120 C280 115 275 130 282 140 C290 145 295 135 300 132 C305 135 310 145 318 140 C325 130 320 115 312 120 Z" fill="#ec4899" stroke="#fbcfe8" strokeWidth="1.5" />
            {/* 3. Thymus Gland (Chest) */}
            <ellipse cx="300" cy="180" rx="12" ry="16" fill="#d946ef" stroke="#f5d0fe" strokeWidth="1.5" />
            {/* 4. Adrenal Glands (On top of kidneys) */}
            <path d="M260 250 L275 235 L285 250 Z" fill="#f59e0b" stroke="#fde68a" strokeWidth="1.5" />
            <path d="M340 250 L325 235 L315 250 Z" fill="#f59e0b" stroke="#fde68a" strokeWidth="1.5" />
            {/* 5. Pancreas (Islets of Langerhans) */}
            <ellipse cx="300" cy="275" rx="28" ry="8" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.5" />
            {/* 6. Gonads (Ovaries / Testes) */}
            <circle cx="280" cy="380" r="10" fill="#ec4899" stroke="#fda4af" strokeWidth="2" />
            <circle cx="320" cy="380" r="10" fill="#ec4899" stroke="#fda4af" strokeWidth="2" />

            {/* Labels */}
            <g>
              <circle cx="170" cy="75" r="5" fill="#f43f5e" />
              <line x1="175" y1="75" x2="290" y2="75" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="30" y="80" fill="#f43f5e" fontSize="13" fontWeight="bold">Tuyến yên (Tuyến nhạc trưởng điều hòa)</text>

              <circle cx="440" cy="130" r="5" fill="#ec4899" />
              <line x1="318" y1="130" x2="435" y2="130" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="135" fill="#ec4899" fontSize="13" fontWeight="bold">Tuyến giáp (Thyroxine trao đổi chất)</text>

              <circle cx="160" cy="245" r="5" fill="#f59e0b" />
              <line x1="165" y1="245" x2="260" y2="245" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="30" y="250" fill="#f59e0b" fontSize="13" fontWeight="bold">Tuyến thượng thận (Adrenaline & Cortisol)</text>

              <circle cx="440" cy="275" r="5" fill="#10b981" />
              <line x1="330" y1="275" x2="435" y2="275" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="280" fill="#10b981" fontSize="13" fontWeight="bold">Tuyến tụy nội tiết (Insulin & Glucagon)</text>

              <circle cx="440" cy="380" r="5" fill="#ec4899" />
              <line x1="335" y1="380" x2="435" y2="380" stroke="#ec4899" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="450" y="385" fill="#ec4899" fontSize="13" fontWeight="bold">Tuyến sinh dục (Testosterone / Estrogen)</text>
            </g>
          </svg>
        );

      // 8. HỆ SINH DỤC
      case 'reproductive':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="femaleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#be185d" />
              </linearGradient>
              <linearGradient id="maleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            {/* Split Screen representation: Female (Left) & Male (Right) */}
            <line x1="300" y1="60" x2="300" y2="440" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />

            {/* Female Reproductive Anatomy (Left side) */}
            <g id="female-side">
              {/* Uterus */}
              <path d="M190 230 C160 210 140 230 155 260 L180 320 L200 320 L225 260 C240 230 220 210 190 230 Z" fill="url(#femaleGrad)" stroke="#f472b6" strokeWidth="2" />
              {/* Fallopian Tubes */}
              <path d="M160 225 C130 190 100 210 95 230" stroke="#f472b6" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M220 225 C250 190 280 210 285 230" stroke="#f472b6" strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* Ovaries */}
              <ellipse cx="95" cy="235" rx="10" ry="14" fill="#fb7185" stroke="#f43f5e" strokeWidth="1.5" />
              <ellipse cx="285" cy="235" rx="10" ry="14" fill="#fb7185" stroke="#f43f5e" strokeWidth="1.5" />
              {/* Vagina */}
              <rect x="182" y="320" width="16" height="40" rx="3" fill="#be185d" stroke="#f472b6" strokeWidth="1.5" />
              <text x="140" y="160" fill="#f472b6" fontSize="15" fontWeight="bold">CƠ QUAN SINH DỤC NỮ</text>
            </g>

            {/* Male Reproductive Anatomy (Right side) */}
            <g id="male-side">
              {/* Bladder reference */}
              <ellipse cx="410" cy="220" rx="25" ry="18" fill="#eab308" fillOpacity="0.3" stroke="#facc15" strokeWidth="1.5" />
              {/* Prostate */}
              <ellipse cx="410" cy="250" rx="16" ry="12" fill="#38bdf8" stroke="#7dd3fc" strokeWidth="1.5" />
              {/* Vas Deferens */}
              <path d="M435 340 C460 280 435 240 410 250" stroke="#38bdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Testes inside Scrotum */}
              <ellipse cx="410" cy="350" rx="22" ry="26" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
              <ellipse cx="410" cy="350" rx="14" ry="18" fill="#bae6fd" />
              {/* Penis shaft */}
              <rect x="375" y="270" width="16" height="50" rx="6" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="360" y="160" fill="#38bdf8" fontSize="15" fontWeight="bold">CƠ QUAN SINH DỤC NAM</text>
            </g>

            {/* Labels */}
            <g>
              <circle cx="50" cy="235" r="5" fill="#f43f5e" />
              <line x1="55" y1="235" x2="85" y2="235" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="10" y="255" fill="#f43f5e" fontSize="12" fontWeight="bold">Buồng trứng (Tạo noãn & Estrogen)</text>

              <circle cx="190" cy="270" r="5" fill="#f472b6" />
              <text x="130" y="290" fill="#f472b6" fontSize="12" fontWeight="bold">Tử cung (Nuôi dưỡng thai)</text>

              <circle cx="510" cy="250" r="5" fill="#38bdf8" />
              <line x1="426" y1="250" x2="505" y2="250" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="470" y="270" fill="#38bdf8" fontSize="12" fontWeight="bold">Tuyến tiền liệt</text>

              <circle cx="510" cy="350" r="5" fill="#0284c7" />
              <line x1="432" y1="350" x2="505" y2="350" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="455" y="370" fill="#0284c7" fontSize="12" fontWeight="bold">Tinh hoàn (Tạo tinh trùng & Testosterone)</text>
            </g>
          </svg>
        );

      // 9. CÁC GIÁC QUAN
      case 'senses':
        return (
          <svg viewBox="0 0 600 500" className="w-full h-full max-h-[460px] drop-shadow-2xl select-none">
            <defs>
              <linearGradient id="senseCenterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#4338ca" />
              </linearGradient>
            </defs>
            {/* Center Brain receiving 5 senses */}
            <g id="center-brain-hub">
              <circle cx="300" cy="250" r="60" fill="url(#senseCenterGrad)" stroke="#a5b4fc" strokeWidth="3" />
              <text x="260" y="245" fill="#ffffff" fontSize="14" fontWeight="bold">Não Bộ</text>
              <text x="245" y="265" fill="#c7d2fe" fontSize="11">Trung tâm xử lý</text>
            </g>

            {/* Sense 1: Mắt (Thị giác - Top) */}
            <g id="sense-eye">
              <path d="M300 200 L300 135" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="300" cy="100" r="35" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
              <ellipse cx="300" cy="100" rx="20" ry="12" fill="#0284c7" />
              <circle cx="300" cy="100" r="8" fill="#0f172a" />
              <circle cx="303" cy="97" r="3" fill="#ffffff" />
              <text x="250" y="45" fill="#38bdf8" fontSize="14" fontWeight="bold">1. Thị giác (Mắt)</text>
            </g>

            {/* Sense 2: Tai (Thính giác - Right Top) */}
            <g id="sense-ear">
              <path d="M350 220 L440 180" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="470" cy="160" r="35" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
              <path d="M465 145 C485 145 490 165 475 175 C465 180 470 190 460 190" stroke="#f59e0b" strokeWidth="3" fill="none" strokeLinecap="round" />
              <text x="440" y="110" fill="#f59e0b" fontSize="14" fontWeight="bold">2. Thính giác (Tai)</text>
            </g>

            {/* Sense 3: Mũi (Khứu giác - Left Top) */}
            <g id="sense-nose">
              <path d="M250 220 L160 180" stroke="#10b981" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="130" cy="160" r="35" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
              <path d="M125 145 L135 170 C138 178 122 178 120 170" stroke="#10b981" strokeWidth="3" fill="none" strokeLinecap="round" />
              <text x="60" y="110" fill="#10b981" fontSize="14" fontWeight="bold">3. Khứu giác (Mũi)</text>
            </g>

            {/* Sense 4: Lưỡi (Vị giác - Right Bottom) */}
            <g id="sense-tongue">
              <path d="M345 280 L430 350" stroke="#ef4444" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="460" cy="370" r="35" fill="#0f172a" stroke="#ef4444" strokeWidth="2.5" />
              <path d="M445 365 C445 350 475 350 475 365 C475 390 445 390 445 365 Z" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
              <text x="430" y="430" fill="#ef4444" fontSize="14" fontWeight="bold">4. Vị giác (Lưỡi)</text>
            </g>

            {/* Sense 5: Da (Xúc giác - Left Bottom) */}
            <g id="sense-touch">
              <path d="M255 280 L170 350" stroke="#eab308" strokeWidth="3" strokeDasharray="4 2" />
              <circle cx="140" cy="370" r="35" fill="#0f172a" stroke="#eab308" strokeWidth="2.5" />
              {/* Hand silhouette */}
              <path d="M130 380 L130 360 C130 355 136 355 136 360 L136 350 C136 345 142 345 142 350 L142 353 C142 348 148 348 148 353 L148 375 Z" fill="#eab308" stroke="#fef08a" strokeWidth="1.5" />
              <text x="80" y="430" fill="#eab308" fontSize="14" fontWeight="bold">5. Xúc giác (Da)</text>
            </g>

            <text x="195" y="475" fill="#94a3b8" fontSize="13" fontStyle="italic">
              5 giác quan thu nhận kích thích từ môi trường gửi tín hiệu về não bộ
            </text>
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full rounded-3xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-750 shadow-2xl overflow-hidden p-3 sm:p-6"
    >
      {/* Top Banner & Controls */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-2 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{system.iconEmoji}</span>
          <div>
            <h4 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
              GIẢI PHẪU Y KHOA: {system.name}
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Toàn Cảnh Trực Quan
              </span>
            </h4>
            <p className="text-xs text-slate-400">{system.tagline}</p>
          </div>
        </div>

        {/* View Mode Toggle & Zoom & Fullscreen Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Realistic / Diagram Toggle */}
          <div className="flex items-center bg-slate-900 border border-slate-750 rounded-xl p-0.5 shadow-md">
            <button
              type="button"
              onClick={() => setDisplayMode('realistic')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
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
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                displayMode === 'diagram'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-black shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📐 Sơ Đồ Cấu Trúc
            </button>
          </div>

          <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-750 p-1 rounded-xl shadow-md">
            <button
              onClick={handleZoomIn}
              title="Phóng to sơ đồ"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              title="Thu nhỏ sơ đồ"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              title="Tỉ lệ gốc 100%"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Thu nhỏ' : 'Xem toàn màn hình'}
              className="p-1.5 rounded-lg text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 transition-colors border-l border-slate-750 pl-2"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Visual Display (Realistic 3D Image or Vector Diagram) */}
      <div className="w-full flex items-center justify-center min-h-[360px] sm:min-h-[440px] overflow-hidden py-2">
        {displayMode === 'realistic' && SYSTEM_REALISTIC_MAP[system.id] ? (
          <div
            className="w-full max-w-[540px] flex flex-col items-center justify-center transition-transform duration-200 select-none p-2"
            style={{ transform: `scale(${zoom})` }}
          >
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl bg-slate-900 w-full group">
              <img
                src={SYSTEM_REALISTIC_MAP[system.id].src}
                alt={system.name}
                className="w-full h-[320px] sm:h-[400px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 text-center p-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-emerald-500/30">
                <span className="text-xs font-bold text-emerald-300 line-clamp-1">
                  ✨ {SYSTEM_REALISTIC_MAP[system.id].caption}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="w-full max-w-[620px] transition-transform duration-200"
            style={{ transform: `scale(${zoom})` }}
          >
            {renderSystemSVG()}
          </div>
        )}
      </div>

      {/* Bottom Educational Caption */}
      <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2 text-xs text-slate-400">
        <div className="flex items-center gap-1.5 text-slate-300">
          <Info className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {displayMode === 'realistic'
              ? 'Hình ảnh 3D y khoa giải phẫu chân thực, chuẩn giáo khoa sinh học trực quan học sinh.'
              : 'Sơ đồ tổng quan giải phẫu chuẩn giáo trình sinh học trực quan học sinh.'}
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
          {displayMode === 'realistic' ? 'Ảnh 3D Y Khoa' : 'Sơ Đồ 2D'} • Độ phóng đại: {Math.round(zoom * 100)}%
        </div>
      </div>
    </div>
  );
};
