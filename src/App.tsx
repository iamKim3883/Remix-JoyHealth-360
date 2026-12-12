import React, { useState, useEffect, useCallback } from 'react';
import { SectionType, AssessmentResult } from './types';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { MainHub } from './components/MainHub';
import { Body3DViewer } from './components/Body3DViewer';
import { SelfAssessment } from './components/SelfAssessment';
import { RoadmapJourney } from './components/RoadmapJourney';
import { DoYouKnowGame } from './components/DoYouKnowGame';
import { Footer } from './components/Footer';
import { CounselingOverlayModal } from './components/AnonymousCounseling/CounselingOverlayModal';
import { VisionProtectionManager } from './components/VisionEyeProtection/VisionProtectionManager';
import { ActiveBottomSheet } from './components/PedometerSnack/ActiveBottomSheet';
import { VisitStatsModal } from './components/VisitCounterWidget';
import {
  VisitStats,
  recordInitialPageVisit,
  recordSectionView,
  fetchVisitStats,
} from './services/visitCounterService';

export default function App() {
  const [currentSection, setCurrentSection] = useState<SectionType>('home');
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string>('plan_digestive_sleep');
  const [savedResult, setSavedResult] = useState<AssessmentResult | null>(null);
  const [isCounselingOverlayOpen, setIsCounselingOverlayOpen] = useState<boolean>(false);
  const [isActiveSheetOpen, setIsActiveSheetOpen] = useState<boolean>(false);
  const [activeSheetInitialTab, setActiveSheetInitialTab] = useState<'snack' | 'steps'>('snack');
  const [visitStats, setVisitStats] = useState<VisitStats | null>(null);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState<boolean>(false);
  const [isRefreshingVisits, setIsRefreshingVisits] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    recordInitialPageVisit('home').then((stats) => {
      if (mounted) setVisitStats(stats);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleRefreshVisitStats = useCallback(async () => {
    setIsRefreshingVisits(true);
    try {
      const latest = await fetchVisitStats();
      setVisitStats(latest);
    } finally {
      setIsRefreshingVisits(false);
    }
  }, []);

  const handleNavigate = (section: SectionType) => {
    if (section !== currentSection) {
      recordSectionView(section).then((updated) => {
        if (updated) setVisitStats(updated);
      });
    }
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRoadmapSelect = (roadmapId: string) => {
    setSelectedRoadmapId(roadmapId);
  };

  const handleOpenActiveSheet = (tab: 'snack' | 'steps' = 'snack') => {
    setActiveSheetInitialTab(tab);
    setIsActiveSheetOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 selection:bg-emerald-500 selection:text-white relative overflow-x-hidden">
      {/* Top Sticky Navigation Bar */}
      <Navbar
        currentSection={currentSection}
        onNavigate={handleNavigate}
      />

      {/* Top-Left Corner Background Vision Protection (Computer Vision Distance & 20-20-20 Rule) */}
      <VisionProtectionManager />

      {/* Full-screen Overlay for Anonymous Counseling & Mood Tracker (Opened from Main Hub) */}
      <CounselingOverlayModal
        isOpen={isCounselingOverlayOpen}
        onClose={() => setIsCounselingOverlayOpen(false)}
      />

      {/* Active Pedometer & Snack Bottom Sheet (Opened from Main Hub) */}
      <ActiveBottomSheet
        isOpen={isActiveSheetOpen}
        onClose={() => setIsActiveSheetOpen(false)}
        initialTab={activeSheetInitialTab}
      />

      {/* Detailed Visit Statistics Modal */}
      <VisitStatsModal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
        stats={visitStats}
        onRefresh={handleRefreshVisitStats}
        isRefreshing={isRefreshingVisits}
      />

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 relative z-10">
        {/* Tier 1: Home Page */}
        {currentSection === 'home' && (
          <LandingHero
            onNavigate={handleNavigate}
            visitStats={visitStats}
            onOpenVisitStats={() => setIsVisitModalOpen(true)}
          />
        )}

        {/* Tier 2: Main Hub (3 Features Gateway) */}
        {currentSection === 'main_hub' && (
          <MainHub 
            onNavigate={handleNavigate} 
            onOpenCounseling={() => setIsCounselingOverlayOpen(true)}
            onOpenActiveSheet={handleOpenActiveSheet}
          />
        )}

        {/* Part 1: Khám Phá Cơ Thể 2D */}
        {currentSection === 'explore3d' && (
          <Body3DViewer 
            onNavigateToAssessment={() => handleNavigate('assessment')} 
            onNavigateBack={() => handleNavigate('main_hub')}
          />
        )}

        {/* Part 2: Tìm Hiểu Bản Thân */}
        {currentSection === 'assessment' && (
          <SelfAssessment
            onRoadmapSelect={handleRoadmapSelect}
            onNavigate={handleNavigate}
            onNavigateBack={() => handleNavigate('main_hub')}
            savedResult={savedResult}
            setSavedResult={setSavedResult}
          />
        )}

        {/* Part 3: Hành Trình Cải Thiện 30 Ngày */}
        {currentSection === 'roadmap' && (
          <RoadmapJourney
            selectedRoadmapId={selectedRoadmapId}
            onSelectRoadmap={handleRoadmapSelect}
            onNavigateBack={() => handleNavigate('main_hub')}
            onNavigate={handleNavigate}
            savedResult={savedResult}
          />
        )}

        {/* Part 4: Trò Chơi Bạn Có Biết (Vòng Quay Tri Thức Riêng Biệt) */}
        {currentSection === 'game' && (
          <DoYouKnowGame
            onNavigateBack={() => handleNavigate('main_hub')}
          />
        )}
      </main>

      {/* Footer with author attribution, visit counter & project details */}
      <Footer
        onNavigate={handleNavigate}
        visitStats={visitStats}
        onOpenVisitStats={() => setIsVisitModalOpen(true)}
      />
    </div>
  );
}
