import React from 'react';
import { SectionType } from '../types';
import { Compass, ClipboardCheck, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

interface JourneyStepperProps {
  currentStep: 1 | 2 | 3;
  onNavigate: (section: SectionType) => void;
  hasAssessmentResult?: boolean;
}

export const JourneyStepper: React.FC<JourneyStepperProps> = ({
  currentStep,
  onNavigate,
  hasAssessmentResult = false
}) => {
  const steps = [
    {
      step: 1,
      id: 'explore3d' as SectionType,
      title: '1. Khám Phá Bản Thân',
      desc: 'Hiểu rõ các hệ cơ quan & giác quan',
      icon: Compass,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      step: 2,
      id: 'assessment' as SectionType,
      title: '2. Nhìn Nhận Thói Quen',
      desc: 'Sàng lọc nguy cơ tâm lý & thể chất',
      icon: ClipboardCheck,
      color: 'from-rose-500 to-pink-500'
    },
    {
      step: 3,
      id: 'roadmap' as SectionType,
      title: '3. Hành Trình Sức Khỏe',
      desc: '30 ngày rèn luyện & Retest cải thiện',
      icon: Calendar,
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <div className="p-3.5 sm:p-4 rounded-3xl bg-slate-900/90 border border-emerald-500/30 shadow-xl mb-4">
      <div className="flex items-center justify-between gap-2 mb-3 px-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs sm:text-sm font-black text-white tracking-wide uppercase">
            {currentStep === 1 ? '1. Khám Phá Bản Thân' : currentStep === 2 ? '2. Nhìn Nhận Thói Quen' : '3. Hành Trình Sức Khỏe'}
          </span>
        </div>
        <span className="text-[11px] text-slate-400 font-semibold hidden md:inline">
          {currentStep} / 3
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {steps.map((item) => {
          const Icon = item.icon;
          const isCurrent = currentStep === item.step;
          const isPassed = currentStep > item.step || (item.step === 2 && hasAssessmentResult && currentStep !== 2);

          return (
            <button
              key={item.step}
              type="button"
              onClick={() => {
                // If trying to jump directly to Step 3 without completing Step 2, guide them to Step 2
                if (item.step === 3 && !hasAssessmentResult && currentStep < 3) {
                  onNavigate('assessment');
                } else {
                  onNavigate(item.id);
                }
              }}
              className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                isCurrent
                  ? 'bg-gradient-to-r from-slate-850 to-slate-800 border-emerald-400/80 shadow-lg ring-1 ring-emerald-500/40'
                  : isPassed
                  ? 'bg-slate-900/70 border-emerald-500/30 hover:border-emerald-500/60 text-slate-300'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-500 hover:text-slate-400'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs ${
                  isCurrent
                    ? `bg-gradient-to-tr ${item.color} shadow-md`
                    : isPassed
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {isPassed ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Icon className="w-4 h-4" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-xs font-black truncate ${
                      isCurrent ? 'text-white' : isPassed ? 'text-emerald-300' : 'text-slate-400'
                    }`}
                  >
                    {item.title}
                  </span>
                  {isCurrent && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-bold hidden sm:inline">
                      Đang ở đây
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{item.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
