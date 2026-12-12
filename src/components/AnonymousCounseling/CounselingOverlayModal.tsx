import React, { useState, useEffect } from 'react';
import { MoodTrackerSection } from './MoodTrackerSection';
import { AnonymousChatSection } from './AnonymousChatSection';
import { CounselorConnectModal } from './CounselorConnectModal';
import { StressReliefArticleModal } from './StressReliefArticleModal';
import { SCHOOL_COUNSELOR_INFO } from '../../utils/crisisFilter';
import { 
  X, 
  Smile, 
  MessageSquareHeart, 
  HeartHandshake, 
  PhoneCall, 
  ShieldCheck, 
  Sparkles, 
  Heart,
  Lock
} from 'lucide-react';

interface CounselingOverlayModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'mood' | 'chat';
}

export const CounselingOverlayModal: React.FC<CounselingOverlayModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'mood'
}) => {
  const [activeTab, setActiveTab] = useState<'mood' | 'chat'>(defaultTab);
  const [isCounselorModalOpen, setIsCounselorModalOpen] = useState<boolean>(false);
  const [counselorKeyword, setCounselorKeyword] = useState<string | undefined>(undefined);
  const [isStressReliefOpen, setIsStressReliefOpen] = useState<boolean>(false);

  // Close with Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background body scroll while overlay is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOpenCounselorConnect = (keyword?: string) => {
    setCounselorKeyword(keyword);
    setIsCounselorModalOpen(true);
  };

  return (
    <div 
      id="counseling-fullscreen-overlay"
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-2xl text-slate-100 animate-in fade-in duration-200 overflow-y-auto"
    >
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shadow-xl">
        
        {/* Left: Branding & Hug Icon */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-600 via-rose-600 to-purple-600 text-xl shadow-lg shrink-0">
            <span role="img" aria-label="Cái ôm ấm áp">🫂</span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-lg font-black text-white tracking-tight flex items-center gap-1.5">
                <span>Góc Nhỏ Tâm Sự Ẩn Danh</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold hidden sm:inline-flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" />
                  <span>100% Bảo Mật</span>
                </span>
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Đồng hành tâm lý học đường lứa tuổi THCS (11–15 tuổi) • Không định danh, không lưu IP
            </p>
          </div>
        </div>

        {/* Center: Tabs Switcher & Direct Link */}
        <div className="flex items-center p-1 rounded-2xl bg-slate-800/90 border border-slate-700/80 text-xs font-bold gap-1">
          <button
            id="tab-mood-tracker"
            onClick={() => setActiveTab('mood')}
            className={`flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'mood'
                ? 'bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smile className="w-4 h-4" />
            <span>TÂM SỰ &amp; GIẢI PHÁP</span>
          </button>

          <button
            id="tab-ai-chat"
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'chat'
                ? 'bg-gradient-to-r from-rose-600 to-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="text-sm">👩🏻🎓</span>
            <span>TRÒ CHUYỆN AI</span>
          </button>

          {/* MỤC MỚI THEO YÊU CẦU: LO LẮNG ĐIỂM SỐ (DẪN QUA A8 ZENITH HUB) */}
          <a
            id="link-nav-a8-zenith-hub"
            href="https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-indigo-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-500/40 transition-all shadow-sm"
            title="Dẫn qua web A8 Zenith Hub để học tập và định hướng"
          >
            <span>📚 Lo Lắng Điểm Số</span>
            <span className="text-[10px] text-indigo-400 font-normal">↗</span>
          </a>
        </div>

        {/* Right: Quick SOS & Close "X" Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Hotline 111 Badge */}
          <a
            href={`tel:${SCHOOL_COUNSELOR_INFO.nationalHelpline}`}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-500/40 text-xs font-bold transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span>Hotline 111</span>
          </a>

          {/* PROMINENT "X" (Thoát) BUTTON AT TOP-RIGHT */}
          <button
            id="btn-close-counseling-overlay"
            onClick={onClose}
            aria-label="Thoát lớp phủ tâm sự (Quay lại trang chính)"
            className="flex items-center gap-1 px-3 py-2 rounded-2xl bg-slate-800 hover:bg-rose-900/80 text-slate-300 hover:text-white border border-slate-700 hover:border-rose-500/40 text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <X className="w-4 h-4 text-rose-400" />
            <span className="hidden sm:inline">Thoát</span>
          </button>
        </div>

      </header>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5">

        {/* TAB 1: MOOD TRACKER */}
        {activeTab === 'mood' && (
          <MoodTrackerSection
            onOpenStressRelief={() => setIsStressReliefOpen(true)}
            onOpenChat={() => setActiveTab('chat')}
          />
        )}

        {/* TAB 2: ANONYMOUS CHAT */}
        {activeTab === 'chat' && (
          <AnonymousChatSection
            onOpenCounselorConnect={handleOpenCounselorConnect}
          />
        )}

        {/* FOOTER NOTICE */}
        <div className="text-center py-2 text-[11px] text-slate-500">
          JOYHEALTH 360 AI đóng vai trò người bạn lắng nghe và đồng hành tinh thần, không thay thế cho các can thiệp y khoa chuyên sâu. Hãy tìm đến Thầy/Cô tâm lý trường hoặc người lớn tin cậy khi bạn cần sự bảo vệ an toàn!
        </div>

      </div>

      {/* 3. MODALS FOR CRISIS / COUNSELOR / STRESS RELIEF */}
      <CounselorConnectModal
        isOpen={isCounselorModalOpen}
        onClose={() => setIsCounselorModalOpen(false)}
        initialKeyword={counselorKeyword}
      />

      <StressReliefArticleModal
        isOpen={isStressReliefOpen}
        onClose={() => setIsStressReliefOpen(false)}
        onOpenChat={() => {
          setIsStressReliefOpen(false);
          setActiveTab('chat');
        }}
      />

    </div>
  );
};
