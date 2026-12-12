import React, { useState } from 'react';
import { SectionType } from '../types';
import { JoyfitLogo } from './JoyfitLogo';
import { 
  Heart, 
  Compass, 
  ClipboardCheck, 
  Calendar, 
  Sparkles, 
  LayoutGrid,
  Menu,
  X
} from 'lucide-react';

interface NavbarProps {
  currentSection: SectionType;
  onNavigate: (section: SectionType) => void;
  completedDaysCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate, completedDaysCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const handleNavClick = (section: SectionType) => {
    onNavigate(section);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-emerald-500/20 transition-all shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Slogan Header */}
          <div 
            id="nav-brand-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 cursor-pointer group select-none"
          >
            <JoyfitLogo size="md" showText={true} showSlogan={false} />
          </div>

          {/* Desktop Navigation Links (Large Screens) */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-slate-850 p-1.5 rounded-2xl border border-slate-750 shadow-inner">
            <button
              id="nav-btn-home"
              onClick={() => handleNavClick('home')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSection === 'home'
                  ? 'bg-gradient-to-r from-emerald-500 to-rose-500 text-white shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Trang Chủ</span>
            </button>

            <button
              id="nav-btn-mainhub"
              onClick={() => handleNavClick('main_hub')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSection === 'main_hub'
                  ? 'bg-gradient-to-r from-emerald-500 to-rose-500 text-white shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-rose-400" />
              <span>Không Gian Chính</span>
            </button>

            <button
              id="nav-btn-explore3d"
              onClick={() => handleNavClick('explore3d')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSection === 'explore3d'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              <span>1. Khám phá bản thân</span>
            </button>

            <button
              id="nav-btn-assessment"
              onClick={() => handleNavClick('assessment')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSection === 'assessment'
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5 text-pink-400" />
              <span>2. Nhìn nhận thói quen</span>
            </button>

            <button
              id="nav-btn-roadmap"
              onClick={() => handleNavClick('roadmap')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSection === 'roadmap'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>3. Hành trình sức khoẻ</span>
              {completedDaysCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-rose-400 text-slate-900 font-bold">
                  {completedDaysCount}/30
                </span>
              )}
            </button>

            <button
              id="nav-btn-game"
              onClick={() => handleNavClick('game')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentSection === 'game'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md shadow-purple-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span className="text-sm">🎡</span>
              <span>Bạn có biết?</span>
            </button>
          </nav>

          {/* Right Action: CTA Button + DẤU BA GẠCH (Hamburger Menu Toggle) */}
          <div className="flex items-center gap-2.5">
            {/* Desktop CTA Button */}
            <div className="hidden sm:flex items-center">
              {currentSection !== 'main_hub' ? (
                <button
                  id="nav-btn-enter-heart-cta"
                  onClick={() => handleNavClick('main_hub')}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-rose-500 hover:from-emerald-400 hover:to-rose-400 shadow-md shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 fill-current text-rose-200" />
                  <span>BƯỚC VÀO TRÁI TIM</span>
                </button>
              ) : (
                <button
                  onClick={() => handleNavClick('home')}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-750 border border-slate-700 transition-colors cursor-pointer"
                >
                  <span>Về Trang Chủ</span>
                </button>
              )}
            </div>

            {/* DẤU BA GẠCH CỦA NHỮNG MỤC CHÍNH (HAMBURGER MENU TOGGLE) */}
            <button
              id="btn-hamburger-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Danh mục các mục chính"
              className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 hover:border-emerald-500/50 shadow-md transition-all cursor-pointer active:scale-95"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-rose-400" />
              ) : (
                <Menu className="w-5 h-5 text-emerald-400" />
              )}
              <span className="text-xs font-bold text-slate-200 hidden sm:inline">
                {isMenuOpen ? 'Đóng' : 'Mục Chính'}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* DROPDOWN DRAWER OF THE MAIN SECTIONS (KHI BẤM DẤU BA GẠCH) */}
      {isMenuOpen && (
        <div 
          id="hamburger-dropdown-drawer"
          className="border-t border-slate-800 bg-slate-900/98 backdrop-blur-2xl shadow-2xl px-4 py-5 animate-in slide-in-from-top-3 duration-200"
        >
          <div className="max-w-7xl mx-auto space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DANH MỤC CÁC MỤC CHÍNH</span>
              </span>
              <span className="text-[11px] text-slate-400">
                JOYHEALTH 360
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
              {/* 1. Trang Chủ */}
              <button
                onClick={() => handleNavClick('home')}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSection === 'home'
                    ? 'bg-gradient-to-r from-emerald-500/20 to-rose-500/20 border-emerald-400/80 text-white shadow-md'
                    : 'bg-slate-850/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">Trang Chủ</div>
                  <div className="text-[10px] text-slate-400">Giới thiệu tổng quan nền tảng</div>
                </div>
              </button>

              {/* 2. Không Gian Chính */}
              <button
                onClick={() => handleNavClick('main_hub')}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSection === 'main_hub'
                    ? 'bg-gradient-to-r from-emerald-500/20 to-rose-500/20 border-emerald-400/80 text-white shadow-md'
                    : 'bg-slate-850/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/30">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">Không Gian Chính</div>
                  <div className="text-[10px] text-slate-400">Trung tâm điều phối sức khỏe</div>
                </div>
              </button>

              {/* 3. 1. Khám phá bản thân */}
              <button
                onClick={() => handleNavClick('explore3d')}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSection === 'explore3d'
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-400/80 text-white shadow-md'
                    : 'bg-slate-850/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">1. Khám Phá Bản Thân</div>
                  <div className="text-[10px] text-slate-400">8 hệ cơ quan &amp; các giác quan</div>
                </div>
              </button>

              {/* 4. 2. Nhìn nhận thói quen */}
              <button
                onClick={() => handleNavClick('assessment')}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSection === 'assessment'
                    ? 'bg-gradient-to-r from-rose-500/20 to-pink-500/20 border-rose-400/80 text-white shadow-md'
                    : 'bg-slate-850/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center shrink-0 border border-pink-500/30">
                  <ClipboardCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">2. Nhìn Nhận Thói Quen</div>
                  <div className="text-[10px] text-slate-400">Sàng lọc nguy cơ tâm lý &amp; thể chất</div>
                </div>
              </button>

              {/* 5. 3. Hành trình sức khoẻ */}
              <button
                onClick={() => handleNavClick('roadmap')}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSection === 'roadmap'
                    ? 'bg-gradient-to-r from-teal-500/20 to-emerald-500/20 border-teal-400/80 text-white shadow-md'
                    : 'bg-slate-850/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/30">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">3. Hành Trình Sức Khoẻ</div>
                  <div className="text-[10px] text-slate-400">30 ngày rèn luyện &amp; kiểm tra lại</div>
                </div>
              </button>

              {/* 6. Bạn Có Biết? */}
              <button
                onClick={() => handleNavClick('game')}
                className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  currentSection === 'game'
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-400/80 text-white shadow-md'
                    : 'bg-slate-850/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/30 text-lg">
                  🎡
                </div>
                <div>
                  <div className="text-xs font-black text-white">Trò Chơi: Bạn Có Biết?</div>
                  <div className="text-[10px] text-slate-400">Vòng quay tri thức cơ thể</div>
                </div>
              </button>
            </div>

            {/* Bottom Quick Hub Action */}
            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => handleNavClick('main_hub')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-rose-500 hover:from-emerald-400 hover:to-rose-400 text-white font-extrabold text-xs shadow-lg cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-rose-200 text-rose-200" />
                <span>BƯỚC VÀO TRÁI TIM (KHÔNG GIAN CHÍNH)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
