import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Award, 
  Flame, 
  Trophy, 
  Sparkles, 
  CheckCircle, 
  Circle, 
  HelpCircle, 
  Heart, 
  Calendar, 
  ChevronRight, 
  Smile, 
  Activity, 
  ShieldCheck, 
  Info,
  ChevronDown
} from 'lucide-react';
import { ROADMAP_PLANS } from '../data/roadmapData';
import { RoadmapDay, RoadmapPlan } from '../types';

interface ConsistencyBadgeProps {
  onNavigateToRoadmap?: () => void;
}

export const ConsistencyBadge: React.FC<ConsistencyBadgeProps> = ({ onNavigateToRoadmap }) => {
  // 1. Selectable Roadmaps
  const [selectedPlanId, setSelectedPlanId] = useState<string>(() => {
    // Default to first plan or find the one with the highest progress in localStorage
    let bestPlanId = ROADMAP_PLANS[0].id;
    let maxCompleted = -1;
    
    ROADMAP_PLANS.forEach(plan => {
      try {
        const saved = localStorage.getItem(`joyhit_roadmap_${plan.id}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            const completedCount = parsed.filter((d: any) => d.dayCompleted).length;
            if (completedCount > maxCompleted) {
              maxCompleted = completedCount;
              bestPlanId = plan.id;
            }
          }
        }
      } catch (e) {}
    });
    return bestPlanId;
  });

  const [currentPlan, setCurrentPlan] = useState<RoadmapPlan>(() => {
    return ROADMAP_PLANS.find(p => p.id === selectedPlanId) || ROADMAP_PLANS[0];
  });

  // 2. State for the 30 days of the currently selected roadmap
  const [planDays, setPlanDays] = useState<RoadmapDay[]>([]);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load days when selectedPlanId changes
  useEffect(() => {
    const foundPlan = ROADMAP_PLANS.find(p => p.id === selectedPlanId) || ROADMAP_PLANS[0];
    setCurrentPlan(foundPlan);
    
    try {
      const storageKey = `joyhit_roadmap_${selectedPlanId}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 30) {
          setPlanDays(parsed);
          return;
        }
      }
    } catch (e) {
      console.warn('Could not read roadmap days from localStorage', e);
    }
    
    // Fallback to default template if not in localStorage
    setPlanDays(foundPlan.days);
  }, [selectedPlanId]);

  // Save days helper
  const saveDays = (newDays: RoadmapDay[]) => {
    setPlanDays(newDays);
    try {
      localStorage.setItem(`joyhit_roadmap_${selectedPlanId}`, JSON.stringify(newDays));
      // Dispatch a custom event so other components (like RoadmapJourney itself) can sync if open
      window.dispatchEvent(new Event('joyhealth_roadmap_sync'));
    } catch (e) {
      console.warn('Could not save roadmap days to localStorage', e);
    }
  };

  // 3. Toggle single day completion directly from dashboard (for pressure-free, quick action!)
  const handleToggleDay = (dayNum: number) => {
    const updated = planDays.map(d => {
      if (d.day === dayNum) {
        const nextCompleted = !d.dayCompleted;
        
        // Trigger sweet confetti if a day is marked as completed!
        if (nextCompleted) {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#10b981', '#14b8a6', '#06b6d4', '#f43f5e', '#ec4899']
          });
          
          // Trigger cute random message
          const randomCheers = [
            `Tuyệt vời! Ngày ${dayNum} rèn luyện đã hoàn thành! 🎉`,
            `Bạn giỏi lắm! Hãy tiếp tục duy trì nhé! 🌟`,
            `Nỗ lực nhỏ, thành quả lớn! Chúc mừng Ngày ${dayNum}! 🌱`,
            `Cơ thể thầm cảm ơn bạn vì Ngày ${dayNum} tích cực! 💖`,
            `Thêm một dấu ấn rực rỡ vào chuỗi bền bỉ! 🔥`
          ];
          setSuccessMessage(randomCheers[Math.floor(Math.random() * randomCheers.length)]);
          setTimeout(() => setSuccessMessage(null), 4000);
        }

        // Set dayCompleted, and also set sub-items to completed to keep state synchronized
        return {
          ...d,
          dayCompleted: nextCompleted,
          meals: {
            breakfast: { ...d.meals.breakfast, completed: nextCompleted },
            lunch: { ...d.meals.lunch, completed: nextCompleted },
            snack: { ...d.meals.snack, completed: nextCompleted },
            dinner: { ...d.meals.dinner, completed: nextCompleted }
          },
          goal: { ...d.goal, completed: nextCompleted }
        };
      }
      return d;
    });

    saveDays(updated);
  };

  // 4. Quick Complete Next Uncompleted Day Button
  const handleQuickCompleteNext = () => {
    const nextUncompleted = planDays.find(d => !d.dayCompleted);
    if (nextUncompleted) {
      handleToggleDay(nextUncompleted.day);
    } else {
      // All 30 days completed! Sweet explosion!
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#3b82f6', '#10b981', '#f43f5e', '#eab308']
      });
      setSuccessMessage("Chúc mừng! Bạn đã xuất sắc hoàn thành trọn vẹn lộ trình 30 ngày rồi! 🏆👑");
      setTimeout(() => setSuccessMessage(null), 6000);
    }
  };

  // 5. Calculate stats
  const completedCount = planDays.filter(d => d.dayCompleted).length;
  const completionPercentage = Math.round((completedCount / 30) * 100);

  // Calculate Streak (Current and Max Streak)
  // Current Streak: Count consecutive completed days ending at today or from the start, or simply contiguous run backwards from the highest completed day.
  // Let's compute the maximum consecutive run in the 30 days for absolute positive feedback (Max Streak)
  // And the current streak (consecutive completed days without gap from the first day or up to the latest completed day).
  const calculateStreak = (): { current: number; max: number } => {
    let maxStreak = 0;
    let currentRun = 0;
    
    // Calculate Max Consecutive Streak
    for (let i = 0; i < planDays.length; i++) {
      if (planDays[i].dayCompleted) {
        currentRun++;
        if (currentRun > maxStreak) {
          maxStreak = currentRun;
        }
      } else {
        currentRun = 0;
      }
    }

    // Calculate Current Streak (longest run of consecutive days ending with the most recently completed day, or counting backwards from the "current" day)
    // To make it friendly, let's look at completed days. Find the last completed day, and count how many consecutive days before and including it are completed.
    let lastCompletedIdx = -1;
    for (let i = planDays.length - 1; i >= 0; i--) {
      if (planDays[i].dayCompleted) {
        lastCompletedIdx = i;
        break;
      }
    }

    let currentStreak = 0;
    if (lastCompletedIdx !== -1) {
      for (let i = lastCompletedIdx; i >= 0; i--) {
        if (planDays[i].dayCompleted) {
          currentStreak++;
        } else {
          break; // break at the first gap
        }
      }
    }

    return { current: currentStreak, max: maxStreak };
  };

  const { current: currentStreak, max: maxStreak } = calculateStreak();

  // 6. Badge Rank mapping (Consistency Level)
  const getBadgeLevel = (count: number) => {
    if (count === 30) {
      return {
        title: "🏆 Quán Quân Vô Địch",
        sub: "Health Champion Level 5",
        desc: "Bạn đã vượt qua mọi giới hạn bản thân, cán đích hoàn hảo 30 ngày!",
        color: "from-yellow-400 via-amber-500 to-orange-500",
        textColor: "text-yellow-300",
        bgLight: "bg-yellow-500/10",
        border: "border-yellow-500/30",
        emoji: "👑",
        nextText: "Xuất sắc! Bạn đã đạt danh hiệu cao nhất!"
      };
    }
    if (count >= 21) {
      return {
        title: "🌳 Cây Cổ Thụ Thói Quen",
        sub: "Resilient Oak Level 4",
        desc: "Thói quen lành mạnh đã bám rễ sâu vào sinh hoạt hàng ngày của bạn.",
        color: "from-emerald-500 to-teal-500",
        textColor: "text-emerald-300",
        bgLight: "bg-emerald-500/10",
        border: "border-emerald-500/30",
        emoji: "🌳",
        nextText: `Hoàn thành thêm ${30 - count} ngày để đột phá lên danh hiệu 🏆 Quán Quân Vô Địch!`
      };
    }
    if (count >= 13) {
      return {
        title: "🌸 Hoa Thơm Tự Giác",
        sub: "Mindful Blossom Level 3",
        desc: "Hành trình đã bắt đầu đơm hoa kết trái. Cơ thể bạn đang nhẹ nhàng hơn mỗi ngày.",
        color: "from-pink-500 via-rose-500 to-purple-600",
        textColor: "text-rose-300",
        bgLight: "bg-rose-500/10",
        border: "border-rose-500/30",
        emoji: "🌸",
        nextText: `Hoàn thành thêm ${21 - count} ngày để nâng cấp lên 🌳 Cây Cổ Thụ Thói Quen!`
      };
    }
    if (count >= 6) {
      return {
        title: "🌿 Lá Non Bền Bỉ",
        sub: "Resilient Leaf Level 2",
        desc: "Mầm non bắt đầu ra những chiếc lá khỏe mạnh đầu tiên. Thật bền bỉ!",
        color: "from-sky-500 to-indigo-500",
        textColor: "text-sky-300",
        bgLight: "bg-sky-500/10",
        border: "border-sky-500/30",
        emoji: "🌿",
        nextText: `Hoàn thành thêm ${13 - count} ngày để nở rộ thành 🌸 Hoa Thơm Tự Giác!`
      };
    }
    return {
      title: "🌱 Mầm Non Lành Mạnh",
      sub: "Healthy Sprout Level 1",
      desc: "Những bước đầu làm quen với lối sống mới. Hãy tưới nước ấm và kiên trì từng ngày nha!",
      color: "from-slate-500 to-emerald-600",
      textColor: "text-slate-300",
      bgLight: "bg-slate-500/10",
      border: "border-slate-800",
      emoji: "🌱",
      nextText: `Hoàn thành thêm ${6 - count} ngày để phát triển thành 🌿 Lá Non Bền Bỉ!`
    };
  };

  const badgeInfo = getBadgeLevel(completedCount);

  // Encouraging quote based on completed count
  const getEncouragementQuote = (count: number) => {
    if (count === 0) return "Hành trình vạn dặm khởi đầu từ một bước chân. Hãy bắt đầu chọn thói quen nhỏ và đánh dấu ngày đầu tiên nhé!";
    if (count <= 5) return "Tuyệt vời! Những bước đi đầu tiên luôn cần nhiều sự can đảm nhất. Hãy giữ vững ngọn lửa không áp lực này nhé!";
    if (count <= 12) return "Bạn đang làm rất tốt! Sự bền bỉ thầm lặng của bạn là liều thuốc phục hồi tốt nhất cho cả cơ thể và trí óc.";
    if (count <= 20) return "Thật kỳ diệu! Thói quen sinh hoạt mới đang dần hòa quyện tự nhiên vào nhịp sống của bạn rồi đấy.";
    if (count < 30) return "Chỉ còn một chút nữa thôi! Cùng tiến lên cán mốc 30 ngày và tự hào mỉm cười về hành trình tuyệt hảo này nào!";
    return "Xuất sắc! Bạn đã hoàn thành trọn vẹn 30 ngày rèn luyện sức khỏe vàng. Bạn chính là tấm gương sáng cho mọi học sinh!";
  };

  return (
    <div 
      id="consistency-badge-widget" 
      className="relative rounded-3xl bg-gradient-to-b from-slate-850 via-slate-900 to-slate-850 border border-slate-750 p-5 sm:p-7 shadow-2xl space-y-6 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-xs font-black bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            <Award className="w-3.5 h-3.5 animate-bounce text-emerald-400" />
            <span>HUY HIỆU BỀN BỈ (CONSISTENCY BADGE)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <span>Chuỗi Thói Quen Lành Mạnh</span>
            <span className="text-xl">🔥</span>
          </h2>
          <p className="text-xs text-slate-400">
            Rèn luyện sức khỏe từng ngày một cách tự nhiên, thoải mái, hoàn toàn không áp lực!
          </p>
        </div>

        {/* Plan Selector Selector dropdown */}
        <div className="relative shrink-0">
          <button
            id="btn-toggle-plan-dropdown"
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center justify-between gap-2.5 px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold border border-slate-700 transition-all shadow-md w-full sm:w-auto"
          >
            <span className="truncate max-w-[180px] sm:max-w-[240px]">🎯 {currentPlan.badge}</span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-3 py-1.5 text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-700 mb-1">
                Chọn lộ trình hiển thị
              </div>
              {ROADMAP_PLANS.map(plan => (
                <button
                  key={plan.id}
                  onClick={() => {
                    setSelectedPlanId(plan.id);
                    setShowDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex flex-col gap-0.5 hover:bg-slate-700/60 transition-colors ${
                    selectedPlanId === plan.id ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-slate-300'
                  }`}
                >
                  <span className="font-extrabold truncate">{plan.badge}</span>
                  <span className="text-[10px] text-slate-400 truncate font-normal">{plan.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Grid + Stats Panel layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Left column: 30-Day Grid (8 cols on lg) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              <span>Sơ đồ 30 ngày tự giác:</span>
            </span>
            <span className="text-[10px] text-slate-400 italic">
              *Ấn trực tiếp vào mỗi vòng tròn để đánh dấu đã hoàn thành!
            </span>
          </div>

          {/* 30-Day grid */}
          <div className="grid grid-cols-6 sm:grid-cols-10 gap-2.5 sm:gap-3 p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
            {planDays.map((d) => {
              const isCompleted = d.dayCompleted;
              return (
                <button
                  key={d.day}
                  id={`btn-toggle-badge-day-${d.day}`}
                  onClick={() => handleToggleDay(d.day)}
                  className={`group relative aspect-square rounded-xl flex flex-col items-center justify-center border transition-all cursor-pointer ${
                    isCompleted
                      ? 'bg-gradient-to-br from-emerald-500/20 to-teal-600/30 border-emerald-500 text-emerald-300 shadow-md shadow-emerald-500/5 scale-100 hover:scale-105 active:scale-95'
                      : 'bg-slate-850 hover:bg-slate-800 border-slate-750 hover:border-slate-600 text-slate-400 hover:text-white hover:scale-105 active:scale-95'
                  }`}
                  title={`Ngày ${d.day}: ${d.dayTitle} - Click để thay đổi`}
                >
                  <span className="text-[10px] font-mono leading-none font-bold">
                    {d.day}
                  </span>
                  <span className="mt-1 leading-none text-xs">
                    {isCompleted ? (
                      <span className="text-[10px] sm:text-xs">⭐</span>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-slate-400 block" />
                    )}
                  </span>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-36 p-2 rounded-lg bg-slate-950 text-[10px] text-slate-200 border border-slate-700 text-center shadow-xl leading-relaxed z-30">
                    <span className="font-bold block text-emerald-400">Ngày {d.day}</span>
                    <span className="block truncate font-medium">{d.dayTitle}</span>
                    <span className="block mt-0.5 text-slate-400">{isCompleted ? 'Đã hoàn thành ✅' : 'Ấn để lưu thói quen'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action buttons under grid */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              id="btn-badge-quick-complete"
              onClick={handleQuickCompleteNext}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-black shadow-lg shadow-sky-950/25 transition-all hover:scale-[1.02] active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-sky-200 animate-spin" />
              <span>Đánh dấu nhanh hôm nay</span>
            </button>

            {onNavigateToRoadmap && (
              <button
                id="btn-badge-go-to-roadmap"
                onClick={onNavigateToRoadmap}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white text-xs font-extrabold border border-slate-700 transition-all hover:scale-105 active:scale-95"
              >
                <span>Xem chi tiết Lịch Trình 30 ngày</span>
                <ChevronRight className="w-4 h-4 text-emerald-400" />
              </button>
            )}
          </div>
        </div>

        {/* Right column: Dynamic Badge & Stats Panel (4 cols on lg) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          
          {/* Consistency Badge Display card */}
          <div className={`p-5 rounded-2xl border bg-gradient-to-b ${badgeInfo.bgLight} ${badgeInfo.border} flex flex-col items-center text-center space-y-3 relative overflow-hidden flex-1`}>
            {/* Top decorative badge */}
            <div className="absolute top-2 right-2 text-lg">✨</div>
            
            <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${badgeInfo.color} flex items-center justify-center text-3xl shadow-xl border border-white/20 animate-pulse`}>
              <span>{badgeInfo.emoji}</span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{badgeInfo.sub}</span>
              <h4 className={`text-base sm:text-lg font-black bg-gradient-to-r ${badgeInfo.color} bg-clip-text text-transparent`}>
                {badgeInfo.title}
              </h4>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              {badgeInfo.desc}
            </p>

            <div className="w-full bg-slate-950/50 p-2.5 rounded-xl border border-slate-800 text-left space-y-1 mt-1">
              <span className="text-[9px] font-black text-slate-400 uppercase block">Tiến trình rèn luyện</span>
              <div className="flex items-center justify-between text-xs font-black">
                <span className="text-emerald-400">{completedCount}/30 ngày</span>
                <span className="text-sky-400">{completionPercentage}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                <div 
                  className={`h-full bg-gradient-to-r ${badgeInfo.color} transition-all duration-500`}
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
              {badgeInfo.nextText}
            </p>
          </div>

          {/* Quick Streak Stats list */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                <Flame className="w-5 h-5 fill-orange-500/20" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Chuỗi hiện tại</span>
                <span className="text-sm font-black text-white">{currentStreak} ngày 🔥</span>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
                <Trophy className="w-5 h-5 fill-yellow-500/20" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Kỷ lục lâu nhất</span>
                <span className="text-sm font-black text-white">{maxStreak} ngày 🏆</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Toast feedback and Pressure-free message */}
      <div className="pt-3 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-300 relative z-10">
        
        {/* Dynamic toast notification */}
        <div className="flex items-center gap-2 min-h-[24px]">
          {successMessage ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-bold animate-in fade-in slide-in-from-bottom-2 duration-200">
              <Smile className="w-4 h-4 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-slate-400">
              <Info className="w-3.5 h-3.5 text-sky-400" />
              <span className="italic">{getEncouragementQuote(completedCount)}</span>
            </div>
          )}
        </div>

        {/* Comforting pressure-free message */}
        <div className="bg-slate-800/40 p-2.5 rounded-xl border border-slate-750 max-w-sm text-[11px] leading-relaxed italic text-slate-300 flex gap-2">
          <span>🌱</span>
          <span>
            <strong>Đồng hành nhẹ nhàng:</strong> Nếu nhỡ mất 1 ngày, không sao cả! Hãy cứ tiếp tục gạch đầu dòng ngày tiếp theo. Sự tích lũy của bạn mới là quan trọng nhất!
          </span>
        </div>
      </div>
    </div>
  );
};
