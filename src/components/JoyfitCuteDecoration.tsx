import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, MessageCircle, X, ChevronRight, Smile, Volume2, Flame, Droplets, Apple, Sun, Trophy, Award } from 'lucide-react';

interface FloatingParticle {
  id: number;
  emoji: string;
  x: number; // percentage
  y: number; // percentage
  size: number; // px
  duration: number; // sec
  delay: number; // sec
}

const MOTIVATIONAL_QUOTES = [
  { text: "Cơ thể bạn có hơn 37 nghìn tỷ tế bào đang làm việc vì bạn mỗi giây!", icon: "✨", color: "from-pink-500 to-rose-500" },
  { text: "Uống 1 ngụm nước ấm nhỏ để hệ tiêu hóa & thận hoạt động thật mượt mà!", icon: "💧", color: "from-sky-400 to-blue-500" },
  { text: "Trái tim bạn đập ~100.000 lần mỗi ngày để lan tỏa năng lượng sống!", icon: "🫀", color: "from-rose-500 to-red-600" },
  { text: "Một nụ cười giúp giải phóng Endorphin - liều thuốc bổ cho hệ thần kinh!", icon: "😊", color: "from-amber-400 to-orange-500" },
  { text: "Mỗi bước chân nhỏ hôm nay là món quà sức khỏe vô giá cho tương lai!", icon: "🌱", color: "from-emerald-400 to-teal-500" },
  { text: "Chăm sóc bản thân không phải là ích kỷ - đó là trách nhiệm yêu thương!", icon: "💖", color: "from-purple-400 to-pink-500" }
];

const HEART_EMOJIS = ['❤️', '💖', '💗', '💕', '✨', '🌟', '🌸', '🍀', '🍎', '💧', '🧠', '🫀'];

export const JoyfitCuteDecoration: React.FC = () => {
  // Floating Burst Particles on Click
  const [bursts, setBursts] = useState<{ id: number; emoji: string; x: number; y: number }[]>([]);
  // Active Encouragement Toast
  const [activeToast, setActiveToast] = useState<string | null>(null);
  // Mascot Dialogue State
  const [showMascotBox, setShowMascotBox] = useState<boolean>(false);
  // Current Motivational Banner Quote Index
  const [quoteIdx, setQuoteIdx] = useState<number>(0);
  // Total Hearts Click Counter
  const [heartCount, setHeartCount] = useState<number>(() => {
    return parseInt(localStorage.getItem('joyfit_heart_count') || '12');
  });

  // Cycle Quote Banner every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Ambient Floating Background Particles
  const ambientParticles: FloatingParticle[] = [
    { id: 1, emoji: '❤️', x: 8, y: 80, size: 20, duration: 8, delay: 0 },
    { id: 2, emoji: '✨', x: 22, y: 85, size: 18, duration: 10, delay: 1.5 },
    { id: 3, emoji: '💖', x: 78, y: 75, size: 22, duration: 9, delay: 0.8 },
    { id: 4, emoji: '🌟', x: 91, y: 82, size: 16, duration: 11, delay: 2.2 },
    { id: 5, emoji: '💧', x: 45, y: 90, size: 18, duration: 12, delay: 3.1 },
    { id: 6, emoji: '🌱', x: 62, y: 88, size: 20, duration: 9.5, delay: 1.0 },
    { id: 7, emoji: '🌸', x: 35, y: 82, size: 18, duration: 8.5, delay: 2.0 },
  ];

  // Trigger Heart Burst + Toast Encouragement + Confetti
  const handleSpreadLove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = rect.left + rect.width / 2;
    const clickY = rect.top;

    // Confetti explosion
    confetti({
      particleCount: 28,
      spread: 60,
      origin: { x: clickX / window.innerWidth, y: clickY / window.innerHeight },
      colors: ['#f43f5e', '#ec4899', '#34d399', '#fbbf24', '#38bdf8']
    });

    // Spawn 6 rising floating heart emojis
    const newBursts = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      x: clickX + (Math.random() * 80 - 40),
      y: clickY - 10
    }));

    setBursts((prev) => [...prev, ...newBursts]);

    // Update Counter
    const nextCount = heartCount + 1;
    setHeartCount(nextCount);
    localStorage.setItem('joyfit_heart_count', nextCount.toString());

    // Show Cute Encouraging Toast
    const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
    setActiveToast(`${randomQuote.icon} ${randomQuote.text}`);

    // Auto dismiss burst particles after 3s
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !newBursts.some((nb) => nb.id === b.id)));
    }, 3000);
  };

  const currentQuote = MOTIVATIONAL_QUOTES[quoteIdx];

  return (
    <>
      {/* 1. AMBIENT BACKGROUND FLOATING EMOJIS */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {ambientParticles.map((p) => (
          <div
            key={p.id}
            className="absolute animate-float-gentle opacity-40 hover:opacity-100 transition-opacity"
            style={{
              left: `${p.x}%`,
              bottom: `${10}%`,
              fontSize: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`
            }}
          >
            {p.emoji}
          </div>
        ))}
      </div>

      {/* 2. RISING BURST HEART PARTICLES ON CLICK */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {bursts.map((b) => (
          <div
            key={b.id}
            className="absolute animate-float-up text-2xl drop-shadow-lg"
            style={{
              left: `${b.x}px`,
              top: `${b.y}px`
            }}
          >
            {b.emoji}
          </div>
        ))}
      </div>

      {/* 3. TOP ROTATING MOTIVATIONAL QUOTE BANNER */}
      <div className="w-full max-w-7xl mx-auto px-4 my-2">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 p-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg backdrop-blur-md">
          {/* Subtle Ambient Shimmer Effect */}
          <div className="absolute -inset-x-full top-0 bottom-0 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent animate-[shimmer_3s_infinite]" />

          <div className="flex items-center gap-3 relative z-10">
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${currentQuote.color} flex items-center justify-center text-xl shadow-md shrink-0 animate-bounce`}>
              {currentQuote.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  GÓC NĂNG LƯỢNG TÍCH CỰC
                </span>
                <span className="text-[10px] text-slate-500 font-mono">JOYHEALTH 360 CƠ THỂ KỲ DIỆU</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-100 leading-snug">
                "{currentQuote.text}"
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 relative z-10 shrink-0">
            <button
              onClick={() => setQuoteIdx((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-emerald-300 text-xs font-bold border border-slate-700 transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>Xem Câu Tiếp</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. ENCOURAGEMENT TOAST POPUP WHEN HEART IS CLICKED */}
      {activeToast && (
        <div className="fixed top-20 right-4 z-50 max-w-sm p-4 rounded-2xl bg-slate-900/95 border-2 border-rose-500/80 backdrop-blur-2xl shadow-2xl shadow-rose-950/50 text-slate-100 space-y-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-black uppercase text-rose-400 flex items-center gap-1.5">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
              LỜI CHÚC YÊU THƯƠNG TỪ JOYHEALTH 360
            </span>
            <button
              onClick={() => setActiveToast(null)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs sm:text-sm font-bold leading-relaxed text-rose-100">
            {activeToast}
          </p>
          <div className="text-[10px] text-slate-400 text-right font-mono">
            ❤️ Bạn đã tích lũy <span className="font-bold text-rose-400">{heartCount}</span> tim yêu thương!
          </div>
        </div>
      )}

      {/* 5. CUTE MASCOT COMPANION WIDGET ("BÉ MẦM JOYHEALTH 360 🌱") */}
      <div className="fixed bottom-6 left-4 z-40">
        {showMascotBox ? (
          <div className="mb-3 max-w-xs p-4 rounded-3xl bg-slate-900/95 border border-emerald-500/50 backdrop-blur-xl shadow-2xl space-y-2 text-slate-100 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">🌱</span>
                <div>
                  <h4 className="text-xs font-black text-emerald-400">BÉ MẦM JOYHEALTH 360</h4>
                  <p className="text-[10px] text-slate-400">Trợ Lý Sức Khỏe Dễ Thương</p>
                </div>
              </div>
              <button
                onClick={() => setShowMascotBox(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed font-medium">
              "Xin chào bạn yêu! Hãy cùng Joyhealth 360 chăm sóc cơ thể xinh đẹp của bạn mỗi ngày nhé. Đừng quên nhấp vào nút tim để nhận thêm năng lượng tích cực nha!"
            </p>

            <div className="p-2.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 text-[11px] text-emerald-300 flex items-center justify-between">
              <span>Mẹo vui: 2 lít nước = 8 cốc 💧</span>
              <Smile className="w-4 h-4 text-emerald-400 shrink-0" />
            </div>
          </div>
        ) : null}

        <button
          onClick={() => setShowMascotBox(!showMascotBox)}
          className="group relative px-3.5 py-2.5 rounded-2xl bg-slate-900/90 border border-emerald-500/40 hover:border-emerald-400 text-slate-100 text-xs font-bold shadow-xl backdrop-blur-md transition-all duration-300 flex items-center gap-2 hover:scale-105"
        >
          <span className="text-xl group-hover:scale-125 transition-transform">🌱</span>
          <div className="text-left hidden sm:block">
            <div className="text-[10px] text-slate-400 font-mono">TRỢ LÝ JOYHEALTH 360</div>
            <div className="text-xs font-black text-emerald-400">Bé Mầm Sức Khỏe</div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      </div>

      {/* 6. FLOATING ACTION BUTTON: "THẢ TIM KHÍCH LỆ 💖" */}
      <div className="fixed bottom-6 right-4 z-40 flex flex-col items-end gap-2">
        <button
          onClick={handleSpreadLove}
          className="group relative px-4 py-3 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-black text-xs sm:text-sm shadow-xl shadow-rose-950/50 hover:shadow-2xl hover:shadow-rose-500/40 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2 border border-rose-300/40"
        >
          <Heart className="w-5 h-5 fill-white text-white animate-pulse-heart" />
          <span>THẢ TIM CỔ VŨ</span>
          <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-mono font-bold">
            {heartCount}
          </span>
        </button>
      </div>
    </>
  );
};
