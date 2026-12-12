import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { DO_YOU_KNOW_QUESTIONS, DoYouKnowQuestion } from '../data/doYouKnowData';
import { 
  Sparkles, 
  RotateCcw, 
  HelpCircle, 
  Lightbulb, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  Flame, 
  Trophy, 
  ArrowLeft, 
  Compass, 
  Dices,
  Play
} from 'lucide-react';

interface DoYouKnowGameProps {
  onNavigateBack?: () => void;
}

const WHEEL_SECTORS = [
  { label: 'Tuần Hoàn', icon: '🫀', color: '#f43f5e', bg: 'from-rose-600 to-pink-600' },
  { label: 'Não Bộ', icon: '🧠', color: '#8b5cf6', bg: 'from-purple-600 to-indigo-600' },
  { label: 'Hô Hấp', icon: '🫁', color: '#06b6d4', bg: 'from-cyan-600 to-blue-600' },
  { label: 'Tiêu Hóa', icon: '🥑', color: '#10b981', bg: 'from-emerald-600 to-teal-600' },
  { label: 'Cơ & Xương', icon: '🦴', color: '#f59e0b', bg: 'from-amber-600 to-orange-600' },
  { label: 'Giác Quan', icon: '👁️', color: '#ec4899', bg: 'from-pink-600 to-rose-600' },
  { label: 'Miễn Dịch', icon: '🛡️', color: '#14b8a6', bg: 'from-teal-600 to-emerald-600' },
  { label: 'Giấc Ngủ', icon: '🌙', color: '#6366f1', bg: 'from-indigo-600 to-violet-600' },
];

export const DoYouKnowGame: React.FC<DoYouKnowGameProps> = ({ onNavigateBack }) => {
  // Game states: 'ready' (wheel ready to spin) | 'spinning' (wheel is spinning) | 'question' (question displayed)
  const [gameState, setGameState] = useState<'ready' | 'spinning' | 'question'>('ready');
  const [rotationDegrees, setRotationDegrees] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<DoYouKnowQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [correctStreak, setCorrectStreak] = useState<number>(0);
  const [totalAnswered, setTotalAnswered] = useState<number>(0);

  // Pool of unused question IDs to prevent immediate repeats
  const [usedIds, setUsedIds] = useState<number[]>([]);

  // Function to get illustrative topic icon
  const getTopicIcon = (topic: string) => {
    if (topic.includes('Tuần Hoàn') || topic.includes('Mạch Máu') || topic.includes('Tim')) return '🫀';
    if (topic.includes('Não') || topic.includes('Thần Kinh')) return '🧠';
    if (topic.includes('Tiêu Hóa') || topic.includes('Dạ Dày') || topic.includes('Ruột')) return '🥑';
    if (topic.includes('Cơ') || topic.includes('Xương') || topic.includes('Vận Động')) return '🦴';
    if (topic.includes('Hô Hấp') || topic.includes('Phổi')) return '🫁';
    if (topic.includes('Mắt') || topic.includes('Thị Giác') || topic.includes('Giác Quan')) return '👁️';
    if (topic.includes('Miễn Dịch') || topic.includes('Tế Bào')) return '🛡️';
    if (topic.includes('Ngủ') || topic.includes('Tái Tạo')) return '🌙';
    if (topic.includes('Da') || topic.includes('Nhiệt Độ')) return '🧴';
    return '🔬';
  };

  const spinTheWheel = () => {
    if (gameState === 'spinning') return;

    setGameState('spinning');
    setSelectedOption(null);

    // Pick a random question not recently used
    let availableQuestions = DO_YOU_KNOW_QUESTIONS.filter(q => !usedIds.includes(q.id));
    if (availableQuestions.length === 0) {
      availableQuestions = DO_YOU_KNOW_QUESTIONS;
      setUsedIds([]);
    }
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const chosenQuestion = availableQuestions[randomIndex];

    // Compute random spinning degree (5 to 8 full spins + random offset)
    const extraTurns = 5 + Math.floor(Math.random() * 4);
    const randomSectorAngle = Math.floor(Math.random() * 360);
    const nextTotalDegrees = rotationDegrees + (extraTurns * 360) + randomSectorAngle;

    setRotationDegrees(nextTotalDegrees);

    // Wait for wheel animation to finish (3.2 seconds) before revealing question
    setTimeout(() => {
      setCurrentQuestion(chosenQuestion);
      setUsedIds(prev => [...prev, chosenQuestion.id]);
      setGameState('question');

      try {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.5 },
          colors: ['#10b981', '#f43f5e', '#8b5cf6', '#fbbf24']
        });
      } catch {
        // ignore
      }
    }, 3200);
  };

  const handleSelectOption = (key: 'A' | 'B' | 'C' | 'D') => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(key);
    setTotalAnswered(prev => prev + 1);

    const isCorrect = key === currentQuestion.correctAnswer;
    if (isCorrect) {
      setCorrectStreak(prev => prev + 1);
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#10b981', '#34d399', '#f43f5e', '#ec4899', '#f59e0b']
        });
      } catch {
        // ignore
      }
    } else {
      setCorrectStreak(0);
    }
  };

  return (
    <div className="space-y-8 py-4 sm:py-6 animate-in fade-in duration-300 max-w-5xl mx-auto">
      
      {/* 1. TOP TITLE HEADER WITH BACK BUTTON */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-purple-950/50 to-rose-950/60 border border-emerald-500/30 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        {/* Ambient mesh glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500/20 to-pink-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
            <span>KHÔNG GIAN TRÒ CHƠI BÍ ẨN</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-pink-300">Quay Vòng Nhận Câu Hỏi</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-3">
            <span>Trò Chơi: Bạn Có Biết?</span>
            <span className="text-3xl animate-bounce">🎡</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Chạm vào vòng quay may mắn rực rỡ bên dưới để nhận ngẫu nhiên câu hỏi khám phá những sự thật kỳ diệu nhất về cơ thể người!
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10 shrink-0">
          {correctStreak > 1 && (
            <div className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black shadow-lg">
              <Flame className="w-4 h-4 text-orange-400 fill-orange-400 animate-bounce" />
              <span>Chuỗi đúng: {correctStreak}</span>
            </div>
          )}

          {onNavigateBack && (
            <button
              onClick={onNavigateBack}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-xs sm:text-sm font-bold border border-slate-700 transition-all shadow-md active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-400" />
              <span>Quay Lại</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. THE WHEEL INTERACTION CONTAINER */}
      <div className="relative overflow-hidden p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col items-center justify-center text-center space-y-8">
        
        {/* Background Ambient Mesh */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        {/* WHEEL SECTION */}
        <div className="flex flex-col items-center justify-center space-y-6 relative z-10 w-full max-w-md">
          
          {/* Wheel Pointer Needle (Top Center pointing down) */}
          <div className="relative flex flex-col items-center">
            <div className="z-20 -mb-4 filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
              <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[28px] border-t-rose-500" />
            </div>

            {/* Spinning Circle SVG Wheel */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-tr from-pink-500 via-purple-600 to-emerald-500 shadow-2xl shadow-purple-950/60 ring-4 ring-white/10">
              
              <div 
                className="w-full h-full rounded-full overflow-hidden relative shadow-inner"
                style={{
                  transform: `rotate(${rotationDegrees}deg)`,
                  transition: gameState === 'spinning' ? 'transform 3.2s cubic-bezier(0.15, 0.9, 0.2, 1)' : 'none'
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {WHEEL_SECTORS.map((sector, i) => {
                    const angle = 360 / WHEEL_SECTORS.length;
                    const startAngle = (i * angle) * (Math.PI / 180);
                    const endAngle = ((i + 1) * angle) * (Math.PI / 180);
                    
                    const x1 = 50 + 50 * Math.cos(startAngle);
                    const y1 = 50 + 50 * Math.sin(startAngle);
                    const x2 = 50 + 50 * Math.cos(endAngle);
                    const y2 = 50 + 50 * Math.sin(endAngle);

                    return (
                      <path
                        key={i}
                        d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                        fill={sector.color}
                        stroke="#0f172a"
                        strokeWidth="0.8"
                        opacity={0.92}
                      />
                    );
                  })}
                </svg>

                {/* Sector Icons & Labels Positioned on the Wheel */}
                {WHEEL_SECTORS.map((sector, i) => {
                  const angle = (360 / WHEEL_SECTORS.length) * i + (360 / WHEEL_SECTORS.length) / 2;
                  return (
                    <div
                      key={i}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      style={{
                        transform: `rotate(${angle}deg)`
                      }}
                    >
                      <div 
                        className="flex flex-col items-center text-[10px] sm:text-xs font-black text-white drop-shadow-md select-none"
                        style={{ transform: 'translateY(-34px) rotate(90deg)' }}
                      >
                        <span className="text-base sm:text-lg">{sector.icon}</span>
                        <span className="text-[9px] tracking-tighter opacity-90 hidden sm:inline">{sector.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Center Hub Button */}
              <button
                id="btn-spin-wheel-center"
                onClick={spinTheWheel}
                disabled={gameState === 'spinning'}
                className="absolute inset-0 m-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-900 border-4 border-white/30 text-white font-black text-xs sm:text-sm flex flex-col items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform cursor-pointer group disabled:cursor-not-allowed z-30"
              >
                <span className="text-xl sm:text-2xl group-hover:rotate-45 transition-transform duration-300">
                  {gameState === 'spinning' ? '🌀' : '🎡'}
                </span>
                <span className="text-[10px] sm:text-xs tracking-wide uppercase text-pink-300 font-extrabold mt-0.5">
                  {gameState === 'spinning' ? 'Đang quay' : 'Quay Ngay'}
                </span>
              </button>

            </div>
          </div>

          {/* Action Trigger Button */}
          <div className="pt-2">
            <button
              id="btn-spin-wheel-main"
              onClick={spinTheWheel}
              disabled={gameState === 'spinning'}
              className="flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-purple-600 to-pink-500 hover:from-emerald-400 hover:to-pink-400 disabled:opacity-50 text-white font-black text-sm sm:text-base shadow-xl hover:shadow-purple-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Dices className={`w-5 h-5 ${gameState === 'spinning' ? 'animate-spin' : ''}`} />
              <span>{gameState === 'spinning' ? 'Đang Chọn Câu Hỏi Bí Ẩn...' : 'QUAY VÒNG TRI THỨC NGAY'}</span>
            </button>
            <p className="text-[11px] text-slate-400 mt-2 italic">
              *Mỗi lượt quay sẽ mở ra một điều bất ngờ ngẫu nhiên về cơ thể bạn!
            </p>
          </div>

        </div>

        {/* 3. REVEALED QUESTION CARD (ONLY APPEARS AFTER SPINNING FINISHES) */}
        {gameState === 'question' && currentQuestion && (
          <div 
            id="do-you-know-question-card"
            className="w-full max-w-2xl text-left p-6 sm:p-8 rounded-3xl bg-slate-850 border-2 border-purple-500/40 shadow-2xl space-y-6 animate-in zoom-in-95 duration-500 relative overflow-hidden"
          >
            {/* Top Color Accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-400 via-purple-400 to-rose-400" />

            {/* Question Header with illustrative icon */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl p-2 rounded-xl bg-purple-500/20 border border-purple-500/30">
                  {getTopicIcon(currentQuestion.topic)}
                </span>
                <div>
                  <span className="text-xs font-bold text-purple-300 block uppercase tracking-wider">
                    {currentQuestion.topic}
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    Nguồn: {currentQuestion.source}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Câu Hỏi Bí Ẩn Vừa Khám Phá</span>
              </div>
            </div>

            {/* Question Title */}
            <h3 className="text-base sm:text-xl font-black text-white leading-relaxed">
              {currentQuestion.question}
            </h3>

            {/* 4 Options A, B, C, D */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOption === opt.key;
                const isCorrect = opt.key === currentQuestion.correctAnswer;
                const showFeedback = selectedOption !== null;

                let btnStyle = 'bg-slate-800 hover:bg-slate-750 text-slate-200 border-slate-700 hover:border-slate-600';
                if (showFeedback) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-400';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-600 text-white border-rose-400 shadow-lg shadow-rose-950/60';
                  } else {
                    btnStyle = 'bg-slate-850/60 text-slate-500 border-slate-800 opacity-60';
                  }
                }

                return (
                  <button
                    key={opt.key}
                    id={`btn-option-${opt.key}`}
                    onClick={() => handleSelectOption(opt.key)}
                    disabled={selectedOption !== null}
                    className={`p-4 rounded-2xl text-left text-xs sm:text-sm font-semibold border transition-all duration-200 flex items-start gap-3 relative cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-black/20 text-xs font-black shrink-0">
                      {opt.key}
                    </span>
                    <span className="flex-1 leading-snug">{opt.text}</span>

                    {showFeedback && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-white shrink-0 animate-bounce" />
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-white shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation & Fun Fact after answering */}
            {selectedOption !== null && (
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-750 space-y-3.5 animate-in fade-in duration-300">
                <div className="flex items-center gap-2">
                  {selectedOption === currentQuestion.correctAnswer ? (
                    <span className="text-xs sm:text-sm font-black text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      {currentQuestion.praise}
                    </span>
                  ) : (
                    <span className="text-xs sm:text-sm font-black text-rose-400 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" />
                      Chưa chính xác rồi! Nhưng đây là một sự thật bất ngờ nè:
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentQuestion.explanation}
                </p>

                {currentQuestion.funFact && (
                  <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300">Bạn có biết? </strong>
                      <span>{currentQuestion.funFact}</span>
                    </div>
                  </div>
                )}

                {/* Spin Again Button */}
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={spinTheWheel}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-xs shadow-lg transition-all active:scale-95"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Quay Thêm Câu Mới 🎡</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
};
