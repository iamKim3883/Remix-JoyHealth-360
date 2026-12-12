import React, { useState } from 'react';
import { HumanBody9SystemsExplorer } from './HumanBody9SystemsExplorer';
import { BiologyCurriculumLibrary } from './BiologyCurriculumLibrary';
import { Compass, GraduationCap } from 'lucide-react';

import { JourneyStepper } from './JourneyStepper';
import { ArrowRight, ClipboardCheck } from 'lucide-react';

interface Body3DViewerProps {
  onNavigateToAssessment?: () => void;
  onNavigateBack?: () => void;
}

export const Body3DViewer: React.FC<Body3DViewerProps> = ({
  onNavigateToAssessment,
  onNavigateBack
}) => {
  // Mode: '9_systems' (Primary default requested by user) | 'biology_curriculum'
  const [viewMode, setViewMode] = useState<'9_systems' | 'biology_curriculum'>('9_systems');

  return (
    <div className="space-y-4">
      {/* 1. MANDATORY JOURNEY STEPPER (BƯỚC 1/3) */}
      <JourneyStepper
        currentStep={1}
        onNavigate={(sec) => {
          if (sec === 'assessment' && onNavigateToAssessment) onNavigateToAssessment();
          else if (sec === 'main_hub' && onNavigateBack) onNavigateBack();
        }}
        hasAssessmentResult={false}
      />

      {/* Top Mode Selector Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3 bg-slate-900/90 border border-slate-750 p-2.5 rounded-2xl shadow-md">
        <div className="flex items-center gap-2">
          <button
            id="tab-mode-9-systems"
            onClick={() => setViewMode('9_systems')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
              viewMode === '9_systems'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md ring-1 ring-emerald-300'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Khám phá chính mình: 8 Hệ Cơ Quan &amp; Các Giác Quan</span>
          </button>

          <button
            id="tab-mode-biology-curriculum"
            onClick={() => setViewMode('biology_curriculum')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              viewMode === 'biology_curriculum'
                ? 'bg-gradient-to-r from-indigo-500 to-emerald-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Sinh Học THCS Lớp 6–9 (Căn Bản &amp; Nâng Cao)</span>
          </button>
        </div>

        <div className="text-[11px] font-mono text-slate-400 px-3 hidden sm:block">
          Khám phá cơ thể &amp; tri thức sinh học
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === '9_systems' ? (
        <HumanBody9SystemsExplorer
          onNavigateBack={onNavigateBack}
          onNavigateToAssessment={onNavigateToAssessment}
        />
      ) : (
        <BiologyCurriculumLibrary
          onNavigateBack={onNavigateBack}
          onNavigateToAssessment={onNavigateToAssessment}
        />
      )}
    </div>
  );
};
