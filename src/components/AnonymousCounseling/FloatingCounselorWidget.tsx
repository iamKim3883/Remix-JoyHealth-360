import React from 'react';
import { Ghost, Mail, Sparkles, AlertCircle, Heart } from 'lucide-react';
import { checkThreeConsecutiveStressDays } from '../../services/counselingService';

interface FloatingCounselorWidgetProps {
  onOpen: () => void;
  isOpen: boolean;
}

export const FloatingCounselorWidget: React.FC<FloatingCounselorWidgetProps> = ({
  onOpen,
  isOpen
}) => {
  const { isTriggered } = checkThreeConsecutiveStressDays();

  // If the overlay is currently open, hide the floating trigger button
  if (isOpen) return null;

  return (
    <div 
      id="floating-counselor-widget-container"
      className="fixed top-20 right-3 sm:top-24 sm:right-6 z-40 flex flex-col items-end pointer-events-auto"
      style={{ maxWidth: '160px' }}
    >
      <button
        id="btn-open-counseling-overlay"
        onClick={onOpen}
        aria-label="Mở Góc Tâm Sự JOY Ở ĐÂY & TRÒ CHUYỆN Ẩn Danh"
        className="group relative flex items-center gap-2 p-2.5 sm:px-3.5 sm:py-2.5 rounded-2xl bg-gradient-to-r from-rose-600/90 via-purple-600/90 to-indigo-600/90 hover:from-rose-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl hover:shadow-2xl hover:shadow-purple-500/40 border border-white/25 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      >
        {/* Subtle Pulse Glow Effect */}
        <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-pink-500 to-indigo-500 opacity-60 blur-sm group-hover:opacity-100 transition-opacity animate-pulse pointer-events-none" />

        {/* Inner Content */}
        <div className="relative z-10 flex items-center gap-2">
          {/* Hug Icon 🫂 with subtle pulse */}
          <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md shadow-inner text-lg group-hover:scale-110 transition-transform">
            <span role="img" aria-label="Cái ôm ấm áp">🫂</span>
            {/* Online/Active heartbeat dot */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-slate-900" />
            </span>
          </div>

          {/* Text label - Hidden on tiny screens to strictly occupy < 5% viewport area */}
          <div className="hidden sm:flex flex-col text-left leading-tight">
            <div className="flex items-center gap-1 text-[11px] font-black text-rose-200">
              <Heart className="w-3 h-3 fill-rose-300 text-rose-300" />
              <span>Góc Tâm Sự</span>
            </div>
            <span className="text-[10px] text-white/80 font-medium">Bí mật &amp; Chữa lành</span>
          </div>
        </div>

        {/* Stress notification badge if 3 days stress detected */}
        {isTriggered && (
          <span 
            title="AI phát hiện bạn đang chịu áp lực 3 ngày liên tiếp" 
            className="absolute -top-1.5 -left-1.5 flex items-center justify-center w-5 h-5 bg-rose-500 text-white rounded-full text-[10px] font-black shadow-lg border-2 border-slate-900 animate-bounce"
          >
            !
          </span>
        )}
      </button>

      {/* Mini Tooltip Hint on hover for desktop */}
      <div className="hidden lg:group-hover:block mt-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[10px] text-slate-300 text-right shadow-lg backdrop-blur-sm pointer-events-none">
        Bóng ma lắng nghe • Mood Tracker &amp; AI Counseling
      </div>
    </div>
  );
};
