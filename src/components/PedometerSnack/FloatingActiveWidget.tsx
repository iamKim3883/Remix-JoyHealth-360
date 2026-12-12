import React, { useState, useEffect } from 'react';
import { Sparkles, Footprints, Camera, Trophy } from 'lucide-react';
import { getUserSteps } from '../../services/pedometerService';
import { ActiveBottomSheet } from './ActiveBottomSheet';

export const FloatingActiveWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [initialTab, setInitialTab] = useState<'snack' | 'steps'>('snack');
  const [steps, setSteps] = useState<number>(getUserSteps());
  const [showQuickMenu, setShowQuickMenu] = useState<boolean>(false);

  // Sync step count occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      setSteps(getUserSteps());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenSheet = (tab: 'snack' | 'steps') => {
    setInitialTab(tab);
    setIsOpen(true);
    setShowQuickMenu(false);
  };

  return (
    <>
      {/* FLOATING ICON IN BOTTOM-RIGHT CORNER (Max 5% screen space) */}
      <div 
        id="floating-pedometer-snack-widget"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-auto"
        style={{ maxWidth: '170px' }}
      >
        {/* Quick hover/press mini balloon selector */}
        {showQuickMenu && !isOpen && (
          <div className="mb-2 p-1.5 rounded-2xl bg-slate-900/95 border border-emerald-500/40 shadow-2xl backdrop-blur-md flex flex-col gap-1 text-xs animate-slideUp">
            <button
              onClick={() => handleOpenSheet('snack')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-emerald-600/30 text-emerald-300 font-bold transition-all text-left whitespace-nowrap cursor-pointer"
            >
              <span className="text-sm">🥗</span>
              <span>Chụp Đồ Ăn (Calo, Đạm, Xơ)</span>
            </button>
            <button
              onClick={() => handleOpenSheet('steps')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-emerald-600/30 text-amber-300 font-bold transition-all text-left whitespace-nowrap cursor-pointer"
            >
              <span className="text-sm">🏆</span>
              <span>Vinh Danh Lộ Trình 30 Ngày</span>
            </button>
          </div>
        )}

        {/* Main Floating Button: Winged Sneaker & Glowing Apple */}
        <button
          id="btn-open-snack-pedometer"
          onClick={() => {
            if (!showQuickMenu) {
              handleOpenSheet('snack');
            } else {
              setShowQuickMenu(false);
            }
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            setShowQuickMenu(!showQuickMenu);
          }}
          aria-label="Mở AI Scanner Đồ Ăn & Bảng Vinh Danh Lộ Trình 30 Ngày"
          className="group relative flex items-center gap-2 p-2.5 sm:px-3 sm:py-2.5 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs shadow-xl hover:shadow-2xl hover:shadow-emerald-500/40 border border-white/30 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {/* Neon Glow Aura Pulse */}
          <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 opacity-60 blur-sm group-hover:opacity-100 transition-opacity animate-pulse pointer-events-none" />

          {/* Inner Content */}
          <div className="relative z-10 flex items-center justify-center">
            {/* Winged Clapping Icon with glowing badge */}
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md shadow-inner text-xl group-hover:scale-110 transition-transform">
              <span role="img" aria-label="Cổ vũ học đường">👏🏻</span>
              {/* Glowing wing / star spark */}
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 border border-slate-900" />
              </span>
            </div>
          </div>
        </button>
      </div>

      {/* 50% HEIGHT BOTTOM SHEET (SLIDE UP MINI-DASHBOARD) */}
      <ActiveBottomSheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        initialTab={initialTab}
      />
    </>
  );
};
