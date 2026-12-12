import React from 'react';
import { SectionType } from '../types';
import { ConsistencyBadge } from './ConsistencyBadge';
import { 
  Compass, 
  ClipboardCheck, 
  Calendar, 
  ArrowRight, 
  ArrowLeft, 
  Heart, 
  Sparkles,
  ExternalLink,
  MessageCircleHeart,
  Footprints,
  Camera,
  Trophy
} from 'lucide-react';

interface MainHubProps {
  onNavigate: (section: SectionType) => void;
  onOpenCounseling?: () => void;
  onOpenActiveSheet?: (tab?: 'snack' | 'steps') => void;
}

export const MainHub: React.FC<MainHubProps> = ({ 
  onNavigate,
  onOpenCounseling,
  onOpenActiveSheet
}) => {
  return (
    <div className="space-y-10 sm:space-y-12 py-6 sm:py-8 animate-in fade-in duration-300">
      
      {/* 1. TOP HEADER BANNER (GREEN & PINK LOANG MÀU) */}
      <div className="relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-rose-950/40 p-6 sm:p-10 rounded-3xl border border-emerald-500/30 shadow-2xl">
        {/* Decorative ambient blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500/20 to-rose-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm">
            <Heart className="w-4 h-4 fill-rose-400 text-rose-400 animate-pulse" />
            <span>KHÔNG GIAN TRÁI TIM JOYHEALTH 360</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
            <span className="text-rose-300">THCS Châu Văn Liêm</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Chào Mừng Đến Với JOYHEALTH 360</span>
            <span className="text-2xl sm:text-3xl animate-bounce">🌱</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-200 font-medium max-w-2xl leading-relaxed italic">
            “Không cần thay đổi tất cả cùng lúc. Một thay đổi nhỏ hôm nay có thể trở thành một thói quen tốt của ngày mai.”
          </p>
        </div>

        {/* Back to Home Button */}
        <button
          id="btn-back-to-home"
          onClick={() => onNavigate('home')}
          className="self-start sm:self-center flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-xs sm:text-sm font-bold border border-slate-700 transition-all shadow-md hover:scale-105 active:scale-95 shrink-0 relative z-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
          <span>Về Trang Chủ</span>
        </button>
      </div>

      {/* 2. THREE MAIN ITEMS AT THE VERY TOP (1. Khám phá bản thân, 2. Nhìn nhận thói quen, 3. Hành trình sức khoẻ) */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>HÀNH TRÌNH CHĂM SÓC SỨC KHỎE TOÀN DIỆN</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              1. Khám Phá Bản Thân ➔ 2. Nhìn Nhận Thói Quen ➔ 3. Hành Trình Sức Khoẻ
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Khám phá cơ thể, phát hiện sớm nguy cơ &amp; đồng hành 30 ngày cải thiện tích cực
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* CARD 1: 1. KHÁM PHÁ BẢN THÂN */}
          <div 
            id="card-main-explore"
            onClick={() => onNavigate('explore3d')}
            className="group relative rounded-3xl bg-slate-850 border-2 border-emerald-500/40 hover:border-emerald-400 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-emerald-950/50 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Card Image Header with dual fallback */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gradient-to-br from-emerald-950 to-slate-900 border-b border-slate-750">
              <img 
                src="/images/explore.jpg" 
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.fallbackTried) {
                    target.dataset.fallbackTried = 'true';
                    target.src = '/src/assets/images/explore_anatomy_card_1789782211287.jpg';
                  }
                }}
                alt="Khám phá bản thân" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-850 via-slate-850/20 to-transparent" />
              
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-md">
                <span>Khám Phá Bản Thân</span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">Cơ Thể Kỳ Diệu</span>
                <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                  <Compass className="w-5 h-5 text-emerald-400" />
                  <span>1. Khám phá bản thân</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Tìm hiểu 8 hệ cơ quan, các giác quan cùng cẩm nang tri thức Sinh học THCS Lớp 6–9 (Căn bản &amp; Nâng cao) để hiểu rõ cấu tạo và cơ chế vận hành cơ thể.
                </p>
              </div>

              <button
                id="btn-goto-explore-card"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('explore3d');
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs sm:text-sm shadow-md transition-all mt-4 cursor-pointer"
              >
                <span>Khám Phá Cơ Thể</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* CARD 2: 2. NHÌN NHẬN THÓI QUEN */}
          <div 
            id="card-main-assessment"
            onClick={() => onNavigate('assessment')}
            className="group relative rounded-3xl bg-slate-850 border-2 border-pink-500/40 hover:border-pink-400 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-pink-950/50 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Card Image Header with dual fallback */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gradient-to-br from-rose-950 to-slate-900 border-b border-slate-750">
              <img 
                src="/images/assessment.jpg" 
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.fallbackTried) {
                    target.dataset.fallbackTried = 'true';
                    target.src = '/src/assets/images/assessment_health_card_1789782223933.jpg';
                  }
                }}
                alt="Nhìn nhận thói quen" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-850 via-slate-850/20 to-transparent" />
              
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-pink-500 text-white text-xs font-black flex items-center gap-1.5 shadow-md">
                <span>Sàng Lọc Nguy Cơ</span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-pink-400 uppercase tracking-wider block">Đánh Giá Chuẩn Khoa Học</span>
                <h3 className="text-xl font-extrabold text-white group-hover:text-pink-400 transition-colors flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-pink-400" />
                  <span>2. Nhìn nhận thói quen</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Bộ câu hỏi chắt lọc các nguy cơ tâm lý và thể chất (Áp lực thi cử, lo âu, tự ti, kiệt sức, mất ngủ, thừa cân...) theo chuẩn WHO, APA, AASM.
                </p>
              </div>

              <button
                id="btn-goto-assessment-card"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('assessment');
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-black text-xs sm:text-sm shadow-md transition-all mt-4 cursor-pointer"
              >
                <span>Sàng Lọc Thói Quen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* CARD 3: 3. HÀNH TRÌNH SỨC KHOẺ */}
          <div 
            id="card-main-roadmap"
            onClick={() => onNavigate('roadmap')}
            className="group relative rounded-3xl bg-slate-850 border-2 border-teal-500/40 hover:border-teal-400 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:shadow-emerald-950/50 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Card Image Header with dual fallback */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-gradient-to-br from-teal-950 to-slate-900 border-b border-slate-750">
              <img 
                src="/images/roadmap.jpg" 
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.fallbackTried) {
                    target.dataset.fallbackTried = 'true';
                    target.src = '/src/assets/images/roadmap_journey_card_1789782235041.jpg';
                  }
                }}
                alt="Hành trình sức khoẻ" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-850 via-slate-850/20 to-transparent" />
              
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-teal-500 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-md">
                <span>30 Ngày Đổi Mới</span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider block">Hành Động &amp; Kiểm Tra Lại</span>
                <h3 className="text-xl font-extrabold text-white group-hover:text-teal-400 transition-colors flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-teal-400" />
                  <span>3. Hành trình sức khoẻ</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Lộ trình 30 ngày mục tiêu từng ngày giải quyết triệt để các nguy cơ phát hiện từ bài test. Sau khi hoàn thành có bài test kiểm tra lại để đối chiếu sự tiến bộ!
                </p>
              </div>

              <button
                id="btn-goto-roadmap-card"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('roadmap');
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-black text-xs sm:text-sm shadow-md transition-all mt-4 cursor-pointer"
              >
                <span>Hành Trình 30 Ngày</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 3. HUY HIỆU BỀN BỈ & CHUỖI 30 NGÀY RÈN LUYỆN */}
      <ConsistencyBadge onNavigateToRoadmap={() => onNavigate('roadmap')} />

      {/* 4. HAI MỤC CHÍNH TÍCH HỢP TỪ 🫂 VÀ 👏🏻 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* MỤC 🫂: GÓC NHỎ TÂM SỰ ẨN DANH */}
        <div 
          id="card-counseling-main-feature"
          className="relative rounded-3xl bg-gradient-to-br from-indigo-950/60 via-slate-850 to-purple-950/60 border-2 border-indigo-500/40 p-6 sm:p-7 shadow-xl hover:border-indigo-400 transition-all flex flex-col justify-between gap-5 overflow-hidden"
        >
          {/* Ambient light glow */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <span className="text-base" role="img" aria-label="Ôm">🫂</span>
                <span>LẮNG NGHE &amp; TÂM SỰ ẨN DANH</span>
              </div>
              <span className="text-[11px] text-indigo-300 font-semibold px-2 py-0.5 rounded-full bg-slate-900/60 border border-indigo-500/20">
                100% Ẩn Danh
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
              <span>Góc Nhỏ Tâm Sự Ẩn Danh</span>
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Không gian an toàn tuyệt đối để bạn chia sẻ tâm tư tuổi học trò, giải tỏa áp lực thi cử, căng thẳng học đường hoặc tìm định hướng khi lo lắng về điểm số.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 relative z-10 pt-2">
            <button
              id="btn-open-counseling-hub"
              onClick={() => onOpenCounseling && onOpenCounseling()}
              className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-indigo-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <MessageCircleHeart className="w-4 h-4" />
              <span>Trò Chuyện Cùng JOY 🫂</span>
            </button>

            <a
              id="btn-zenith-hub-academic"
              href="https://a8-zenith-hub-h-c-t-p-v-h-ng-nghi-p-t-6789.ai.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-indigo-300 hover:text-white border border-indigo-500/30 font-bold text-xs sm:text-sm transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <span>Lo Lắng Điểm Số (A8 Zenith Hub)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* MỤC 👏🏻: VẬN ĐỘNG GIẢI LAO & AI SCANNER ĐỒ ĂN */}
        <div 
          id="card-active-snack-main-feature"
          className="relative rounded-3xl bg-gradient-to-br from-teal-950/60 via-slate-850 to-emerald-950/60 border-2 border-teal-500/40 p-6 sm:p-7 shadow-xl hover:border-teal-400 transition-all flex flex-col justify-between gap-5 overflow-hidden"
        >
          {/* Ambient light glow */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-teal-500/20 text-teal-300 border border-teal-500/30">
                <span className="text-base" role="img" aria-label="Cổ vũ">👏🏻</span>
                <span>VẬN ĐỘNG &amp; DINH DƯỠNG HỌC ĐƯỜNG</span>
              </div>
              <span className="text-[11px] text-teal-300 font-semibold px-2 py-0.5 rounded-full bg-slate-900/60 border border-teal-500/20">
                Vui Khỏe Mỗi Ngày
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
              <span>Vận Động Giải Lao &amp; AI Scanner</span>
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Chụp ảnh quét món ăn cổng trường để phân tích Calo, Đạm, Chất xơ; theo dõi bước chân vận động giải lao và vinh danh tiến trình kiên trì của học sinh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 relative z-10 pt-2">
            <button
              id="btn-open-snack-scanner-hub"
              onClick={() => onOpenActiveSheet && onOpenActiveSheet('snack')}
              className="flex-1 min-w-[170px] flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-emerald-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>AI Scanner Đồ Ăn 🥗</span>
            </button>

            <button
              id="btn-open-honor-steps-hub"
              onClick={() => onOpenActiveSheet && onOpenActiveSheet('steps')}
              className="flex-1 min-w-[170px] flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-amber-300 hover:text-white border border-amber-500/30 font-bold text-xs sm:text-sm transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Bảng Vinh Danh 30 Ngày 🏆</span>
            </button>
          </div>
        </div>

      </div>

      {/* 5. MỤC RIÊNG: TRÒ CHƠI "BẠN CÓ BIẾT ?" VỚI VÒNG QUAY TRI THỨC */}
      <div 
        id="card-game-entry"
        onClick={() => onNavigate('game')}
        className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-950/70 via-slate-850 to-pink-950/70 border-2 border-purple-500/40 p-6 sm:p-8 shadow-2xl hover:border-pink-500/70 hover:shadow-purple-950/60 transition-all duration-300 cursor-pointer flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* Ambient mesh */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-3xl sm:text-4xl shadow-xl group-hover:rotate-12 transition-transform duration-300 shrink-0">
            <span>🎡</span>
          </div>

          <div className="space-y-1.5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-purple-500/20 text-purple-300 border border-purple-500/30">
              <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
              <span>MỤC RIÊNG BIỆT: VÒNG QUAY TRI THỨC</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-pink-300 transition-colors">
              Trò Chơi: Bạn Có Biết?
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Quay vòng quay bí ẩn nhiều màu sắc để mở ra những sự thật sinh học ngoạn mục về cơ thể người. Khám phá không giới hạn, không áp lực số lượng câu!
            </p>
          </div>
        </div>

        <button
          id="btn-goto-game-section"
          onClick={(e) => {
            e.stopPropagation();
            onNavigate('game');
          }}
          className="relative z-10 flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-black text-xs sm:text-sm shadow-xl transition-all group-hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
        >
          <span>Khám Phá Vòng Quay</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 6. FOOTER NOTE OF PHILOSOPHY */}
      <div className="p-5 sm:p-7 rounded-3xl bg-slate-850 border border-slate-800 text-center space-y-2">
        <p className="text-xs sm:text-sm text-slate-300">
          🌱 <strong className="text-white">Nguyên tắc đồng hành:</strong> Nền tảng JOYHEALTH 360 mang tính định hướng thói quen và giáo dục thể chất, không thay thế cho các chẩn đoán y tế chuyên sâu. Hãy chia sẻ với thầy cô y tế học đường hoặc phụ huynh khi bạn cần trợ giúp!
        </p>
      </div>

    </div>
  );
};
