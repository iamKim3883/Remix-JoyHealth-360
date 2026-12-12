import React, { useState, useEffect } from 'react';
import { 
  ASSESSMENT_20_QUESTIONS, 
  calculate20QuestionAssessment 
} from '../data/assessment20Data';
import { 
  AssessmentResult, 
  SectionType, 
  AssessmentGroupKey 
} from '../types';
import { AssessmentRadarChart } from './AssessmentRadarChart';
import { JourneyStepper } from './JourneyStepper';
import { 
  ClipboardCheck, 
  Brain, 
  Activity, 
  Utensils, 
  Moon, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  Heart, 
  TrendingUp, 
  ShieldAlert, 
  ArrowLeft, 
  Check, 
  Droplet, 
  Info, 
  Target, 
  Layers, 
  FileText, 
  CheckSquare, 
  Square,
  BookmarkCheck,
  ChevronRight,
  HelpCircle,
  Clock,
  Flame,
  Award
} from 'lucide-react';

interface SelfAssessmentProps {
  onRoadmapSelect: (roadmapId: string) => void;
  onNavigate: (section: SectionType) => void;
  onNavigateBack?: () => void;
  savedResult: AssessmentResult | null;
  setSavedResult: (res: AssessmentResult | null) => void;
}

export const SelfAssessment: React.FC<SelfAssessmentProps> = ({
  onRoadmapSelect,
  onNavigate,
  onNavigateBack,
  savedResult,
  setSavedResult
}) => {
  // Mode: 'survey' (taking test) or 'result' (viewing score & analysis)
  const [viewMode, setViewMode] = useState<'survey' | 'result'>(
    savedResult && savedResult.totalScore ? 'result' : 'survey'
  );

  // Raw answers: questionId -> 'A' | 'B' | 'C' | 'D'
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>(() => {
    if (savedResult?.questionAnswers) {
      const initMap: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
      Object.entries(savedResult.questionAnswers).forEach(([qId, val]) => {
        initMap[Number(qId)] = val.choice;
      });
      return initMap;
    }
    return {};
  });

  // Survey viewing mode: 'stepper' (one-by-one) or 'all_list' (grouped list)
  const [surveyDisplay, setSurveyDisplay] = useState<'stepper' | 'all_list'>('stepper');
  const [activeQuestionId, setActiveQuestionId] = useState<number>(1);
  const [activeGroupFilter, setActiveGroupFilter] = useState<AssessmentGroupKey | 'all'>('all');

  // Loading animation state when submitting
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Interactive completed tasks in Personal Goals checklist
  const [checkedGoals, setCheckedGoals] = useState<Record<string, boolean>>({});

  // Current calculated or saved result
  const [currentResult, setCurrentResult] = useState<AssessmentResult | null>(savedResult);

  // Group metadata for filtering
  const groupsConfig: { key: AssessmentGroupKey; name: string; emoji: string; questionIds: number[] }[] = [
    { key: 'sleep', name: 'Giấc Ngủ', emoji: '🌙', questionIds: [1, 2, 3] },
    { key: 'nutrition_water', name: 'Dinh Dưỡng & Nước', emoji: '🥗', questionIds: [4, 5, 6, 7] },
    { key: 'activity', name: 'Vận Động', emoji: '🏃', questionIds: [8, 9, 10] },
    { key: 'mental', name: 'Tinh Thần', emoji: '🧠', questionIds: [11, 12, 13, 14] },
    { key: 'physical', name: 'Tình Trạng Thể Chất', emoji: '❤️', questionIds: [15, 16, 17, 18, 19, 20] }
  ];

  const answeredCount = Object.keys(answers).length;
  const isAllAnswered = answeredCount === 20;

  // Handle selecting an option
  const handleSelectOption = (questionId: number, key: 'A' | 'B' | 'C' | 'D') => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: key
    }));

    // In stepper mode, auto advance to next question smoothly after 200ms
    if (surveyDisplay === 'stepper' && questionId < 20) {
      setTimeout(() => {
        setActiveQuestionId((curr) => Math.min(20, curr + 1));
      }, 250);
    }
  };

  // Quick fill preset for demonstration or test
  const handlePresetFill = (preset: 'positive' | 'improvement' | 'warning') => {
    const newAnswers: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
    ASSESSMENT_20_QUESTIONS.forEach((q, idx) => {
      if (preset === 'positive') {
        newAnswers[q.id] = idx % 4 === 0 ? 'C' : 'D'; // ~75 points
      } else if (preset === 'improvement') {
        newAnswers[q.id] = idx % 2 === 0 ? 'B' : 'C'; // ~50 points
      } else {
        newAnswers[q.id] = idx % 3 === 0 ? 'A' : 'B'; // ~30 points
      }
    });
    setAnswers(newAnswers);
  };

  // Submit survey & calculate
  const handleSubmitAssessment = () => {
    // If not all answered, alert user
    if (!isAllAnswered) {
      const missingQuestions = ASSESSMENT_20_QUESTIONS.filter((q) => !answers[q.id]).map((q) => `Câu ${q.id}`);
      const proceed = window.confirm(
        `Bạn còn ${20 - answeredCount} câu chưa trả lời (${missingQuestions.slice(0, 5).join(', ')}${
          missingQuestions.length > 5 ? '...' : ''
        }). Bạn có muốn hệ thống tự động điền câu trả lời trung bình để hoàn thành ngay không?`
      );
      if (!proceed) return;

      // Fill remaining with 'C' (3 points)
      const filledAnswers = { ...answers };
      ASSESSMENT_20_QUESTIONS.forEach((q) => {
        if (!filledAnswers[q.id]) filledAnswers[q.id] = 'C';
      });
      setAnswers(filledAnswers);
      finalizeCalculation(filledAnswers);
      return;
    }

    finalizeCalculation(answers);
  };

  const finalizeCalculation = (finalAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const calculated = calculate20QuestionAssessment(finalAnswers);
      setCurrentResult(calculated);
      setSavedResult(calculated);
      setIsAnalyzing(false);
      setViewMode('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  // Reset survey
  const handleRetakeAssessment = () => {
    if (window.confirm('Bạn có muốn làm lại bài khảo sát đánh giá thói quen thể trạng?')) {
      setAnswers({});
      setActiveQuestionId(1);
      setViewMode('survey');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Proceed to Step 3
  const handleProceedToStep3 = () => {
    if (!currentResult) return;
    onRoadmapSelect(currentResult.suggestedRoadmapId);
    onNavigate('roadmap');
  };

  // Toggle goal checklist item
  const handleToggleGoal = (goalId: string) => {
    setCheckedGoals((prev) => ({
      ...prev,
      [goalId]: !prev[goalId]
    }));
  };

  // Total score tier table data
  const scoreTiers = [
    { range: '60–80', badge: '🟢 Tích cực & Khỏe mạnh', desc: 'Duy trì thói quen lành mạnh rất tốt, tiếp tục phát huy.', min: 60, max: 80, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    { range: '40–59', badge: '🟡 Cần cải thiện', desc: 'Có một vài thói quen chưa ổn định, chú ý ăn uống và ngủ nghỉ đều độ hơn.', min: 40, max: 59, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
    { range: '20–39', badge: '🔴 Cần quan tâm', desc: 'Nhiều khía cạnh cần điều chỉnh ngay, hãy chia sẻ với giáo viên hoặc người thân để được hỗ trợ.', min: 20, max: 39, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-16">
      {/* MANDATORY JOURNEY STEPPER (BƯỚC 2/3) */}
      <JourneyStepper
        currentStep={2}
        onNavigate={onNavigate}
        hasAssessmentResult={!!savedResult || !!currentResult}
      />

      {/* ========================================================================= */}
      {/* 1. TOP HEADER & INTRO: ĐÁNH GIÁ THỂ TRẠNG CỦA BẠN                         */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30">
              <ClipboardCheck className="w-4 h-4 text-pink-400" />
              <span>NHÌN NHẬN THÓI QUEN – KHẢO SÁT TOÀN DIỆN</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Nhìn nhận thói quen của bạn
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Bạn sẽ cùng nhìn nhận các khía cạnh trong sinh hoạt hằng ngày như <strong className="text-white">giấc ngủ</strong>, <strong className="text-white">dinh dưỡng và nước</strong>, <strong className="text-white">vận động</strong>, <strong className="text-white">tinh thần</strong> và <strong className="text-white">tình trạng thể chất</strong>. Hãy trả lời dựa trên tình trạng thực tế của bản thân để kết quả phản ánh đúng thói quen hiện tại.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-xl border border-slate-700">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>Thời gian: ~3–5 phút</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-xl border border-slate-700">
                <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Quy tắc: A=1đ | B=2đ | C=3đ | D=4đ</span>
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-1 rounded-xl border border-slate-700">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>Thang điểm: 20 – 80 điểm</span>
              </span>
            </div>
          </div>

          {/* Navigation / Switch Actions */}
          <div className="flex flex-col sm:flex-row md:flex-col items-stretch gap-2.5 shrink-0">
            {onNavigateBack && (
              <button
                onClick={onNavigateBack}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-400" />
                <span>← Khám phá chính mình</span>
              </button>
            )}

            {currentResult && viewMode === 'survey' && (
              <button
                onClick={() => setViewMode('result')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-bold transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>Xem kết quả đã lưu ({currentResult.totalScore}/80)</span>
              </button>
            )}

            {viewMode === 'result' && (
              <button
                onClick={handleRetakeAssessment}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all"
              >
                <RotateCcw className="w-4 h-4 text-emerald-400" />
                <span>Làm lại bài khảo sát</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* LOADING OVERLAY WHEN ANALYZING                                            */}
      {/* ========================================================================= */}
      {isAnalyzing && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center shadow-2xl animate-pulse mb-6">
            <Sparkles className="w-10 h-10 text-white animate-spin" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
            AI Đang Phân Tích Điểm Số &amp; Thói Quen Của Bạn...
          </h3>
          <p className="text-sm text-slate-300 max-w-md">
            Hệ thống đang tổng hợp các câu trả lời, tính toán điểm 5 nhóm cơ quan, nhận diện nguy cơ tiềm ẩn và đề xuất mục tiêu cải thiện cá nhân hóa.
          </p>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 1: KHẢO SÁT THÓI QUEN (SURVEY MODE)                                  */}
      {/* ========================================================================= */}
      {viewMode === 'survey' && (
        <div className="space-y-6">
          {/* Progress Bar & Mode Toolbar */}
          <div className="bg-slate-850 p-4 sm:p-6 rounded-3xl border border-slate-750 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-black text-base border border-sky-500/30">
                  {answeredCount}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Tiến độ hoàn thành
                  </span>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Đã trả lời {answeredCount} nội dung</span>
                    <span className="text-sky-400 font-mono">({Math.round((answeredCount / 20) * 100)}%)</span>
                  </div>
                </div>
              </div>

              {/* Display switch & Test presets */}
              <div className="flex items-center gap-2">
                <div className="bg-slate-900 p-1 rounded-2xl border border-slate-750 flex items-center gap-1 text-xs">
                  <button
                    onClick={() => setSurveyDisplay('stepper')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                      surveyDisplay === 'stepper'
                        ? 'bg-sky-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Từng nội dung
                  </button>
                  <button
                    onClick={() => setSurveyDisplay('all_list')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                      surveyDisplay === 'all_list'
                        ? 'bg-sky-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Xem tất cả
                  </button>
                </div>

                {/* Preset Dropdown or Quick buttons for teacher/evaluator */}
                <div className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-2xl border border-slate-800 text-[11px]">
                  <span className="text-slate-500 px-2 font-medium">Mẫu thử:</span>
                  <button
                    onClick={() => handlePresetFill('positive')}
                    className="px-2 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all font-semibold"
                    title="Điền mẫu thói quen tốt (>68đ)"
                  >
                    🟢 Mẫu Tốt
                  </button>
                  <button
                    onClick={() => handlePresetFill('improvement')}
                    className="px-2 py-1 rounded-lg bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 transition-all font-semibold"
                    title="Điền mẫu cần cải thiện (~50đ)"
                  >
                    🟡 Cải Thiện
                  </button>
                  <button
                    onClick={() => handlePresetFill('warning')}
                    className="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all font-semibold"
                    title="Điền mẫu cần quan tâm (~30đ)"
                  >
                    🟠 Quan Tâm
                  </button>
                </div>
              </div>
            </div>

            {/* Visual Progress Line */}
            <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden relative">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${(answeredCount / 20) * 100}%` }}
              />
            </div>

            {/* 20 Question Quick Jump Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {ASSESSMENT_20_QUESTIONS.map((q) => {
                const isSelected = !!answers[q.id];
                const isCurrent = activeQuestionId === q.id;
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setActiveQuestionId(q.id);
                      if (surveyDisplay === 'all_list') {
                        const el = document.getElementById(`question_card_${q.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className={`w-8 h-8 rounded-xl font-bold text-xs transition-all flex items-center justify-center border ${
                      isCurrent
                        ? 'bg-sky-500 text-slate-950 border-sky-400 ring-2 ring-sky-400/50 scale-105'
                        : isSelected
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:bg-slate-750'
                    }`}
                    title={`Câu ${q.id}: ${q.title}`}
                  >
                    {isSelected ? (
                      <span className="flex items-center justify-center">
                        {answers[q.id]}
                      </span>
                    ) : (
                      q.id
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group Tabs (Giấc ngủ 1-3, Dinh dưỡng & nước 4-7, Vận động 8-10, Tinh thần 11-14, Thể chất 15-20) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setActiveGroupFilter('all')}
              className={`px-4 py-2 rounded-2xl text-xs font-bold shrink-0 transition-all border ${
                activeGroupFilter === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                  : 'bg-slate-850 text-slate-400 border-slate-750 hover:bg-slate-800'
              }`}
            >
              Tất cả 5 nhóm thói quen
            </button>
            {groupsConfig.map((grp) => {
              const grpAnswered = grp.questionIds.filter((id) => answers[id]).length;
              const isGroupCompleted = grpAnswered === grp.questionIds.length;
              return (
                <button
                  key={grp.key}
                  onClick={() => {
                    setActiveGroupFilter(grp.key);
                    // jump to first question of group
                    setActiveQuestionId(grp.questionIds[0]);
                  }}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 border ${
                    activeGroupFilter === grp.key
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                      : 'bg-slate-850 text-slate-400 border-slate-750 hover:bg-slate-800'
                  }`}
                >
                  <span>{grp.emoji}</span>
                  <span>{grp.name}</span>
                  {isGroupCompleted && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ========================================================================= */}
          {/* STEPPER MODE: ONE QUESTION AT A TIME                                     */}
          {/* ========================================================================= */}
          {surveyDisplay === 'stepper' && (
            <div className="space-y-6">
              {(() => {
                const q = ASSESSMENT_20_QUESTIONS.find((item) => item.id === activeQuestionId) || ASSESSMENT_20_QUESTIONS[0];
                const selectedChoice = answers[q.id];

                return (
                  <div className="bg-slate-850 rounded-3xl border border-slate-750 shadow-2xl p-6 sm:p-8 space-y-6">
                    {/* Header of question card */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-750">
                      <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center justify-center font-black text-lg">
                          {q.groupEmoji}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                            <span>{q.groupName}</span>
                          </span>
                          <span className="text-xs text-slate-400 block">
                            {q.aspectDescription}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs text-slate-400 font-mono self-start sm:self-center bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                        {selectedChoice ? `Đã chọn: ${selectedChoice}` : 'Chưa chọn'}
                      </div>
                    </div>

                    {/* Question Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
                      {q.title}
                    </h3>

                    {/* 4 Options: A, B, C, D */}
                    <div className="grid grid-cols-1 gap-3.5 pt-2">
                      {q.options.map((opt) => {
                        const isChosen = selectedChoice === opt.key;
                        return (
                          <button
                            key={opt.key}
                            onClick={() => handleSelectOption(q.id, opt.key)}
                            className={`group text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-start gap-4 ${
                              isChosen
                                ? 'bg-gradient-to-r from-sky-950/80 via-slate-800 to-indigo-950/60 border-sky-400 shadow-xl ring-2 ring-sky-400/30'
                                : 'bg-slate-900/80 hover:bg-slate-800/80 border-slate-750 text-slate-300 hover:border-slate-600'
                            }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 transition-all ${
                                isChosen
                                  ? 'bg-sky-400 text-slate-950 shadow-md font-extrabold'
                                  : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white border border-slate-700'
                              }`}
                            >
                              {opt.key}
                            </div>

                            <div className="flex-1 space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-sm sm:text-base font-semibold leading-relaxed ${
                                  isChosen ? 'text-white' : 'text-slate-200 group-hover:text-white'
                                }`}>
                                  {opt.text}
                                </span>
                                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-lg shrink-0 ${
                                  isChosen ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-400'
                                }`}>
                                  +{opt.points}đ
                                </span>
                              </div>
                            </div>

                            <div className="shrink-0 pt-1">
                              {isChosen ? (
                                <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-400/20" />
                              ) : (
                                <div className="w-5 h-5 rounded-full border border-slate-600 group-hover:border-slate-500" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Stepper Navigation Buttons */}
                    <div className="flex items-center justify-between pt-6 border-t border-slate-750">
                      <button
                        onClick={() => setActiveQuestionId((curr) => Math.max(1, curr - 1))}
                        disabled={activeQuestionId === 1}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
                          activeQuestionId === 1
                            ? 'opacity-40 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-500'
                            : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200 hover:text-white'
                        }`}
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Câu trước</span>
                      </button>

                      <div className="text-xs text-slate-400 font-medium">
                        Câu {activeQuestionId} trên 20
                      </div>

                      {activeQuestionId < 20 ? (
                        <button
                          onClick={() => setActiveQuestionId((curr) => Math.min(20, curr + 1))}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg transition-all"
                        >
                          <span>Câu tiếp theo</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={handleSubmitAssessment}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-black text-xs sm:text-sm shadow-xl transition-all"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Hoàn thành đánh giá</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* ========================================================================= */}
          {/* ALL LIST MODE: DISPLAY ALL 20 QUESTIONS BY GROUPS                         */}
          {/* ========================================================================= */}
          {surveyDisplay === 'all_list' && (
            <div className="space-y-8">
              {groupsConfig
                .filter((grp) => activeGroupFilter === 'all' || activeGroupFilter === grp.key)
                .map((grp) => {
                  const groupQuestions = ASSESSMENT_20_QUESTIONS.filter((q) => q.groupKey === grp.key);
                  return (
                    <div key={grp.key} className="space-y-4">
                      {/* Group Header Banner */}
                      <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
                        <span className="text-2xl">{grp.emoji}</span>
                        <div>
                          <h4 className="text-base font-bold text-white flex items-center gap-2">
                            <span>{grp.name}</span>
                          </h4>
                          <p className="text-xs text-slate-400">
                            Hệ thống tự động chấm: A = 1đ | B = 2đ | C = 3đ | D = 4đ
                          </p>
                        </div>
                      </div>

                      {/* Question Cards */}
                      <div className="space-y-4">
                        {groupQuestions.map((q) => {
                          const selectedChoice = answers[q.id];
                          return (
                            <div
                              key={q.id}
                              id={`question_card_${q.id}`}
                              className={`p-5 sm:p-6 rounded-3xl border transition-all ${
                                selectedChoice
                                  ? 'bg-slate-850/90 border-slate-750'
                                  : 'bg-slate-850 border-amber-500/30'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="flex items-center gap-2.5">
                                  <span className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs border border-indigo-500/30">
                                    {q.id}
                                  </span>
                                  <span className="text-xs text-slate-400 font-medium">
                                    {q.aspectDescription}
                                  </span>
                                </div>
                                <span className={`text-[11px] font-mono px-2 py-0.5 rounded-md font-bold ${
                                  selectedChoice ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'
                                }`}>
                                  {selectedChoice ? `Đã chọn: ${selectedChoice}` : 'Chưa điền'}
                                </span>
                              </div>

                              <h4 className="text-sm sm:text-base font-bold text-white mb-4">
                                {q.title}
                              </h4>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                {q.options.map((opt) => {
                                  const isChosen = selectedChoice === opt.key;
                                  return (
                                    <button
                                      key={opt.key}
                                      onClick={() => handleSelectOption(q.id, opt.key)}
                                      className={`p-3.5 rounded-2xl text-left border transition-all flex items-start gap-3 ${
                                        isChosen
                                          ? 'bg-sky-950/80 border-sky-400 text-white ring-1 ring-sky-400/40'
                                          : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                                      }`}
                                    >
                                      <span
                                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                                          isChosen
                                            ? 'bg-sky-400 text-slate-950 font-black'
                                            : 'bg-slate-800 text-slate-400'
                                        }`}
                                      >
                                        {opt.key}
                                      </span>
                                      <div className="flex-1">
                                        <span className="text-xs sm:text-sm leading-relaxed block font-medium">
                                          {opt.text}
                                        </span>
                                        <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                                          +{opt.points} điểm
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}

          {/* Bottom Action Card: Hoàn thành đánh giá */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-base font-bold text-white flex items-center justify-center sm:justify-start gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Sẵn sàng phân tích thể trạng?</span>
              </h4>
              <p className="text-xs text-slate-300">
                Đã hoàn thành {answeredCount} nội dung. Sau khi nhấn hoàn tất, AI sẽ tính điểm và lập bảng phân tích.
              </p>
            </div>

            <button
              onClick={handleSubmitAssessment}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-600 hover:to-teal-500 text-slate-950 font-black text-sm shadow-xl hover:shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Hoàn Thành Đánh Giá</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 2: PHÂN TÍCH TỔNG ĐIỂM & KẾT QUẢ TRỰC QUAN (RESULT MODE)             */}
      {/* ========================================================================= */}
      {viewMode === 'result' && currentResult && (
        <div className="space-y-10 animate-fade-in">
          {/* ========================================================================= */}
          {/* 2. PHÂN TÍCH TỔNG ĐIỂM & BẢNG KẾT QUẢ TRỰC QUAN                           */}
          {/* ========================================================================= */}
          <section className="bg-slate-850 p-6 sm:p-8 rounded-3xl border border-slate-750 shadow-2xl space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-750">
              <div className="space-y-2">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>KẾT QUẢ: ĐÁNH GIÁ THỂ TRẠNG</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  Bảng Kết Quả &amp; Phân Tích Thói Quen
                </h2>
                <p className="text-sm text-slate-300 max-w-2xl">
                  Dựa trên câu trả lời của bạn, AI đã ghi nhận điểm theo quy tắc (A=1đ, B=2đ, C=3đ, D=4đ) và phân cấp sức khỏe sinh học.
                </p>
              </div>

              {/* Total Score Display Pill */}
              <div className="flex items-center gap-4 bg-slate-900/90 p-4 sm:p-5 rounded-3xl border border-slate-750 shadow-inner shrink-0">
                <div className="text-center">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Tổng điểm đạt được
                  </span>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl sm:text-5xl font-black text-white">
                      {currentResult.totalScore}
                    </span>
                    <span className="text-sm font-bold text-slate-400">/ 80 điểm</span>
                  </div>
                </div>

                <div className="h-12 w-px bg-slate-800" />

                <div className="text-left">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Mức đánh giá
                  </span>
                  <span className="text-base sm:text-lg font-black text-emerald-400 block">
                    {currentResult.ratingBadge?.title || '🟢 Tích cực'}
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {currentResult.ratingBadge?.scoreRange}
                  </span>
                </div>
              </div>
            </div>

            {/* Total Score Tier Reference List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Quy chuẩn phân loại tổng điểm đánh giá thói quen</span>
              </h3>

              <div className="p-4 rounded-2xl border border-slate-800 bg-slate-900/30 space-y-2.5">
                {scoreTiers.map((tier, idx) => {
                  const isCurrentTier =
                    currentResult.totalScore >= tier.min && currentResult.totalScore <= tier.max;
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl border transition-all text-xs sm:text-sm ${
                        isCurrentTier
                          ? 'bg-sky-500/10 border-sky-500/30 font-semibold shadow-md shadow-sky-500/5'
                          : 'bg-slate-900/50 border-slate-800/60 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2 h-2 rounded-full ${isCurrentTier ? 'bg-sky-400 animate-pulse' : 'bg-slate-600'}`} />
                        <span className="font-mono font-extrabold text-sky-300 whitespace-nowrap">[{tier.range}đ]</span>
                        <span className={`font-black ${tier.color}`}>{tier.badge}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300 text-xs sm:text-right pl-4 sm:pl-0">
                        <span>{tier.desc}</span>
                        {isCurrentTier && (
                          <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-sky-500/20 text-sky-300 border border-sky-500/30">
                            ⭐ Bạn đang ở đây
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Radar & Bar Chart for 5 Habit Groups */}
            {currentResult.groupScores && (
              <div className="pt-4 space-y-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>Biểu đồ trực quan 5 nhóm thói quen sinh hoạt</span>
                </h3>
                <AssessmentRadarChart groupScores={currentResult.groupScores} />
              </div>
            )}
          </section>

          {/* ========================================================================= */}
          {/* 3. CHỈ SỐ THÓI QUEN SỨC KHỎE (5 NHÓM CHI TIẾT)                            */}
          {/* ========================================================================= */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block">
                  PHÂN TÍCH CHUYÊN SÂU
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Chỉ số thói quen sức khỏe (5 nhóm cơ quan)
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Nhận diện rõ điểm mạnh và điểm cần cải thiện của bản thân
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentResult.groupScores &&
                Object.values(currentResult.groupScores).map((group) => {
                  return (
                    <div
                      key={group.groupKey}
                      className="p-5 sm:p-6 rounded-3xl bg-slate-850 border border-slate-750 shadow-xl flex flex-col justify-between space-y-4 hover:border-slate-650 transition-all"
                    >
                      <div className="space-y-3">
                        {/* Header */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="text-2xl">{group.groupEmoji}</span>
                            <div>
                              <h4 className="font-bold text-white text-base">
                                {group.groupName}
                              </h4>
                              <span className="text-[11px] text-slate-400">
                                Tối đa {group.maxScore} điểm
                              </span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-lg font-black font-mono text-white block">
                              {group.score}/{group.maxScore}
                            </span>
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block"
                              style={{
                                backgroundColor: `${group.statusColor}20`,
                                color: group.statusColor,
                                border: `1px solid ${group.statusColor}40`
                              }}
                            >
                              {group.percentage}% • {group.statusLabel}
                            </span>
                          </div>
                        </div>

                        {/* Mini progress bar */}
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${group.percentage}%`,
                              backgroundColor: group.statusColor
                            }}
                          />
                        </div>

                        {/* Analysis Text */}
                        <p className="text-xs text-slate-300 leading-relaxed pt-1">
                          {group.analysisText}
                        </p>

                        {/* Strengths & Improvements */}
                        <div className="space-y-2 pt-2 border-t border-slate-800">
                          {group.keyStrengths.length > 0 && (
                            <div>
                              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                                ✔ Điểm mạnh ghi nhận:
                              </span>
                              <ul className="space-y-1">
                                {group.keyStrengths.map((str, i) => (
                                  <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                                    <span className="text-emerald-400 mt-0.5">•</span>
                                    <span>{str}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {group.keyImprovements.length > 0 && (
                            <div className="pt-1">
                              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                                ⚠ Cần chú ý điều chỉnh:
                              </span>
                              <ul className="space-y-1">
                                {group.keyImprovements.map((imp, i) => (
                                  <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                                    <span className="text-amber-400 mt-0.5">•</span>
                                    <span>{imp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 4. THEO KẾT QUẢ, BẠN CÓ THỂ: BỆNH (DỰ ĐOÁN), DẤU HIỆU & PHƯƠNG PHÁP ĐIỀU TRỊ */}
          {/* ========================================================================= */}
          <section className="space-y-4">
            <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-rose-950/60 via-slate-900 to-indigo-950/60 border-2 border-rose-500/40 shadow-xl space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-rose-500 text-white uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  <span>THEO KẾT QUẢ, BẠN CÓ THỂ:</span>
                </span>
                <span className="text-xs text-rose-300 font-bold hidden sm:inline">
                  Sàng lọc chuyên sâu nguy cơ học đường
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Dự Đoán Nguy Cơ Bệnh Tâm Lý &amp; Sức Khỏe Thể Chất
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hệ thống chỉ chắt lọc và hiển thị <strong>tập trung 1–2 nguy cơ trọng tâm, chính xác nhất</strong> thay vì liệt kê tràn lan, dựa trên tham chiếu y khoa (WHO, APA, AASM, DSM-5 và Bộ Y tế Việt Nam) để bạn tập trung thay đổi hiệu quả trong 3. Hành trình sức khoẻ.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {currentResult.diagnosticRisks && currentResult.diagnosticRisks.length > 0 ? (
                currentResult.diagnosticRisks.map((risk) => (
                  <div
                    key={risk.id}
                    className="p-5 sm:p-6 rounded-3xl bg-slate-850 border-2 border-slate-750 hover:border-rose-500/60 shadow-xl space-y-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="space-y-3">
                      {/* Header Badge */}
                      <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-800">
                        <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
                          {risk.categoryLabel}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                            risk.severity === 'high'
                              ? 'bg-rose-500/25 text-rose-300 border border-rose-500/50 animate-pulse'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}
                        >
                          {risk.severity === 'high' ? 'Nguy cơ cần chú ý cao' : 'Mức độ cảnh báo'}
                        </span>
                      </div>

                      {/* 1. BỆNH (DỰ ĐOÁN) */}
                      <div className="space-y-1">
                        <span className="text-[11px] font-black text-rose-400 uppercase tracking-wider block">
                          Bệnh (Dự đoán):
                        </span>
                        <h4 className="text-base sm:text-lg font-black text-white leading-tight">
                          {risk.predictedDisease}
                        </h4>
                      </div>

                      {/* 2. DẤU HIỆU */}
                      <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 text-xs">
                        <span className="font-bold text-amber-300 flex items-center gap-1.5">
                          <span>🔍 Dấu hiệu:</span>
                        </span>
                        <p className="text-slate-200 leading-relaxed font-medium">
                          {risk.signs}
                        </p>
                      </div>

                      {/* Nguyên nhân */}
                      <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-1 text-xs">
                        <span className="font-bold text-slate-400">
                          ⚡ Nguyên nhân:
                        </span>
                        <p className="text-slate-300 leading-relaxed">
                          {risk.causes}
                        </p>
                      </div>

                      {/* 3. PHƯƠNG PHÁP ĐIỀU TRỊ */}
                      <div className="p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-2 text-xs">
                        <span className="font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Phương pháp điều trị / Giải pháp:</span>
                        </span>
                        <ul className="space-y-1.5 pl-1">
                          {risk.treatment.map((t, idx) => (
                            <li key={idx} className="text-slate-200 flex items-start gap-2 leading-relaxed">
                              <span className="text-emerald-400 font-bold shrink-0">•</span>
                              <span>{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Footer: Reference & Roadmap linkage */}
                    <div className="pt-3 border-t border-slate-800 space-y-2">
                      <div className="text-[10px] text-slate-400">
                        📚 Nguồn: <strong className="text-slate-300">{risk.source}</strong>
                      </div>
                      <div className="text-[11px] font-bold text-indigo-300 bg-indigo-950/40 p-2 rounded-xl border border-indigo-500/20 flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>Mục tiêu Hành trình 30 ngày sẽ tập trung khắc phục nguy cơ này</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 p-6 rounded-3xl bg-slate-850 border border-slate-750 text-center text-slate-300">
                  Chưa phát hiện nguy cơ nghiêm trọng nào. Bạn đang duy trì lối sống rất tích cực!
                </div>
              )}
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 5. MỤC TIÊU CÁ NHÂN (MỤC TIÊU CỦA BẠN DẠNG CHECKLIST)                       */}
          {/* ========================================================================= */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                  HÀNH ĐỘNG THỰC TẾ
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  <Target className="w-6 h-6 text-emerald-400" />
                  <span>Mục tiêu của bạn (Đề xuất cá nhân hóa)</span>
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Tích chọn những nhiệm vụ bạn cam kết thực hiện trong 3. Hành Trình Sức Khỏe
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentResult.personalGoals &&
                currentResult.personalGoals.map((goal) => {
                  const isChecked = !!checkedGoals[goal.id];
                  return (
                    <div
                      key={goal.id}
                      onClick={() => handleToggleGoal(goal.id)}
                      className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-start gap-4 ${
                        isChecked
                          ? 'bg-emerald-950/30 border-emerald-500/50 shadow-lg'
                          : 'bg-slate-850 hover:bg-slate-800/90 border-slate-750'
                      }`}
                    >
                      <button
                        type="button"
                        className="mt-0.5 text-emerald-400 shrink-0 focus:outline-none"
                      >
                        {isChecked ? (
                          <CheckSquare className="w-6 h-6 fill-emerald-500/20" />
                        ) : (
                          <Square className="w-6 h-6 text-slate-500 hover:text-slate-400" />
                        )}
                      </button>

                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-base">{goal.groupEmoji}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            {goal.groupName}
                          </span>
                        </div>

                        <h4 className={`text-sm sm:text-base font-bold leading-snug ${
                          isChecked ? 'text-emerald-300 line-through' : 'text-white'
                        }`}>
                          {goal.title}
                        </h4>

                        <p className="text-xs text-slate-300 leading-relaxed">
                          {goal.description}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="px-2.5 py-1 rounded-xl bg-slate-900 text-sky-300 border border-slate-800 font-medium">
                            🎯 Mục tiêu: {goal.targetMetric}
                          </span>
                          <span className="text-slate-400 italic">
                            Hành động: {goal.actionStep}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>

          {/* ========================================================================= */}
          {/* 6. CHUYỂN DỮ LIỆU SANG BƯỚC 3                                             */}
          {/* ========================================================================= */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-500/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <BookmarkCheck className="w-4 h-4" />
                <span>BƯỚC TIẾP THEO: HÀNH TRÌNH SỨC KHOẺ</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Sẵn sàng tiến vào Hành trình sức khoẻ 30 ngày?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Toàn bộ dữ liệu <strong>kết quả trả lời → điểm từng mục → tổng điểm ({currentResult.totalScore}/80) → mức đánh giá ({currentResult.ratingBadge?.title}) → điểm từng nhóm → vấn đề cần chú ý → mục tiêu cá nhân</strong> sẽ được lưu chuyển đầy đủ sang Hành trình sức khoẻ để tự động đề xuất kế hoạch thực đơn và lịch trình rèn luyện tối ưu nhất cho bạn.
              </p>
            </div>

            <button
              onClick={handleProceedToStep3}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-slate-950 font-black text-base shadow-2xl hover:shadow-emerald-500/30 transition-all hover:scale-105 active:scale-95 shrink-0"
            >
              <span>Tiếp tục → Hành trình sức khoẻ</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
