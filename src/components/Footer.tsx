import React from 'react';
import { SectionType } from '../types';
import { JoyfitLogo } from './JoyfitLogo';
import { VisitCounterBar } from './VisitCounterWidget';
import { VisitStats } from '../services/visitCounterService';
import { Heart, GraduationCap, Compass, ClipboardCheck, Calendar, Sparkles, LayoutGrid, Leaf } from 'lucide-react';

interface FooterProps {
  onNavigate: (section: SectionType) => void;
  visitStats?: VisitStats | null;
  onOpenVisitStats?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  visitStats = null,
  onOpenVisitStats,
}) => {
  return (
    <footer className="mt-16 bg-slate-950 border-t border-emerald-500/20 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Authors */}
          <div className="md:col-span-2 space-y-3">
            <div 
              onClick={() => onNavigate('home')} 
              className="cursor-pointer inline-block"
            >
              <JoyfitLogo size="md" showText={true} showSlogan={false} />
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm pt-2">
              Nền tảng số giáo dục sức khỏe dành riêng cho học sinh THCS, kết nối khoa học cơ thể với thói quen dinh dưỡng, giấc ngủ và tinh thần lành mạnh mỗi ngày.
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <GraduationCap className="w-4 h-4" />
                <span>Đội Ngũ Tác Giả & Ban Nghiên Cứu:</span>
              </div>
              <p className="font-semibold text-white">
                Nguyễn Ngọc Quỳnh Anh &amp; Nguyễn Khánh Hà
              </p>
              <p className="text-emerald-400 text-[11px] font-bold">
                Học sinh Lớp 9C8 • Trường THCS Châu Văn Liêm
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">3 Mục Trọng Tâm</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Trang Chủ</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('main_hub')}
                  className="hover:text-rose-400 transition-colors flex items-center gap-2"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-rose-400" />
                  <span>Không Gian Trái Tim</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('explore3d')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <Compass className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Khám phá chính mình</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('assessment')}
                  className="hover:text-pink-400 transition-colors flex items-center gap-2"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-pink-400" />
                  <span>Nhìn nhận thói quen</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('roadmap')}
                  className="hover:text-teal-400 transition-colors flex items-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-teal-400" />
                  <span>Hành trình sức khoẻ</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Slogan Message */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Thông Điệp Dự Án</h4>
            <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-rose-300 leading-relaxed italic font-semibold">
              “Không cần thay đổi tất cả cùng lúc. Một thay đổi nhỏ hôm nay có thể trở thành một thói quen tốt của ngày mai.”
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Đồng hành cùng toàn thể học sinh trường THCS Châu Văn Liêm năm học 2026–2027 mà không tạo áp lực thi đua hay chẩn đoán bệnh lý.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[11px] font-semibold">
              <Leaf className="w-3 h-3 text-emerald-400" />
              <span>JOYHEALTH 360 - Nhẹ Nhàng &amp; Bền Vững</span>
            </div>
          </div>
        </div>

        {/* Visit Counter Summary Bar */}
        {onOpenVisitStats && (
          <VisitCounterBar
            stats={visitStats}
            onOpenDetails={onOpenVisitStats}
            variant="footer"
          />
        )}

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
          <p>© 2026–2027 JOYHEALTH 360. Bản quyền nghiên cứu thuộc về Nguyễn Ngọc Quỳnh Anh &amp; Nguyễn Khánh Hà (Lớp 9C8).</p>
          <p>Nền tảng số hỗ trợ giáo dục sức khỏe học sinh THCS.</p>
        </div>
      </div>
    </footer>
  );
};
