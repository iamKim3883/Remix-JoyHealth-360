import React, { useState } from 'react';
import { SectionType, AuthorProfile } from '../types';
import { JoyfitLogo } from './JoyfitLogo';
import { AUTHORS_DATA } from '../data/authorsData';
import { AuthorProfileModal } from './AuthorProfileModal';
import { VisitCounterBar } from './VisitCounterWidget';
import { VisitStats } from '../services/visitCounterService';
import { 
  Heart, 
  ArrowRight, 
  Sparkles, 
  Activity, 
  GraduationCap, 
  Zap,
  ChevronRight,
  Leaf
} from 'lucide-react';

interface LandingHeroProps {
  onNavigate: (section: SectionType) => void;
  visitStats?: VisitStats | null;
  onOpenVisitStats?: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onNavigate,
  visitStats = null,
  onOpenVisitStats,
}) => {
  const [selectedAuthor, setSelectedAuthor] = useState<AuthorProfile | null>(null);

  return (
    <div className="space-y-16 sm:space-y-24 py-6 sm:py-10">
      
      {/* 1. HERO SECTION: JOYHEALTH 360 WITH GREEN & PINK LOANG MÀU */}
      <section className="relative rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-emerald-950/40 via-slate-900 to-rose-950/40 border border-emerald-500/20 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl">
        {/* Glowing mesh blobs */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-rose-500/20 text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm font-bold shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>NỀN TẢNG SỐ GIÁO DỤC SỨC KHỎE THCS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
            <span className="text-rose-300">Niên Khóa 2026–2027</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-snug">
            NỀN TẢNG SỐ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-rose-400">
              JOYHEALTH 360
            </span>
            <span className="block text-lg sm:text-2xl lg:text-3xl font-extrabold text-slate-200 mt-2">
              Hỗ Trợ Giáo Dục Sức Khỏe Cho Học Sinh THCS
            </span>
          </h1>

          {/* Slogan Quote Requested by User */}
          <div className="p-4 sm:p-6 rounded-2xl bg-slate-850/90 border border-emerald-500/30 text-xs sm:text-sm text-slate-200 leading-relaxed shadow-lg relative text-left">
            <div className="flex items-start gap-3">
              <Leaf className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-rose-300 italic text-sm sm:text-base">
                  “Không cần thay đổi tất cả cùng lúc. Một thay đổi nhỏ hôm nay có thể trở thành một thói quen tốt của ngày mai.”
                </p>
                <p className="text-slate-300 text-xs sm:text-xs">
                  Nền tảng đồng hành cùng toàn thể học sinh trường <strong>THCS Châu Văn Liêm</strong> trong năm học <strong>2026–2027</strong>, giúp các bạn tự theo dõi thói quen, bảo vệ giấc ngủ, dinh dưỡng và tinh thần lành mạnh mà không tạo áp lực thi đua hay chẩn đoán bệnh lý.
                </p>
              </div>
            </div>
          </div>

          {/* Single Focused CTA Button: BƯỚC VÀO TRÁI TIM */}
          <div className="pt-2 flex justify-center">
            <button
              id="btn-enter-heart-hero"
              onClick={() => onNavigate('main_hub')}
              className="group inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-rose-500 hover:from-emerald-400 hover:to-rose-400 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Heart className="w-5 h-5 text-rose-200 fill-current" />
              <span>BƯỚC VÀO TRÁI TIM</span>
              <ArrowRight className="w-4 h-4 text-rose-100 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {onOpenVisitStats && (
            <VisitCounterBar
              stats={visitStats}
              onOpenDetails={onOpenVisitStats}
              variant="hero"
            />
          )}
        </div>
      </section>

      {/* 2. SECTION: JOYHEALTH 360 LÀ GÌ? (WITH REPRESENTATIVE IMAGES & ICONS) */}
      <section id="section-what-is-joyhealth" className="space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Giới Thiệu Tổng Quan</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            JOYHEALTH 360 Là Gì?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Không gian kỹ thuật số giáo dục sức khỏe dành riêng cho lứa tuổi học sinh trung học cơ sở
          </p>
        </div>

        <div className="max-w-4xl mx-auto p-6 sm:p-10 rounded-3xl bg-slate-850 border border-slate-800 shadow-xl space-y-8 text-center sm:text-left relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-normal relative z-10">
            “Cơ thể không chỉ là những gì chúng ta nhìn thấy bên ngoài. <br className="hidden sm:inline" />
            <strong className="text-white font-bold">JOYHEALTH 360</strong> được tạo ra để giúp các bạn học sinh nhìn sâu vào bên trong cơ thể mình, hiểu cách các hệ cơ quan phối hợp vận hành, nhận diện những thói quen sinh hoạt chưa hợp lý và từng bước nuôi dưỡng một lối sống khoa học, cân bằng mỗi ngày.”
          </p>

          {/* 3 Pillars with Representative Visual Icons & Illustrations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800 relative z-10">
            
            {/* Pillar 1 */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-pink-500/25 hover:border-pink-500/50 transition-all flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 text-pink-300 flex items-center justify-center shrink-0 border border-pink-500/30 shadow-sm">
                <Activity className="w-5 h-5 text-pink-400" />
              </div>
              <div className="text-left space-y-0.5">
                <span className="text-[10px] font-bold text-pink-400 uppercase tracking-wider">Trọng Tâm 1</span>
                <h4 className="text-xs sm:text-sm font-bold text-white">Nhìn Nhận Thói Quen</h4>
                <p className="text-[11px] text-slate-400">Lắng nghe cơ thể, phát hiện thói quen cần cải thiện</p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-teal-500/25 hover:border-teal-500/50 transition-all flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 text-teal-300 flex items-center justify-center shrink-0 border border-teal-500/30 shadow-sm">
                <Zap className="w-5 h-5 text-teal-400" />
              </div>
              <div className="text-left space-y-0.5">
                <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">Trọng Tâm 2</span>
                <h4 className="text-xs sm:text-sm font-bold text-white">Hành Trình Sức Khoẻ</h4>
                <p className="text-[11px] text-slate-400">30 ngày rèn luyện dinh dưỡng, vận động & giấc ngủ</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SECTION: ĐỘI NGŨ TÁC GIẢ (WITH REPRESENTATIVE ICONS & BADGES) */}
      <section id="section-authors-team" className="space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-emerald-500/20 to-rose-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ban Nghiên Cứu & Phát Triển</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Đội Ngũ Tác Giả Dự Án
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Dự án nghiên cứu xuất phát từ tâm huyết của học sinh THCS dành tặng cho bạn bè cùng trang lứa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {AUTHORS_DATA.map((author) => (
            <div
              key={author.id}
              onClick={() => setSelectedAuthor(author)}
              className="p-6 sm:p-8 rounded-3xl bg-slate-850 border border-slate-750 hover:border-emerald-500/50 shadow-xl hover:shadow-2xl hover:shadow-emerald-950/30 transition-all duration-300 cursor-pointer flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left group relative overflow-hidden"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-emerald-500/15 transition-all" />

              {/* Clickable Avatar Badge */}
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-rose-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-emerald-600/20 border-2 border-emerald-400/40 group-hover:scale-105 transition-transform shrink-0 overflow-hidden">
                  {author.avatarUrl ? (
                    <img 
                      src={author.avatarUrl} 
                      alt={author.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    author.avatarText
                  )}
                </div>
                <span className="absolute -bottom-1 -right-1 p-1 bg-slate-900 rounded-full border border-emerald-500/40 text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="space-y-2 flex-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <span>{author.grade}</span>
                  <span>•</span>
                  <span>Trường THCS Châu Văn Liêm</span>
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {author.name}
                </h3>
                
                <p className="text-xs text-slate-300 line-clamp-2">
                  {author.role}
                </p>

                <div className="pt-2 flex items-center justify-center sm:justify-start gap-1 text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">
                  <span>Xem tiểu sử & sứ mệnh chi tiết</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AUTHOR MODAL */}
      <AuthorProfileModal
        author={selectedAuthor}
        onClose={() => setSelectedAuthor(null)}
      />
    </div>
  );
};
