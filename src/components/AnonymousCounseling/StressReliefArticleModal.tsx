import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Heart, 
  BookOpen, 
  Play, 
  Square, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  CheckCircle, 
  ShieldCheck, 
  Smile, 
  Leaf 
} from 'lucide-react';

interface StressReliefArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenChat: () => void;
}

export const StressReliefArticleModal: React.FC<StressReliefArticleModalProps> = ({
  isOpen,
  onClose,
  onOpenChat
}) => {
  // Breathing Pacer State (4-7-8 method)
  const [isBreathingActive, setIsBreathingActive] = useState<boolean>(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState<number>(4);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);

  // Calming Ambient Sound State (synthesized via Web Audio API)
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);

  // 4-7-8 Timer Loop
  useEffect(() => {
    let timer: any;
    if (isBreathingActive) {
      timer = setInterval(() => {
        setPhaseSecondsLeft((prev) => {
          if (prev > 1) return prev - 1;

          // Transition phases
          if (breathingPhase === 'inhale') {
            setBreathingPhase('hold');
            return 7;
          } else if (breathingPhase === 'hold') {
            setBreathingPhase('exhale');
            return 8;
          } else {
            setBreathingPhase('inhale');
            setCyclesCompleted((c) => c + 1);
            return 4;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isBreathingActive, breathingPhase]);

  // Handle ambient tone
  const toggleAmbientSound = () => {
    if (isPlayingAudio) {
      if (audioContext) {
        audioContext.close();
        setAudioContext(null);
      }
      setIsPlayingAudio(false);
    } else {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // 432 Hz healing warm tone
        osc.type = 'sine';
        osc.frequency.setValueAtTime(432, ctx.currentTime);

        gain.gain.setValueAtTime(0.04, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        setAudioContext(ctx);
        setIsPlayingAudio(true);
      } catch (err) {
        console.warn('Audio synthesis unavailable:', err);
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContext) {
        audioContext.close();
      }
    };
  }, [audioContext]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="stress-relief-article-modal"
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-slate-900 border border-pink-500/40 shadow-2xl p-5 sm:p-8 text-slate-200 space-y-6"
      >
        {/* Close Button */}
        <button
          id="btn-close-stress-modal"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>THÔNG BÁO RIÊNG TƯ TỪ JOYHEALTH AI</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <span>Dành Riêng Cho Bạn: Khoảng Lặng Giải Tỏa Căng Thẳng</span>
            <span>🌱</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Hệ thống nhận thấy trong 3 ngày vừa qua, bạn liên tục cảm thấy <strong>Áp lực</strong> hoặc <strong>Kiệt sức</strong>. Hãy dành 3 phút này cho chính mình, bạn không cần phải luôn mạnh mẽ hay gánh vác mọi thứ cùng một lúc đâu nhé.
          </p>
        </div>

        {/* PART 1: INTERACTIVE 4-7-8 BREATHING PACER */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-850 via-slate-800 to-indigo-950/50 border border-indigo-500/30 space-y-4 text-center">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-400" />
              <span>Bài Tập Thở Thư Giãn Não Bộ (4-7-8)</span>
            </span>

            <button
              onClick={toggleAmbientSound}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                isPlayingAudio 
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{isPlayingAudio ? 'Nhạc 432Hz Bật' : 'Bật Âm 432Hz'}</span>
            </button>
          </div>

          {/* Circle Visualization */}
          <div className="flex flex-col items-center justify-center py-4">
            <div className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44">
              {/* Outer pulsing ring */}
              <div 
                className={`absolute inset-0 rounded-full transition-all duration-1000 ${
                  breathingPhase === 'inhale' 
                    ? 'scale-110 bg-emerald-500/20 border-2 border-emerald-400/50' 
                    : breathingPhase === 'hold' 
                    ? 'scale-105 bg-indigo-500/20 border-2 border-indigo-400/50' 
                    : 'scale-90 bg-rose-500/20 border-2 border-rose-400/50'
                }`}
              />

              {/* Inner core */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <span className="text-2xl sm:text-3xl font-black text-white">
                  {phaseSecondsLeft}s
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200 mt-0.5">
                  {breathingPhase === 'inhale' && 'Hít Vào Sâu'}
                  {breathingPhase === 'hold' && 'Giữ Hơi Lại'}
                  {breathingPhase === 'exhale' && 'Thở Ra Từ Từ'}
                </span>
                <span className="text-[10px] text-slate-400 mt-1">
                  Chu kỳ đã thở: {cyclesCompleted}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 max-w-sm mx-auto mt-2 italic">
              {breathingPhase === 'inhale' && 'Hít thật chậm bằng mũi, đưa dưỡng khí căng đầy lồng ngực...'}
              {breathingPhase === 'hold' && 'Giữ hơi thở lại để oxy thẩm thấu sâu vào từng tế bào...'}
              {breathingPhase === 'exhale' && 'Thở ra chậm rãi qua miệng, buông bỏ toàn bộ căng thẳng...'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setIsBreathingActive(!isBreathingActive)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all active:scale-95 ${
                isBreathingActive 
                  ? 'bg-rose-600 hover:bg-rose-500 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {isBreathingActive ? <Square className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isBreathingActive ? 'Tạm Dừng Thở' : 'Bắt Đầu Thở 4-7-8'}</span>
            </button>

            <button
              onClick={() => {
                setIsBreathingActive(false);
                setBreathingPhase('inhale');
                setPhaseSecondsLeft(4);
                setCyclesCompleted(0);
              }}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 text-xs transition-colors"
              title="Đặt lại"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PART 2: SHORT STRESS RELIEF ARTICLE */}
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-850 border border-slate-750 space-y-3.5">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Bài Đọc Ngắn 3 Phút: "Hạ Hỏa" Cơn Căng Thẳng Học Đường</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white">
            3 Cách Để Bạn Không Bị Cuốn Vào Cơn Áp Lực Điểm Số
          </h3>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              <strong>1. Quy tắc "10 phút hạ màn":</strong> Khi bạn cảm thấy đầu óc đặc quánh trước bàn học, đừng cố ép não hoạt động. Hãy rời khỏi bàn học trong 10 phút, uống 1 cốc nước ấm, đi dạo quanh phòng hoặc rửa mặt bằng nước mát. Bộ não học sinh THCS cần những quãng nghỉ ngắt quãng để tái tạo dẫn truyền thần kinh.
            </p>
            <p>
              <strong>2. Tách mình khỏi điểm số:</strong> Một bài kiểm tra 5 điểm hay 6 điểm chỉ nói lên sự chuẩn bị của một ngày hôm đó, hoàn toàn KHÔNG nói lên giá trị hay tương lai của bạn. Lỗi sai là chiếc bản đồ chỉ ra điểm cần bổ sung, không phải chiếc thước đo con người bạn.
            </p>
            <p>
              <strong>3. Viết xả ra giấy hoặc tâm sự ẩn danh:</strong> Khi nỗi lo lắng chỉ quanh quẩn trong đầu, nó sẽ phồng to gấp đôi. Viết ra giấy rồi vò nát bỏ đi, hoặc gửi vào Góc Tâm Sự Ẩn Danh của JOYHEALTH sẽ kích hoạt vùng não trán (prefrontal cortex) giúp nhịp tim của bạn đập êm trở lại.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Thông báo này chỉ hiển thị riêng cho trình duyệt của bạn</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onOpenChat();
              }}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold text-xs shadow-lg transition-all"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Tâm Sự Thêm Với AI</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 transition-colors"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
