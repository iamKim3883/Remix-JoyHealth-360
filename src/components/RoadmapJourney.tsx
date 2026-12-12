import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ROADMAP_PLANS, generateDailyReport } from '../data/roadmapData';
import { FAMILIAR_MEAL_SUBSTITUTIONS } from '../data/calorieDatabase';
import { RoadmapPlan, RoadmapDay, AssessmentResult, SectionType } from '../types';
import { CalorieSearchModal } from './CalorieSearchModal';
import { 
  Calendar, 
  CheckCircle2, 
  Circle, 
  Flame, 
  Droplet, 
  Footprints, 
  Moon, 
  Sparkles, 
  Award, 
  ArrowRight, 
  RotateCcw, 
  Coffee, 
  Sun, 
  Sunset, 
  Heart, 
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  FileText,
  ArrowLeft,
  RefreshCw,
  PlusCircle,
  Search,
  Check,
  ShieldAlert,
  Utensils,
  Target,
  ClipboardCheck
} from 'lucide-react';
import { JourneyStepper } from './JourneyStepper';

const MEAL_CLASSIFICATION_MAP: Record<string, { tag: string; color: string; desc: string; icon: string }> = {
  // Breakfast
  bf_alt_1: { tag: 'Giàu Đạm Sạch', color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30', desc: 'Ức gà chứa đạm chất lượng cao giúp tăng trưởng chiều cao tối ưu.', icon: '🍗' },
  bf_alt_2: { tag: 'Bổ Não & Tập Trung', color: 'from-blue-500/20 to-indigo-500/10 text-blue-300 border-blue-500/30', desc: 'Trứng giàu Choline hỗ trợ dẫn truyền thần kinh, tăng khả năng nhớ bài.', icon: '🧠' },
  bf_alt_3: { tag: 'Êm Dịu Dạ Dày', color: 'from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-500/30', desc: 'Yến mạch dồi dào chất xơ hòa tan giúp ổn định tiêu hóa, tránh đầy hơi.', icon: '🥣' },
  bf_alt_4: { tag: 'Canxi & Phát Triển Xương', color: 'from-rose-500/20 to-pink-500/10 text-rose-300 border-rose-500/30', desc: 'Chả cá biển tự nhiên chứa dồi dào Omega-3 và lượng Canxi dồi dào.', icon: '🐟' },
  
  // Lunch
  lc_alt_1: { tag: 'Năng Lượng Bền Bỉ', color: 'from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-500/30', desc: 'Nguồn đạm nạc cùng tinh bột nạp calo đầy đủ cho hoạt động cả chiều.', icon: '🔋' },
  lc_alt_2: { tag: 'DHA Phát Triển Trí Tuệ', color: 'from-blue-500/20 to-indigo-500/10 text-blue-300 border-blue-500/30', desc: 'Cá hồi dồi dào DHA quý giá, bảo vệ thị lực khỏi căng thẳng mỏi mắt.', icon: '🧠' },
  lc_alt_3: { tag: 'Giàu Chất Xơ & Kháng Khuẩn', color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30', desc: 'Phối hợp nhiều xà lách, dưa leo tươi cung cấp vitamin C và chất xơ.', icon: '🥗' },
  lc_alt_4: { tag: 'Bổ Máu & Chống Mỏi Mắt', color: 'from-rose-500/20 to-pink-500/10 text-rose-300 border-rose-500/30', desc: 'Thịt bò thăn cung cấp sắt sinh học ngăn ngừa mệt mỏi, uể oải học đường.', icon: '🩸' },

  // Snack
  sn_alt_1: { tag: 'Probiotics Men Sông', color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30', desc: 'Men sống giúp thiết lập hệ vi sinh đường ruột khỏe mạnh hơn.', icon: '🥛' },
  sn_alt_2: { tag: 'An Thần & Giảm Áp Lực', color: 'from-blue-500/20 to-indigo-500/10 text-blue-300 border-blue-500/30', desc: 'Hạt sen và đậu đỏ xoa dịu căng thẳng hệ thần kinh, hỗ trợ tập trung.', icon: '🪷' },
  sn_alt_3: { tag: 'Điện Giải & Cấp Nước', color: 'from-cyan-500/20 to-teal-500/10 text-cyan-300 border-cyan-500/30', desc: 'Dưa hấu và bơ bổ sung nước, vitamin E tự nhiên bù đắp năng lượng nhanh.', icon: '🥑' },

  // Dinner
  dn_alt_1: { tag: 'Nhẹ Bụng Dễ Tiêu', color: 'from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-500/30', desc: 'Dạng súp gà lỏng ấm giúp hệ tiêu hóa nghỉ ngơi tốt trước giờ đi ngủ.', icon: '🍲' },
  dn_alt_2: { tag: 'Thanh Nhiệt & Độc Tố', color: 'from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30', desc: 'Khổ qua và đậu phụ hỗ trợ thanh lọc gan, ngăn ngừa nóng trong người.', icon: '🌱' },
  dn_alt_3: { tag: 'Bổ Sung Kẽm Sâu Giấc', color: 'from-purple-500/20 to-indigo-500/10 text-purple-300 border-purple-500/30', desc: 'Tôm ram dồi dào kẽm và canxi hỗ trợ tạo giấc ngủ sâu, hồi phục thể lực.', icon: '🦐' }
};

const MEAL_EDUCATION_TIPS: Record<'breakfast' | 'lunch' | 'snack' | 'dinner', { title: string; fact: string; icon: string }> = {
  breakfast: {
    title: 'Kiến Thức Bữa Sáng Học Đường',
    fact: 'Bữa sáng học sinh cần tinh bột phức hợp & đạm dồi dào giúp ổn định lượng đường trong máu, cung cấp năng lượng ổn định cho não hoạt động liên tục suốt 4 - 5 tiết học sáng.',
    icon: '☀️'
  },
  lunch: {
    title: 'Khoa Học Dinh Dưỡng Bữa Trưa',
    fact: 'Bữa trưa là thời điểm nạp lại năng lượng lớn nhất. Việc ăn nhiều rau xanh và protein chất lượng cao sẽ ngăn ngừa hiện tượng tụt huyết áp và buồn ngủ trong giờ học buổi chiều.',
    icon: '🕛'
  },
  snack: {
    title: 'Tối Ưu Hoá Năng Lượng Bữa Xế',
    fact: 'Bữa phụ lúc 15h - 16h giúp bù đắp năng lượng thiếu hụt. Hãy chọn các thực phẩm tự nhiên thanh mát, tránh xa các món ăn vặt lề đường nhiều dầu mỡ làm trì trệ trí não.',
    icon: '🍪'
  },
  dinner: {
    title: 'Chế Độ Ăn Tối Phục Hồi Thể Lực',
    fact: 'Bữa tối nên cách giờ ngủ 2.5 tiếng, ưu tiên thức ăn dễ tiêu và giàu chất khoáng (như Kẽm, Magiê). Điều này thúc đẩy tuyến yên sản sinh hormone tăng trưởng chiều cao vượt trội khi ngủ.',
    icon: '🌙'
  }
};

interface RoadmapJourneyProps {
  selectedRoadmapId: string;
  onSelectRoadmap: (planId: string) => void;
  onNavigateBack?: () => void;
  onNavigate?: (section: SectionType) => void;
  savedResult?: AssessmentResult | null;
}

export const RoadmapJourney: React.FC<RoadmapJourneyProps> = ({ 
  selectedRoadmapId, 
  onSelectRoadmap,
  onNavigateBack,
  onNavigate,
  savedResult
}) => {
  // 1. Current Plan State
  const [currentPlan, setCurrentPlan] = useState<RoadmapPlan>(() => {
    const found = ROADMAP_PLANS.find((p) => p.id === selectedRoadmapId);
    return found || ROADMAP_PLANS[0];
  });

  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [isCalorieModalOpen, setIsCalorieModalOpen] = useState<boolean>(false);
  const [activeSubstitutionMeal, setActiveSubstitutionMeal] = useState<'breakfast' | 'lunch' | 'snack' | 'dinner' | null>(null);

  // Load Days safely from localStorage or default template
  const [planDays, setPlanDays] = useState<RoadmapDay[]>(() => {
    try {
      const storageKey = `joyhit_roadmap_${selectedRoadmapId}`;
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 30) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read initial days from localStorage');
    }
    const found = ROADMAP_PLANS.find((p) => p.id === selectedRoadmapId) || ROADMAP_PLANS[0];
    return found.days;
  });

  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [activeReport, setActiveReport] = useState<any | null>(null);

  // Sync state cleanly when selectedRoadmapId changes from parent
  useEffect(() => {
    const found = ROADMAP_PLANS.find((p) => p.id === selectedRoadmapId);
    if (found) {
      setCurrentPlan(found);
      const storageKey = `joyhit_roadmap_${selectedRoadmapId}`;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length === 30) {
            setPlanDays(parsed);
            return;
          }
        }
      } catch (e) {}
      setPlanDays(found.days);
    }
  }, [selectedRoadmapId]);

  // Local state for typed replacement meals & feelings log
  const [typedReplacement, setTypedReplacement] = useState<Record<string, string>>({});

  // Sync inputs with selectedDay changes
  useEffect(() => {
    const dayData = planDays.find(d => d.day === selectedDayNumber);
    if (dayData) {
      setTypedReplacement(prev => ({
        ...prev,
        [`diary_todo_day_${selectedDayNumber}`]: dayData.userNote || '',
        [`diary_feeling_day_${selectedDayNumber}`]: (dayData as any).userFeeling || '',
        breakfast: dayData.meals.breakfast.replacementMeal || '',
        lunch: dayData.meals.lunch.replacementMeal || '',
        snack: dayData.meals.snack.replacementMeal || '',
        dinner: dayData.meals.dinner.replacementMeal || ''
      }));
    }
  }, [selectedDayNumber]);

  // Unified save to state and localStorage
  const savePlanDays = (newDays: RoadmapDay[]) => {
    setPlanDays(newDays);
    try {
      localStorage.setItem(`joyhit_roadmap_${currentPlan.id}`, JSON.stringify(newDays));
    } catch (e) {
      console.warn('Could not save to localStorage');
    }
  };

  const activeDay = planDays.find((d) => d.day === selectedDayNumber) || planDays[0];

  // Submit custom replacement meal details & generate comments
  const handleSaveReplacementDetails = (
    mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner',
    text: string,
    isSkipped: boolean
  ) => {
    // Generate intelligent advice
    let feedback = '';
    if (isSkipped) {
      feedback = 'Ghi nhận từ hệ thống: Học sinh đã Bỏ Bữa. Nhận xét: Bỏ bữa học tập có thể làm giảm năng lượng cơ thể. Hãy cố gắng ăn đúng giờ và bù đắp đủ dinh dưỡng nhé!';
    } else if (text.trim()) {
      const txt = text.toLowerCase();
      if (txt.includes('rau') || txt.includes('salát') || txt.includes('salad') || txt.includes('canh') || txt.includes('quả') || txt.includes('trái cây') || txt.includes('súp') || txt.includes('khoai') || txt.includes('cháo')) {
        feedback = `Ghi nhận thực đơn thay thế: "${text}". Nhận xét từ JoyHealth: Lựa chọn rất thanh đạm, giàu xơ và vitamin! Đây là một thực đơn thay thế tuyệt vời hỗ trợ thải độc ruột.`;
      } else if (txt.includes('mì tôm') || txt.includes('fastfood') || txt.includes('gà rán') || txt.includes('pizza') || txt.includes('hamburger') || txt.includes('bánh ngọt') || txt.includes('nước ngọt') || txt.includes('snack')) {
        feedback = `Ghi nhận thực đơn thay thế: "${text}". Nhận xét từ JoyHealth: Món ăn này chứa nhiều calo rỗng và chất béo bão hòa. Hãy uống thêm nước ấm và bổ sung thêm rau xanh cho bữa tiếp theo nhé!`;
      } else {
        feedback = `Ghi nhận thực đơn thay thế: "${text}". Nhận xét từ JoyHealth: Ghi nhận thực đơn sạch sẽ, cân bằng. Tiếp tục rèn luyện lộ trình tốt bạn nhé!`;
      }
    }

    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          meals: {
            ...d.meals,
            [mealType]: {
              ...d.meals[mealType],
              completed: false, // marked as not completed original
              replacementMeal: isSkipped ? '' : text,
              skipped: isSkipped,
              aiFeedback: feedback
            }
          }
        };
      }
      return d;
    });
    savePlanDays(updated);
  };

  // Toggle meal completion
  const handleToggleMeal = (mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner', status: boolean) => {
    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          meals: {
            ...d.meals,
            [mealType]: {
              ...d.meals[mealType],
              completed: status
            }
          }
        };
      }
      return d;
    });
    savePlanDays(updated);
  };

  // Substitute a meal with familiar Vietnamese household options
  const handleSubstituteMeal = (mealType: 'breakfast' | 'lunch' | 'snack' | 'dinner', altOption: { name: string; calories: number; ingredients: string; nutrients: string }) => {
    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          meals: {
            ...d.meals,
            [mealType]: {
              ...d.meals[mealType],
              name: altOption.name,
              calories: altOption.calories,
              ingredients: altOption.ingredients,
              nutrients: altOption.nutrients
            }
          }
        };
      }
      return d;
    });
    savePlanDays(updated);
    setActiveSubstitutionMeal(null);
  };

  // Apply custom food item from Global Calorie Search Modal
  const handleApplyCustomFoodToMeal = (foodName: string, calories: number, ingredients: string) => {
    if (!activeSubstitutionMeal) return;
    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          meals: {
            ...d.meals,
            [activeSubstitutionMeal]: {
              ...d.meals[activeSubstitutionMeal],
              name: foodName,
              calories: calories,
              ingredients: ingredients,
              nutrients: 'Đã tùy chỉnh từ Công Cụ Tra Cứu Calo Toàn Cầu'
            }
          }
        };
      }
      return d;
    });
    savePlanDays(updated);
    setActiveSubstitutionMeal(null);
  };

  // Toggle daily goal
  const handleToggleGoal = (status: boolean) => {
    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          goal: {
            ...d.goal,
            completed: status
          }
        };
      }
      return d;
    });
    savePlanDays(updated);
  };

  // Handle note change
  const handleNoteChange = (note: string) => {
    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          userNote: note
        };
      }
      return d;
    });
    savePlanDays(updated);
  };

  // Submit day and generate instant report
  const handleCompleteDayAndGenerateReport = () => {
    const report = generateDailyReport(activeDay);

    const updated = planDays.map((d) => {
      if (d.day === selectedDayNumber) {
        return {
          ...d,
          dayCompleted: true,
          dailyReport: report
        };
      }
      return d;
    });

    savePlanDays(updated);
    setActiveReport(report);
    setShowReportModal(true);

    if (report.completionRate >= 60) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}
    }
  };

  // Reset current roadmap
  const handleResetPlan = () => {
    if (window.confirm('Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ 30 ngày của lộ trình này?')) {
      const freshDays = currentPlan.days.map((d) => ({
        ...d,
        meals: {
          breakfast: { ...d.meals.breakfast, completed: false },
          lunch: { ...d.meals.lunch, completed: false },
          snack: { ...d.meals.snack, completed: false },
          dinner: { ...d.meals.dinner, completed: false }
        },
        goal: { ...d.goal, completed: false },
        dayCompleted: false,
        dailyReport: undefined,
        userNote: ''
      }));
      savePlanDays(freshDays);
      setSelectedDayNumber(1);
    }
  };

  // Overall Stats
  const completedDaysCount = planDays.filter((d) => d.dayCompleted).length;
  const monthProgress = Math.round((completedDaysCount / 30) * 100);

  const totalCaloriesTracked = planDays.reduce((acc, d) => {
    let dayCal = 0;
    if (d.meals.breakfast.completed) dayCal += d.meals.breakfast.calories;
    if (d.meals.lunch.completed) dayCal += d.meals.lunch.calories;
    if (d.meals.snack.completed) dayCal += d.meals.snack.calories;
    if (d.meals.dinner.completed) dayCal += d.meals.dinner.calories;
    return acc + dayCal;
  }, 0);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* MANDATORY JOURNEY STEPPER (BƯỚC 3/3) */}
      <JourneyStepper
        currentStep={3}
        onNavigate={onNavigate || (() => {})}
        hasAssessmentResult={!!savedResult}
      />

      {/* 1. TOP BACK & GLOBAL CALORIE SEARCH HEADER */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {onNavigateBack && (
          <button
            onClick={onNavigateBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 text-xs sm:text-sm font-bold shadow-md transition-all self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>← Quay Lại Không Gian Chính</span>
          </button>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          {/* RETEST BUTTON: BÀI TEST KIỂM TRA LẠI SAU 30 NGÀY */}
          {onNavigate && (
            <button
              id="btn-retest-30-days"
              onClick={() => onNavigate('assessment')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-pink-300 hover:text-white border border-pink-500/40 text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
              title="Làm bài kiểm tra lại để đối chiếu sự cải thiện sau 30 ngày rèn luyện"
            >
              <RotateCcw className="w-4 h-4 text-pink-400" />
              <span>Bài Test Kiểm Tra Lại (Retest)</span>
            </button>
          )}

          <button
            onClick={() => setIsCalorieModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-xs sm:text-sm shadow-xl transition-all cursor-pointer"
          >
            <Flame className="w-4 h-4 fill-current text-slate-950" />
            <span>🔥 TRA CỨU &amp; TÍNH CALO MÓN ĂN</span>
          </button>
        </div>
      </div>

      {/* 2. JOURNEY GATE: BẮT BUỘC THEO HÀNH TRÌNH NẾU CHƯA CÓ KẾT QUẢ TEST */}
      {!savedResult ? (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-950/70 via-slate-900 to-rose-950/70 border-2 border-amber-500/50 shadow-2xl space-y-4 text-center">
          <div className="w-16 h-16 rounded-3xl bg-amber-500/20 text-amber-300 mx-auto flex items-center justify-center text-3xl border border-amber-500/40 shadow-inner">
            🔒
          </div>
          <div className="space-y-1.5 max-w-2xl mx-auto">
            <span className="text-xs font-black text-amber-400 uppercase tracking-wider block">
              BẮT BUỘC PHẢI ĐI THEO HÀNH TRÌNH
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Cần Hoàn Thành: 2. Nhìn Nhận Thói Quen Trước
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Hành trình 30 ngày cần được thiết kế riêng để đảo ngược và thay đổi chính xác các nguy cơ sức khỏe &amp; tâm lý phát hiện từ bài test của bạn. Hãy hoàn thành khảo sát 2. Nhìn Nhận Thói Quen để lộ trình được kích hoạt tối ưu nhất nhé!
            </p>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            {onNavigate && (
              <button
                onClick={() => onNavigate('assessment')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white font-black text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Làm Bài Test: 2. Nhìn Nhận Thói Quen Ngay ➔</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* PERSONALIZED ASSESSMENT RESULT & DIAGNOSED RISKS TARGETED FOR CHANGE */
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-indigo-500/20">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold shrink-0 border border-indigo-500/30">
                <Heart className="w-5 h-5 fill-current text-indigo-400" />
              </span>
              <div>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                  Dữ Liệu Đã Lưu Từ: 2. Nhìn Nhận Thói Quen
                </span>
                <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <span>Hồ sơ: {savedResult.profileTitle}</span>
                  {savedResult.ratingBadge && (
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                      {savedResult.ratingBadge.title}
                    </span>
                  )}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-center">
              <span className="px-3 py-1 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-slate-950 font-black text-xs shadow-md">
                Tổng Điểm: {savedResult.totalScore} / 80 điểm
              </span>
              {onNavigate && (
                <button
                  onClick={() => onNavigate('assessment')}
                  className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all border border-slate-700 cursor-pointer"
                >
                  Khảo sát lại
                </button>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {savedResult.profileSummary}
          </p>
        </div>
      )}

      {/* RETEST CALLOUT: KHI HOÀN THÀNH 30 NGÀY HOẶC MUỐN KIỂM TRA LẠI */}
      <div className={`p-5 rounded-3xl border transition-all ${
        completedDaysCount >= 30 
          ? 'bg-gradient-to-r from-emerald-950 via-teal-950 to-pink-950 border-2 border-emerald-400 shadow-2xl'
          : 'bg-slate-900/60 border border-slate-800'
      } flex flex-col sm:flex-row items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-300 flex items-center justify-center shrink-0 border border-pink-500/30">
            <RotateCcw className="w-6 h-6 text-pink-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-pink-400 uppercase tracking-wider">
                {completedDaysCount >= 30 ? '🎉 ĐÃ HOÀN THÀNH 30 NGÀY' : 'HÀNH TRÌNH 30 NGÀY & KIỂM TRA LẠI'}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
                {completedDaysCount}/30 ngày
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-white">
              {completedDaysCount >= 30 
                ? 'Tuyệt vời! Hãy làm bài test kiểm tra lại để đối chiếu kết quả cải thiện'
                : 'Mục tiêu: Đảo ngược các nguy cơ bài test qua 30 ngày rèn luyện, hoàn thành sẽ có bài test kiểm tra lại'}
            </h4>
            <p className="text-xs text-slate-400">
              Kiểm tra lại xem điểm số, thói quen và các chỉ số sức khỏe &amp; tâm lý có chuyển biến tích cực không!
            </p>
          </div>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate('assessment')}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white font-black text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm Bài Test Kiểm Tra Lại ➔</span>
          </button>
        )}
      </div>

      {/* 3. MAIN HEADER & ROADMAP PLAN SELECTOR */}
      <div className="bg-slate-850 p-6 sm:p-8 rounded-3xl border border-slate-750 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>HÀNH TRÌNH SỨC KHOẺ – Dinh Dưỡng &amp; Rèn Luyện 30 Ngày</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Hành Trình Sức Khoẻ 30 Ngày
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Theo dõi chi tiết thực đơn từng bữa (Sáng, Trưa, Chiều, Tối kèm hàm lượng Calo), cho phép <strong className="text-amber-400">Đổi Món Thanh Đạm Quen Thuộc</strong> và tự động gửi báo cáo động viên sau khi check-in!
            </p>
          </div>

          {/* Quick Month Metrics */}
          <div className="flex items-center gap-3 self-start lg:self-center shrink-0">
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-center min-w-[120px]">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Ngày hoàn thành</span>
              <div className="text-2xl font-black text-emerald-400">{completedDaysCount}/30</div>
              <span className="text-[10px] text-slate-400">{monthProgress}% Tháng</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-center min-w-[120px]">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Calo sạch nạp vào</span>
              <div className="text-2xl font-black text-cyan-400">{totalCaloriesTracked}</div>
              <span className="text-[10px] text-slate-400">kcal đã nạp</span>
            </div>
          </div>
        </div>

        {/* Plan Switcher Pills */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Chọn lộ trình phù hợp với nhóm thể trạng của bạn:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {ROADMAP_PLANS.map((plan) => {
              const isSelected = currentPlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  onClick={() => onSelectRoadmap(plan.id)}
                  className={`text-left p-3.5 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-slate-800 to-slate-800/80 border-emerald-500 shadow-lg shadow-emerald-500/10 scale-[1.01]'
                      : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {plan.badge}
                    </span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white mt-1.5 line-clamp-1">{plan.title}</h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{plan.targetGroup}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. 30-DAY CALENDAR GRID & SELECTED DAY DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 30-Day Grid (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-850 p-5 rounded-3xl border border-slate-750 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Lịch Trình 30 Ngày</span>
              </h3>
              <span className="text-xs text-slate-400">Chọn ngày bất kỳ</span>
            </div>

            {/* 30-Day Grid */}
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
              {planDays.map((d) => {
                const isSelected = selectedDayNumber === d.day;
                const isDayDone = d.dayCompleted;

                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setSelectedDayNumber(d.day)}
                    className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-1 border transition-all ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-lg scale-105 z-10'
                        : isDayDone
                        ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/50'
                        : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-semibold leading-none">N</span>
                    <span className="text-sm sm:text-base font-black leading-tight">{d.day}</span>
                    {isDayDone && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Target Specs */}
            <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <Flame className="w-3.5 h-3.5" />
                  Mục tiêu calo:
                </span>
                <span className="font-semibold text-white">{currentPlan.calorieTarget}</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Droplet className="w-3.5 h-3.5" />
                  Mục tiêu nước:
                </span>
                <span className="font-semibold text-white">{currentPlan.waterTarget}</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Footprints className="w-3.5 h-3.5" />
                  Vận động:
                </span>
                <span className="font-semibold text-white">{currentPlan.exerciseTarget}</span>
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleResetPlan}
              className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại tiến độ lộ trình này</span>
            </button>
          </div>
        </div>

        {/* Right Column: Active Day Check-In (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-850 p-6 sm:p-8 rounded-3xl border border-slate-750 shadow-2xl space-y-6">
            
            {/* Day Title & Nav */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950">
                    NGÀY {activeDay.day} / 30
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {activeDay.focus}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {activeDay.dayTitle}
                </h3>
              </div>

              {/* Nav Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  disabled={selectedDayNumber <= 1}
                  onClick={() => setSelectedDayNumber((p) => Math.max(1, p - 1))}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 transition-colors"
                  title="Ngày trước"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  disabled={selectedDayNumber >= 30}
                  onClick={() => setSelectedDayNumber((p) => Math.min(30, p + 1))}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 transition-colors"
                  title="Ngày tiếp theo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Meals Planner Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-400" />
                  <span>Thực Đơn Dinh Dưỡng Ngày {activeDay.day}</span>
                </h4>
                <span className="text-xs text-slate-400">Chọn [Hoàn Thành] hoặc [Đổi Món]</span>
              </div>

              {/* 1. BREAKFAST */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                      <Sun className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase text-amber-400">Bữa Sáng (Nạp Năng Lượng)</span>
                      <h5 className="text-sm font-bold text-white">{activeDay.meals.breakfast.name}</h5>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{activeDay.meals.breakfast.calories} Calo</span>
                    </span>
                    <button
                      onClick={() => setActiveSubstitutionMeal(activeSubstitutionMeal === 'breakfast' ? null : 'breakfast')}
                      className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Đổi Món</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-300 pl-10">
                  <strong className="text-slate-400">Thành phần:</strong> {activeDay.meals.breakfast.ingredients}
                </p>
                <p className="text-xs text-emerald-400 pl-10">
                  <strong className="text-slate-400">Dưỡng chất:</strong> {activeDay.meals.breakfast.nutrients}
                </p>

                {/* Substitution Dropdown */}
                {activeSubstitutionMeal === 'breakfast' && (
                  <div className="ml-10 p-4 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                      <span className="text-xs font-black text-amber-400 flex items-center gap-1.5">
                        <span>🔄</span>
                        <span>Đổi Thực Đơn Sáng Khoa Học</span>
                      </span>
                      <span className="text-[10px] text-slate-500">Tự động cân bằng Calo</span>
                    </div>

                    {/* Scientific Knowledge Box */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-850 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-300">
                        <span>{MEAL_EDUCATION_TIPS.breakfast.icon}</span>
                        <span>{MEAL_EDUCATION_TIPS.breakfast.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                        {MEAL_EDUCATION_TIPS.breakfast.fact}
                      </p>
                    </div>

                    {/* Compact Classified Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {FAMILIAR_MEAL_SUBSTITUTIONS.breakfast.map((alt) => {
                        const info = MEAL_CLASSIFICATION_MAP[alt.id];
                        return (
                          <button
                            key={alt.id}
                            onClick={() => handleSubstituteMeal('breakfast', alt)}
                            className="text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 hover:border-amber-500/30 border border-slate-800 text-xs text-slate-200 transition-all flex flex-col justify-between gap-2.5 group cursor-pointer"
                          >
                            <div className="space-y-1.5 w-full">
                              <div className="flex items-start justify-between gap-1.5">
                                <span className="font-extrabold text-amber-300 group-hover:text-amber-200 transition-colors text-[11px] leading-tight">
                                  {alt.name}
                                </span>
                                {info && (
                                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-black bg-gradient-to-r border ${info.color} whitespace-nowrap shrink-0`}>
                                    {info.icon} {info.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 leading-snug">
                                <span className="font-bold text-slate-500">Thành phần:</span> {alt.ingredients}
                              </p>
                            </div>
                            
                            {info && (
                              <div className="pt-2 border-t border-slate-850 text-[9px] text-emerald-300 leading-relaxed flex items-start gap-1 w-full">
                                <span className="text-xs shrink-0">💡</span>
                                <span className="font-semibold">{info.desc}</span>
                              </div>
                            )}
                            
                            <div className="self-end text-[9px] font-bold text-amber-400/80 bg-amber-400/5 px-2 py-0.5 rounded-lg border border-amber-400/10">
                              🔥 {alt.calories} calo
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Checkboxes: Hoàn thành / Không hoàn thành */}
                <div className="pt-2 pl-10 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleMeal('breakfast', true)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeDay.meals.breakfast.completed
                        ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hoàn Thành</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleMeal('breakfast', false)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      !activeDay.meals.breakfast.completed
                        ? 'bg-slate-800 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Circle className="w-4 h-4" />
                    <span>Chưa Hoàn Thành</span>
                  </button>
                </div>

                {/* Question Section for non-completed Breakfast */}
                {!activeDay.meals.breakfast.completed && (
                  <div className="ml-10 mt-3 p-4 rounded-2xl bg-slate-950 border border-rose-500/20 space-y-3.5 text-xs">
                    <div className="flex items-center gap-1.5 text-rose-300 font-bold">
                      <span className="text-base">📋</span>
                      <span>Khảo sát bổ sung khi chưa hoàn thành bữa Sáng:</span>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[11px] font-semibold text-slate-300">
                        1. Thực đơn thay thế của bạn là gì? (Tự luận)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Nhập món ăn bạn dùng để thay thế..."
                          value={typedReplacement['breakfast'] || activeDay.meals.breakfast.replacementMeal || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTypedReplacement(prev => ({ ...prev, breakfast: val }));
                          }}
                          className="flex-1 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveReplacementDetails('breakfast', typedReplacement['breakfast'] || '', false)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs transition-all shrink-0 cursor-pointer"
                        >
                          Gửi nhận xét
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-300">2. Bỏ bữa ăn này hoàn toàn?</span>
                        <span className="text-[10px] text-slate-400">Ghi nhận vào hệ thống nếu nhịn ăn sáng</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTypedReplacement(prev => ({ ...prev, breakfast: '' }));
                          handleSaveReplacementDetails('breakfast', '', true);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          activeDay.meals.breakfast.skipped
                            ? 'bg-rose-500 text-slate-950'
                            : 'bg-slate-900 text-rose-400 hover:bg-rose-950/30 border border-rose-500/20'
                        }`}
                      >
                        {activeDay.meals.breakfast.skipped ? '✓ Đã Ghi Nhận Bỏ Bữa' : 'Báo Cáo Bỏ Bữa'}
                      </button>
                    </div>

                    {activeDay.meals.breakfast.aiFeedback && (
                      <div className="mt-2.5 p-3 rounded-xl bg-slate-900 border border-slate-850 text-emerald-300 font-semibold text-[11px] leading-relaxed">
                        ✨ {activeDay.meals.breakfast.aiFeedback}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 2. LUNCH */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Sun className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase text-emerald-400">Bữa Trưa (Phục Hồi Sức Lực)</span>
                      <h5 className="text-sm font-bold text-white">{activeDay.meals.lunch.name}</h5>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{activeDay.meals.lunch.calories} Calo</span>
                    </span>
                    <button
                      onClick={() => setActiveSubstitutionMeal(activeSubstitutionMeal === 'lunch' ? null : 'lunch')}
                      className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Đổi Món</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-300 pl-10">
                  <strong className="text-slate-400">Thành phần:</strong> {activeDay.meals.lunch.ingredients}
                </p>
                <p className="text-xs text-emerald-400 pl-10">
                  <strong className="text-slate-400">Dưỡng chất:</strong> {activeDay.meals.lunch.nutrients}
                </p>

                {/* Substitution Dropdown */}
                {activeSubstitutionMeal === 'lunch' && (
                  <div className="ml-10 p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                      <span className="text-xs font-black text-emerald-400 flex items-center gap-1.5">
                        <span>🔄</span>
                        <span>Đổi Thực Đơn Trưa Khoa Học</span>
                      </span>
                      <span className="text-[10px] text-slate-500">Tự động cân bằng Calo</span>
                    </div>

                    {/* Scientific Knowledge Box */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-850 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-300">
                        <span>{MEAL_EDUCATION_TIPS.lunch.icon}</span>
                        <span>{MEAL_EDUCATION_TIPS.lunch.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                        {MEAL_EDUCATION_TIPS.lunch.fact}
                      </p>
                    </div>

                    {/* Compact Classified Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {FAMILIAR_MEAL_SUBSTITUTIONS.lunch.map((alt) => {
                        const info = MEAL_CLASSIFICATION_MAP[alt.id];
                        return (
                          <button
                            key={alt.id}
                            onClick={() => handleSubstituteMeal('lunch', alt)}
                            className="text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 hover:border-emerald-500/30 border border-slate-800 text-xs text-slate-200 transition-all flex flex-col justify-between gap-2.5 group cursor-pointer"
                          >
                            <div className="space-y-1.5 w-full">
                              <div className="flex items-start justify-between gap-1.5">
                                <span className="font-extrabold text-emerald-300 group-hover:text-emerald-200 transition-colors text-[11px] leading-tight">
                                  {alt.name}
                                </span>
                                {info && (
                                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-black bg-gradient-to-r border ${info.color} whitespace-nowrap shrink-0`}>
                                    {info.icon} {info.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 leading-snug">
                                <span className="font-bold text-slate-500">Thành phần:</span> {alt.ingredients}
                              </p>
                            </div>
                            
                            {info && (
                              <div className="pt-2 border-t border-slate-850 text-[9px] text-emerald-300 leading-relaxed flex items-start gap-1 w-full">
                                <span className="text-xs shrink-0">💡</span>
                                <span className="font-semibold">{info.desc}</span>
                              </div>
                            )}
                            
                            <div className="self-end text-[9px] font-bold text-emerald-400/80 bg-emerald-400/5 px-2 py-0.5 rounded-lg border border-emerald-400/10">
                              🔥 {alt.calories} calo
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-2 pl-10 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleMeal('lunch', true)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeDay.meals.lunch.completed
                        ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hoàn Thành</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleMeal('lunch', false)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      !activeDay.meals.lunch.completed
                        ? 'bg-slate-800 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Circle className="w-4 h-4" />
                    <span>Chưa Hoàn Thành</span>
                  </button>
                </div>

                {/* Question Section for non-completed Lunch */}
                {!activeDay.meals.lunch.completed && (
                  <div className="ml-10 mt-3 p-4 rounded-2xl bg-slate-950 border border-rose-500/20 space-y-3.5 text-xs">
                    <div className="flex items-center gap-1.5 text-rose-300 font-bold">
                      <span className="text-base">📋</span>
                      <span>Khảo sát bổ sung khi chưa hoàn thành bữa Trưa:</span>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[11px] font-semibold text-slate-300">
                        1. Thực đơn thay thế của bạn là gì? (Tự luận)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Nhập món ăn bạn dùng để thay thế..."
                          value={typedReplacement['lunch'] || activeDay.meals.lunch.replacementMeal || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTypedReplacement(prev => ({ ...prev, lunch: val }));
                          }}
                          className="flex-1 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveReplacementDetails('lunch', typedReplacement['lunch'] || '', false)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs transition-all shrink-0 cursor-pointer"
                        >
                          Gửi nhận xét
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-300">2. Bỏ bữa ăn này hoàn toàn?</span>
                        <span className="text-[10px] text-slate-400">Ghi nhận vào hệ thống nếu nhịn ăn trưa</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTypedReplacement(prev => ({ ...prev, lunch: '' }));
                          handleSaveReplacementDetails('lunch', '', true);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          activeDay.meals.lunch.skipped
                            ? 'bg-rose-500 text-slate-950'
                            : 'bg-slate-900 text-rose-400 hover:bg-rose-950/30 border border-rose-500/20'
                        }`}
                      >
                        {activeDay.meals.lunch.skipped ? '✓ Đã Ghi Nhận Bỏ Bữa' : 'Báo Cáo Bỏ Bữa'}
                      </button>
                    </div>

                    {activeDay.meals.lunch.aiFeedback && (
                      <div className="mt-2.5 p-3 rounded-xl bg-slate-900 border border-slate-850 text-emerald-300 font-semibold text-[11px] leading-relaxed">
                        ✨ {activeDay.meals.lunch.aiFeedback}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 3. SNACK */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                      <Coffee className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase text-cyan-400">Bữa Xế (Thanh Lọc Ruột)</span>
                      <h5 className="text-sm font-bold text-white">{activeDay.meals.snack.name}</h5>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{activeDay.meals.snack.calories} Calo</span>
                    </span>
                    <button
                      onClick={() => setActiveSubstitutionMeal(activeSubstitutionMeal === 'snack' ? null : 'snack')}
                      className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Đổi Món</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-300 pl-10">
                  <strong className="text-slate-400">Thành phần:</strong> {activeDay.meals.snack.ingredients}
                </p>

                {/* Substitution Dropdown */}
                {activeSubstitutionMeal === 'snack' && (
                  <div className="ml-10 p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                      <span className="text-xs font-black text-cyan-400 flex items-center gap-1.5">
                        <span>🔄</span>
                        <span>Đổi Thực Đơn Xế Khoa Học</span>
                      </span>
                      <span className="text-[10px] text-slate-500">Tự động cân bằng Calo</span>
                    </div>

                    {/* Scientific Knowledge Box */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-850 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-cyan-300">
                        <span>{MEAL_EDUCATION_TIPS.snack.icon}</span>
                        <span>{MEAL_EDUCATION_TIPS.snack.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                        {MEAL_EDUCATION_TIPS.snack.fact}
                      </p>
                    </div>

                    {/* Compact Classified Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {FAMILIAR_MEAL_SUBSTITUTIONS.snack.map((alt) => {
                        const info = MEAL_CLASSIFICATION_MAP[alt.id];
                        return (
                          <button
                            key={alt.id}
                            onClick={() => handleSubstituteMeal('snack', alt)}
                            className="text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 hover:border-cyan-500/30 border border-slate-800 text-xs text-slate-200 transition-all flex flex-col justify-between gap-2.5 group cursor-pointer"
                          >
                            <div className="space-y-1.5 w-full">
                              <div className="flex items-start justify-between gap-1.5">
                                <span className="font-extrabold text-cyan-300 group-hover:text-cyan-200 transition-colors text-[11px] leading-tight">
                                  {alt.name}
                                </span>
                                {info && (
                                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-black bg-gradient-to-r border ${info.color} whitespace-nowrap shrink-0`}>
                                    {info.icon} {info.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 leading-snug">
                                <span className="font-bold text-slate-500">Thành phần:</span> {alt.ingredients}
                              </p>
                            </div>
                            
                            {info && (
                              <div className="pt-2 border-t border-slate-850 text-[9px] text-emerald-300 leading-relaxed flex items-start gap-1 w-full">
                                <span className="text-xs shrink-0">💡</span>
                                <span className="font-semibold">{info.desc}</span>
                              </div>
                            )}
                            
                            <div className="self-end text-[9px] font-bold text-cyan-400/80 bg-cyan-400/5 px-2 py-0.5 rounded-lg border border-cyan-400/10">
                              🔥 {alt.calories} calo
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-2 pl-10 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleMeal('snack', true)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeDay.meals.snack.completed
                        ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hoàn Thành</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleMeal('snack', false)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      !activeDay.meals.snack.completed
                        ? 'bg-slate-800 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Circle className="w-4 h-4" />
                    <span>Chưa Hoàn Thành</span>
                  </button>
                </div>

                {/* Question Section for non-completed Snack */}
                {!activeDay.meals.snack.completed && (
                  <div className="ml-10 mt-3 p-4 rounded-2xl bg-slate-950 border border-rose-500/20 space-y-3.5 text-xs">
                    <div className="flex items-center gap-1.5 text-rose-300 font-bold">
                      <span className="text-base">📋</span>
                      <span>Khảo sát bổ sung khi chưa hoàn thành bữa Xế:</span>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[11px] font-semibold text-slate-300">
                        1. Thực đơn thay thế của bạn là gì? (Tự luận)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Nhập món ăn bạn dùng để thay thế..."
                          value={typedReplacement['snack'] || activeDay.meals.snack.replacementMeal || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTypedReplacement(prev => ({ ...prev, snack: val }));
                          }}
                          className="flex-1 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveReplacementDetails('snack', typedReplacement['snack'] || '', false)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs transition-all shrink-0 cursor-pointer"
                        >
                          Gửi nhận xét
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-300">2. Bỏ bữa ăn này hoàn toàn?</span>
                        <span className="text-[10px] text-slate-400">Ghi nhận vào hệ thống nếu nhịn ăn xế</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTypedReplacement(prev => ({ ...prev, snack: '' }));
                          handleSaveReplacementDetails('snack', '', true);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          activeDay.meals.snack.skipped
                            ? 'bg-rose-500 text-slate-950'
                            : 'bg-slate-900 text-rose-400 hover:bg-rose-950/30 border border-rose-500/20'
                        }`}
                      >
                        {activeDay.meals.snack.skipped ? '✓ Đã Ghi Nhận Bỏ Bữa' : 'Báo Cáo Bỏ Bữa'}
                      </button>
                    </div>

                    {activeDay.meals.snack.aiFeedback && (
                      <div className="mt-2.5 p-3 rounded-xl bg-slate-900 border border-slate-850 text-emerald-300 font-semibold text-[11px] leading-relaxed">
                        ✨ {activeDay.meals.snack.aiFeedback}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 4. DINNER */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                      <Sunset className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase text-purple-400">Bữa Tối (Thanh Đạm Nhẹ Bụng)</span>
                      <h5 className="text-sm font-bold text-white">{activeDay.meals.dinner.name}</h5>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-purple-500/10 text-purple-300 border border-purple-500/20 text-xs font-bold">
                      <Flame className="w-3.5 h-3.5" />
                      <span>{activeDay.meals.dinner.calories} Calo</span>
                    </span>
                    <button
                      onClick={() => setActiveSubstitutionMeal(activeSubstitutionMeal === 'dinner' ? null : 'dinner')}
                      className="px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-400 border border-purple-500/30 text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Đổi Món</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-300 pl-10">
                  <strong className="text-slate-400">Thành phần:</strong> {activeDay.meals.dinner.ingredients}
                </p>

                {/* Substitution Dropdown */}
                {activeSubstitutionMeal === 'dinner' && (
                  <div className="ml-10 p-4 rounded-2xl bg-slate-950 border border-purple-500/30 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-900">
                      <span className="text-xs font-black text-purple-400 flex items-center gap-1.5">
                        <span>🔄</span>
                        <span>Đổi Thực Đơn Tối Khoa Học</span>
                      </span>
                      <span className="text-[10px] text-slate-500">Tự động cân bằng Calo</span>
                    </div>

                    {/* Scientific Knowledge Box */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-850 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-purple-300">
                        <span>{MEAL_EDUCATION_TIPS.dinner.icon}</span>
                        <span>{MEAL_EDUCATION_TIPS.dinner.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                        {MEAL_EDUCATION_TIPS.dinner.fact}
                      </p>
                    </div>

                    {/* Compact Classified Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {FAMILIAR_MEAL_SUBSTITUTIONS.dinner.map((alt) => {
                        const info = MEAL_CLASSIFICATION_MAP[alt.id];
                        return (
                          <button
                            key={alt.id}
                            onClick={() => handleSubstituteMeal('dinner', alt)}
                            className="text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-850 hover:border-purple-500/30 border border-slate-800 text-xs text-slate-200 transition-all flex flex-col justify-between gap-2.5 group cursor-pointer"
                          >
                            <div className="space-y-1.5 w-full">
                              <div className="flex items-start justify-between gap-1.5">
                                <span className="font-extrabold text-purple-300 group-hover:text-purple-200 transition-colors text-[11px] leading-tight">
                                  {alt.name}
                                </span>
                                {info && (
                                  <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-black bg-gradient-to-r border ${info.color} whitespace-nowrap shrink-0`}>
                                    {info.icon} {info.tag}
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 leading-snug">
                                <span className="font-bold text-slate-500">Thành phần:</span> {alt.ingredients}
                              </p>
                            </div>
                            
                            {info && (
                              <div className="pt-2 border-t border-slate-850 text-[9px] text-emerald-300 leading-relaxed flex items-start gap-1 w-full">
                                <span className="text-xs shrink-0">💡</span>
                                <span className="font-semibold">{info.desc}</span>
                              </div>
                            )}
                            
                            <div className="self-end text-[9px] font-bold text-purple-400/80 bg-purple-400/5 px-2 py-0.5 rounded-lg border border-purple-400/10">
                              🔥 {alt.calories} calo
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="pt-2 pl-10 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleMeal('dinner', true)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeDay.meals.dinner.completed
                        ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hoàn Thành</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleMeal('dinner', false)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      !activeDay.meals.dinner.completed
                        ? 'bg-slate-800 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Circle className="w-4 h-4" />
                    <span>Chưa Hoàn Thành</span>
                  </button>
                </div>

                {/* Question Section for non-completed Dinner */}
                {!activeDay.meals.dinner.completed && (
                  <div className="ml-10 mt-3 p-4 rounded-2xl bg-slate-950 border border-rose-500/20 space-y-3.5 text-xs">
                    <div className="flex items-center gap-1.5 text-rose-300 font-bold">
                      <span className="text-base">📋</span>
                      <span>Khảo sát bổ sung khi chưa hoàn thành bữa Tối:</span>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[11px] font-semibold text-slate-300">
                        1. Thực đơn thay thế của bạn là gì? (Tự luận)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Nhập món ăn bạn dùng để thay thế..."
                          value={typedReplacement['dinner'] || activeDay.meals.dinner.replacementMeal || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setTypedReplacement(prev => ({ ...prev, dinner: val }));
                          }}
                          className="flex-1 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveReplacementDetails('dinner', typedReplacement['dinner'] || '', false)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs transition-all shrink-0 cursor-pointer"
                        >
                          Gửi nhận xét
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                      <div>
                        <span className="block text-[11px] font-semibold text-slate-300">2. Bỏ bữa ăn này hoàn toàn?</span>
                        <span className="text-[10px] text-slate-400">Ghi nhận vào hệ thống nếu nhịn ăn tối</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTypedReplacement(prev => ({ ...prev, dinner: '' }));
                          handleSaveReplacementDetails('dinner', '', true);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          activeDay.meals.dinner.skipped
                            ? 'bg-rose-500 text-slate-950'
                            : 'bg-slate-900 text-rose-400 hover:bg-rose-950/30 border border-rose-500/20'
                        }`}
                      >
                        {activeDay.meals.dinner.skipped ? '✓ Đã Ghi Nhận Bỏ Bữa' : 'Báo Cáo Bỏ Bữa'}
                      </button>
                    </div>

                    {activeDay.meals.dinner.aiFeedback && (
                      <div className="mt-2.5 p-3 rounded-xl bg-slate-900 border border-slate-850 text-emerald-300 font-semibold text-[11px] leading-relaxed">
                        ✨ {activeDay.meals.dinner.aiFeedback}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Daily Goal & Exercise Target */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Footprints className="w-4 h-4 text-emerald-400" />
                  <span>Mục Tiêu Rèn Luyện Thể Lực &amp; Thói Quen Sống</span>
                </h4>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {activeDay.goal.category.toUpperCase()}
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-bold text-emerald-300">{activeDay.goal.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{activeDay.goal.target}</p>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleToggleGoal(true)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeDay.goal.completed
                      ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/30'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đã Đạt Mục Tiêu</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleGoal(false)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    !activeDay.goal.completed
                      ? 'bg-slate-800 text-rose-300 border border-rose-500/30'
                      : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <Circle className="w-4 h-4" />
                  <span>Chưa Đạt</span>
                </button>
              </div>
            </div>

            {/* Daily Note Area */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ghi Nhớ &amp; Nhật Ký Cảm Nhận Hôm Nay:</span>
              </label>
              <textarea
                value={activeDay.userNote || ''}
                onChange={(e) => handleNoteChange(e.target.value)}
                rows={2}
                placeholder="Ghi chú thể trạng, cảm giác bụng hoặc sự tiến bộ hôm nay..."
                className="w-full bg-slate-950 px-4 py-3 rounded-2xl border border-slate-800 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-all resize-none"
              />
            </div>

            {/* Complete Day Button */}
            <div className="pt-2">
              <button
                onClick={handleCompleteDayAndGenerateReport}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <Award className="w-5 h-5 stroke-[2.5]" />
                <span>NỘP BÁO CÁO &amp; NHẬN NHẬN XÉT ĐỘNG VIÊN NGÀY {activeDay.day}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECURE DIARY LOG: NHẬT KÝ LỘ TRÌNH 30 NGÀY BẢO MẬT                       */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 shadow-2xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-indigo-500/20">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold border border-indigo-500/30">
              <span className="text-xl">🏆</span>
            </span>
            <div>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">
                🔒 KHÔNG GIAN NHẬT KÝ BẢO MẬT RIÊNG TƯ
              </span>
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>Nhật Ký Học Đường Cá Nhân</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold">
                  huynhanhnguyenthi123@gmail.com
                </span>
              </h3>
            </div>
          </div>
          <span className="text-xs text-slate-400">
            Mã hoá lưu trữ cục bộ, chỉ tài khoản này truy cập được
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Form write diary */}
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-850 space-y-4">
              <span className="text-xs font-bold text-emerald-400 block">📝 Viết Nhật Ký Cho Ngày {selectedDayNumber}:</span>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-300 block">1. Lộ trình ngày hôm nay bạn đã làm gì?</label>
                <textarea
                  value={typedReplacement[`diary_todo_day_${selectedDayNumber}`] || activeDay.userNote || ''}
                  onChange={(e) => {
                    const text = e.target.value;
                    setTypedReplacement(prev => ({ ...prev, [`diary_todo_day_${selectedDayNumber}`]: text }));
                    handleNoteChange(text); // Sync with active day's userNote
                  }}
                  rows={3}
                  placeholder="Ví dụ: Đi bộ 4000 bước, ăn đúng thực đơn gợi ý của bữa Sáng và Trưa, chiều tối đá bóng cùng các bạn..."
                  className="w-full bg-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500 resize-none placeholder-slate-600"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-300 block">2. Hôm đó học sinh cảm thấy thế nào?</label>
                <textarea
                  value={typedReplacement[`diary_feeling_day_${selectedDayNumber}`] || (activeDay as any).userFeeling || ''}
                  onChange={(e) => {
                    const text = e.target.value;
                    setTypedReplacement(prev => ({ ...prev, [`diary_feeling_day_${selectedDayNumber}`]: text }));
                    
                    // Update userFeeling field inside planDays securely
                    const updated = planDays.map((d) => {
                      if (d.day === selectedDayNumber) {
                        return {
                          ...d,
                          userFeeling: text
                        } as any;
                      }
                      return d;
                    });
                    savePlanDays(updated);
                  }}
                  rows={3}
                  placeholder="Ví dụ: Cảm thấy cơ thể sảng khoái, không thèm ăn vặt đường phố, tinh thần học tập trung và năng động hơn..."
                  className="w-full bg-slate-900 px-3.5 py-2.5 rounded-xl border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500 resize-none placeholder-slate-600"
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-900">
                <span>⚡ Tự động sao lưu an toàn</span>
                <span className="text-emerald-400 font-bold">✓ Hệ thống đã ghi nhận</span>
              </div>
            </div>
          </div>

          {/* Diary History list */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-indigo-300 block">📜 Lịch Sử Nhật Ký 30 Ngày Gần Đây:</span>
            <div className="max-h-[310px] overflow-y-auto pr-1 space-y-2.5 scrollbar-thin scrollbar-thumb-slate-800">
              {planDays.filter(d => d.userNote || (d as any).userFeeling).length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-850 text-center text-slate-500 text-xs h-full flex flex-col items-center justify-center">
                  <span>Chưa có dòng nhật ký nào được lưu lại.</span>
                  <span className="text-[10px] text-slate-600 mt-1">Hãy chọn ngày ở bảng lịch trình và nhập cảm nhận vào ô bên trái!</span>
                </div>
              ) : (
                planDays.filter(d => d.userNote || (d as any).userFeeling).map((d) => (
                  <div key={d.day} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between font-bold text-indigo-300">
                      <span>📅 Nhật Ký Ngày {d.day}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300">
                        Bảo mật
                      </span>
                    </div>
                    {d.userNote && (
                      <p className="text-slate-200">
                        <strong className="text-slate-400">Đã làm:</strong> {d.userNote}
                      </p>
                    )}
                    {(d as any).userFeeling && (
                      <p className="text-slate-200">
                        <strong className="text-slate-400">Cảm nhận học sinh:</strong> {(d as any).userFeeling}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 5. REPORT EVALUATION MODAL */}
      {showReportModal && activeReport && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-750 w-full max-w-lg rounded-3xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="text-base font-black text-white">Báo Cáo Nhận Xét Ngày {activeDay.day}</h4>
                  <span className="text-[10px] text-slate-400">Đánh giá hệ thống tự động Joyfit</span>
                </div>
              </div>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase">Tỷ lệ hoàn thành nhiệm vụ</span>
              <div className="text-3xl font-black text-emerald-400">{activeReport.completionRate}%</div>
              <p className="text-xs text-slate-300 font-semibold">{activeReport.headline}</p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-slate-200 leading-relaxed space-y-2">
              <strong className="text-emerald-300 font-bold block">Lời khuyên &amp; Động viên:</strong>
              <p>{activeReport.encouragement}</p>
            </div>

            <button
              onClick={() => {
                setShowReportModal(false);
                if (selectedDayNumber < 30) {
                  setSelectedDayNumber((p) => p + 1);
                }
              }}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
            >
              <span>Chuyển Sang Cập Nhật Ngày {Math.min(30, selectedDayNumber + 1)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 6. GLOBAL CALORIE SEARCH MODAL */}
      <CalorieSearchModal
        isOpen={isCalorieModalOpen}
        onClose={() => setIsCalorieModalOpen(false)}
        onSelectFoodItem={handleApplyCustomFoodToMeal}
      />
    </div>
  );
};
