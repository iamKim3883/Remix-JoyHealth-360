import React, { useState, useMemo, useRef } from 'react';
import { HUMAN_BODY_9_SYSTEMS } from '../data/humanBody9SystemsData';
import { getOrganLocation } from '../data/organLocations';
import { BodySystemItem, OrganItem } from '../types';
import { OrganIllustrationViewer } from './OrganIllustrationViewer';
import { SystemLargeIllustration } from './SystemLargeIllustration';
import { SystemThumbnailMiniIllustration } from './SystemThumbnailMiniIllustration';
import {
  Search,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Layers,
  Activity,
  Compass,
  Info,
  SlidersHorizontal,
  Eye,
  Grid,
  ListFilter,
  Check,
  HeartHandshake,
  MapPin,
  Cpu,
  Bookmark,
  Share2,
  Stethoscope,
  GraduationCap
} from 'lucide-react';

interface HumanBody9SystemsExplorerProps {
  onNavigateBack?: () => void;
  onNavigateToAssessment?: () => void;
}

const SYSTEM_REALISTIC_IMAGE_MAP: Record<string, { src: string; label: string }> = {
  locomotor: { src: '/images/organs/skeleton.jpg', label: 'Giải phẫu 3D Khung xương & Cơ bắp' },
  circulatory: { src: '/images/organs/heart.jpg', label: 'Giải phẫu 3D Trái tim & Mạch máu' },
  respiratory: { src: '/images/organs/lungs.jpg', label: 'Giải phẫu 3D Phổi & Cây phế quản' },
  digestive: { src: '/images/organs/digestive.jpg', label: 'Giải phẫu 3D Dạ dày, Gan, Tụy & Ruột' },
  nervous: { src: '/images/organs/brain.jpg', label: 'Giải phẫu 3D Bộ não & Thần kinh' },
  excretory: { src: '/images/organs/kidneys.jpg', label: 'Giải phẫu 3D Thận & Bàng quang' },
  sensory: { src: '/images/organs/eye.jpg', label: 'Giải phẫu 3D Cầu mắt & Giác quan' },
  endocrine: { src: '/images/organs/endocrine.jpg', label: 'Giải phẫu 3D Tuyến nội tiết & Tuyến giáp' },
  reproductive: { src: '/images/organs/reproductive.jpg', label: 'Giải phẫu 3D Hệ sinh dục & Sinh sản' },
};

export const HumanBody9SystemsExplorer: React.FC<HumanBody9SystemsExplorerProps> = ({
  onNavigateBack,
  onNavigateToAssessment
}) => {
  // Current view: 'overview' (Grid of 9 Systems) or 'detail' (Deep dive inside a system)
  const [viewState, setViewState] = useState<'overview' | 'detail'>('overview');

  // Selected System (default to 1: Locomotor 🦴)
  const [selectedSystemId, setSelectedSystemId] = useState<string>('locomotor');

  // Selected Organ inside the active system
  const [selectedOrganId, setSelectedOrganId] = useState<string>('skeleton_bones');

  // Search filter
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Mode for viewing organs inside detail view:
  // 'spotlight': Select organ to see high-res 2D vector viewer + dedicated 3 cards (Cấu tạo, Vị trí, Chức năng)
  // 'grid_all': Grid displaying every organ's card with individual illustration, structure, location, function
  const [organDisplayMode, setOrganDisplayMode] = useState<'spotlight' | 'grid_all'>('spotlight');

  // Active section inside the detail page
  const [activeNavSection, setActiveNavSection] = useState<string>('general-function');

  // Refs for smooth scrolling to sections
  const sectionIllustrationRef = useRef<HTMLDivElement>(null);
  const sectionGeneralFunctionRef = useRef<HTMLDivElement>(null);
  const sectionStructureOverviewRef = useRef<HTMLDivElement>(null);
  const sectionOrgansListRef = useRef<HTMLDivElement>(null);
  const sectionOrganStructureRef = useRef<HTMLDivElement>(null);
  const sectionOrganFunctionsRef = useRef<HTMLDivElement>(null);

  // Active System Object
  const currentSystemIndex = useMemo(() => {
    const idx = HUMAN_BODY_9_SYSTEMS.findIndex((s) => s.id === selectedSystemId);
    return idx >= 0 ? idx : 0;
  }, [selectedSystemId]);

  const currentSystem: BodySystemItem = useMemo(() => {
    return HUMAN_BODY_9_SYSTEMS[currentSystemIndex];
  }, [currentSystemIndex]);

  // Active Organ Object
  const currentOrgan: OrganItem = useMemo(() => {
    const found = currentSystem.organs.find((o) => o.id === selectedOrganId);
    return found || currentSystem.organs[0];
  }, [currentSystem, selectedOrganId]);

  // Handle switching to a specific system
  const handleSelectSystem = (systemId: string) => {
    setSelectedSystemId(systemId);
    const targetSys = HUMAN_BODY_9_SYSTEMS.find((s) => s.id === systemId);
    if (targetSys && targetSys.organs.length > 0) {
      setSelectedOrganId(targetSys.organs[0].id);
    }
    setViewState('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to previous system or back to overview
  const handlePreviousStep = () => {
    if (currentSystemIndex > 0) {
      const prevSys = HUMAN_BODY_9_SYSTEMS[currentSystemIndex - 1];
      setSelectedSystemId(prevSys.id);
      setSelectedOrganId(prevSys.organs[0].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setViewState('overview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Navigate to next system or to Step 2
  const handleNextStep = () => {
    if (currentSystemIndex < HUMAN_BODY_9_SYSTEMS.length - 1) {
      const nextSys = HUMAN_BODY_9_SYSTEMS[currentSystemIndex + 1];
      setSelectedSystemId(nextSys.id);
      setSelectedOrganId(nextSys.organs[0].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Finished all 9 systems! Proceed to Step 2
      if (onNavigateToAssessment) {
        onNavigateToAssessment();
      }
    }
  };

  // Scroll to section helper
  const scrollToSection = (sectionKey: string) => {
    setActiveNavSection(sectionKey);
    let targetRef: React.RefObject<HTMLDivElement | null> | null = null;
    if (sectionKey === 'general-function') targetRef = sectionGeneralFunctionRef;
    if (sectionKey === 'structure-overview') targetRef = sectionStructureOverviewRef;
    if (sectionKey === 'organs-list') targetRef = sectionOrgansListRef;
    if (sectionKey === 'organ-structure') targetRef = sectionOrganStructureRef;
    if (sectionKey === 'organ-functions') targetRef = sectionOrganFunctionsRef;

    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const el = document.getElementById(`section-${sectionKey}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Search results across all 9 systems and all organs
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase().trim();

    const results: Array<{
      system: BodySystemItem;
      organ?: OrganItem;
      matchType: 'system' | 'organ';
      highlightText: string;
    }> = [];

    HUMAN_BODY_9_SYSTEMS.forEach((system) => {
      // Check system name or tagline
      if (
        system.name.toLowerCase().includes(query) ||
        system.latinName.toLowerCase().includes(query) ||
        system.tagline.toLowerCase().includes(query) ||
        system.generalFunction.core.toLowerCase().includes(query)
      ) {
        results.push({
          system,
          matchType: 'system',
          highlightText: `${system.name} — ${system.tagline}`
        });
      }

      // Check each organ
      system.organs.forEach((organ) => {
        if (
          organ.name.toLowerCase().includes(query) ||
          organ.nameEn.toLowerCase().includes(query) ||
          organ.summary.toLowerCase().includes(query) ||
          organ.structure.toLowerCase().includes(query) ||
          organ.functions.some((f) => f.toLowerCase().includes(query))
        ) {
          results.push({
            system,
            organ,
            matchType: 'organ',
            highlightText: `${organ.name} (${system.name}): ${organ.summary}`
          });
        }
      });
    });

    return results;
  }, [searchQuery]);

  // Quick suggestion tags for school students
  const quickSearchSuggestions = [
    'Trái tim',
    'Dạ dày',
    'Bộ xương',
    'Phổi & Phế nang',
    'Đôi thận',
    'Đại não',
    'Tuyến yên',
    'Thị giác',
    'Cơ vân'
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-2 sm:px-4 py-2">
      {/* =========================================================
          TOP HEADER: "KHÁM PHÁ CƠ THỂ NGƯỜI"
          Thiết kế khoa học, hiện đại, trực quan, phù hợp với học sinh
         ========================================================= */}
      <header className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950 border border-slate-750 p-6 sm:p-8 shadow-2xl">
        {/* Glow ambient background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            {/* Science Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
              <GraduationCap className="w-4 h-4 text-sky-400" />
              <span>1. Khám Phá Bản Thân • Giải Phẫu Sinh Học</span>
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
            </div>

            {/* Main Title Required: "KHÁM PHÁ CƠ THỂ NGƯỜI" */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-sky-300">
              KHÁM PHÁ CƠ THỂ NGƯỜI
            </h1>

            {/* Subtitle geared towards students */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
              Khám phá toàn cảnh trực quan 8 hệ cơ quan trọng yếu cùng các giác quan của cơ thể người.
              Tìm hiểu cấu tạo chi tiết, vị trí giải phẫu chính xác và cơ chế hoạt động kỳ diệu bảo vệ sự sống.
            </p>
          </div>

          {/* Quick Step 2 CTA */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            {viewState === 'detail' && (
              <button
                id="btn-back-to-overview-top"
                onClick={() => {
                  setViewState('overview');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs sm:text-sm font-bold transition-all shadow-md"
              >
                <Grid className="w-4 h-4 text-sky-400" />
                <span>Danh Sách 9 Hệ</span>
              </button>
            )}

            <button
              id="btn-quick-to-step2"
              onClick={onNavigateToAssessment}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Chuyển Sang: 2. Nhìn Nhận Thói Quen</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* =========================================================
            SEARCH BAR WITH MAGNIFYING GLASS ICON
            Cho phép người dùng nhập tên hệ cơ quan hoặc cơ quan muốn tìm hiểu
           ========================================================= */}
        <div className="relative mt-6 pt-5 border-t border-slate-800/80">
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-sky-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="search-body-system-or-organ"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập tên hệ cơ quan hoặc cơ quan muốn tìm hiểu (ví dụ: dạ dày, tim, phổi, thận, mắt, não...)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-900/90 border border-sky-500/40 text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-white"
              >
                Xóa
              </button>
            )}
          </div>

          {/* Quick tags for students */}
          <div className="flex items-center gap-2 flex-wrap mt-3 text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Gợi ý tìm nhanh:</span>
            {quickSearchSuggestions.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-sky-900/60 hover:text-sky-300 text-slate-300 border border-slate-700/80 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Search Results Dropdown List */}
          {searchQuery.trim() !== '' && (
            <div className="absolute left-0 right-0 mt-2 max-w-2xl max-h-72 overflow-y-auto rounded-2xl bg-slate-900 border border-sky-500/50 shadow-2xl p-2 z-30 space-y-1 backdrop-blur-xl">
              <div className="px-3 py-1.5 text-xs font-bold text-sky-400 flex items-center justify-between border-b border-slate-800">
                <span>Kết quả tìm kiếm ({searchResults.length})</span>
                <span className="text-slate-400 text-[11px]">Bấm vào để mở trực tiếp</span>
              </div>

              {searchResults.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400">
                  Không tìm thấy hệ cơ quan hoặc cơ quan phù hợp với từ khóa "{searchQuery}". Hãy thử từ khác nhé!
                </div>
              ) : (
                searchResults.map((res, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedSystemId(res.system.id);
                      if (res.organ) {
                        setSelectedOrganId(res.organ.id);
                      } else {
                        setSelectedOrganId(res.system.organs[0].id);
                      }
                      setViewState('detail');
                      setSearchQuery('');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-slate-800/90 flex items-center justify-between gap-3 group transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{res.system.iconEmoji}</span>
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-sky-300 flex items-center gap-1.5">
                          {res.organ ? res.organ.name : res.system.name}
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {res.matchType === 'organ' ? 'Cơ quan' : 'Hệ cơ quan'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 line-clamp-1">{res.highlightText}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0" />
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </header>

      {/* =========================================================
          VIEW STATE 1: OVERVIEW (9 MỤC KHÁM PHÁ CHÍNH)
          Ngay bên dưới thanh tìm kiếm là 9 mục khám phá chính, mỗi mục
          được trình bày thành một ô riêng có tên, biểu tượng và hình minh họa
          đặc trưng, giúp người dùng dễ dàng lựa chọn hệ cơ quan muốn tìm hiểu.
         ========================================================= */}
      {viewState === 'overview' && (
        <section className="space-y-6">
          {/* Section Header */}
          <div className="flex items-center justify-between flex-wrap gap-2 px-1">
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full bg-sky-400 animate-pulse" />
              <h2 className="text-lg sm:text-xl font-black text-white">
                9 MỤC KHÁM PHÁ CHÍNH (8 HỆ CƠ QUAN & CÁC GIÁC QUAN)
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Bấm vào từng ô để bắt đầu hành trình khám phá chi tiết
            </span>
          </div>

          {/* 9 Grid Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HUMAN_BODY_9_SYSTEMS.map((system) => {
              const isSelected = selectedSystemId === system.id;
              return (
                <div
                  key={system.id}
                  id={`card-system-overview-${system.id}`}
                  onClick={() => handleSelectSystem(system.id)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 border p-5 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-2xl bg-gradient-to-b from-slate-900 to-slate-950 ${
                    isSelected
                      ? 'border-sky-400 ring-2 ring-sky-400/40 shadow-sky-500/20'
                      : 'border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  {/* Top Badge: System Number & Emoji Icon */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-3xl p-2 rounded-2xl bg-slate-800/80 border border-slate-700/80 group-hover:scale-110 transition-transform">
                          {system.iconEmoji}
                        </span>
                        <div>
                          <span className="text-[11px] font-mono font-bold text-sky-400">
                            MỤC 0{system.number}
                          </span>
                          <h3 className="text-base sm:text-lg font-black text-white group-hover:text-sky-300 transition-colors">
                            {system.name}
                          </h3>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono border border-slate-700">
                        {system.organs.length} cơ quan
                      </span>
                    </div>

                    {/* Authentic 3D Medical Anatomy Illustration */}
                    <div className="w-full h-36 rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden my-3 relative group-hover:border-sky-500/50 transition-colors shadow-inner">
                      <img
                        src={SYSTEM_REALISTIC_IMAGE_MAP[system.id]?.src || '/images/organs/heart.jpg'}
                        alt={system.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] text-sky-300 font-bold px-2 py-1 rounded-xl bg-slate-900/90 backdrop-blur-md border border-sky-500/30">
                        <span>🔬 Ảnh 3D Chân Thật</span>
                        <span className="text-slate-300 font-normal truncate max-w-[140px]">
                          {SYSTEM_REALISTIC_IMAGE_MAP[system.id]?.label || 'Giải phẫu học'}
                        </span>
                      </div>
                    </div>

                    {/* Tagline / Summary */}
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                      {system.tagline}
                    </p>

                    {/* Core Function Highlights preview */}
                    <div className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2.5 space-y-1">
                      <div className="font-semibold text-slate-300 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-sky-400" />
                        <span>Chức năng cốt lõi:</span>
                      </div>
                      <p className="text-slate-400 line-clamp-2 italic">{system.generalFunction.core}</p>
                    </div>
                  </div>

                  {/* Bottom Action Button */}
                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-sky-400 group-hover:text-sky-300">
                    <span>Khám phá chi tiết hệ →</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================
          VIEW STATE 2: DETAIL PAGE FOR THE SELECTED SYSTEM
          Khi người dùng nhấn vào một trong 9 mục, giao diện sẽ chuyển
          sang trang thông tin chi tiết của hệ cơ quan đó.
         ========================================================= */}
      {viewState === 'detail' && (
        <div className="space-y-8 animate-fadeIn">
          {/* =========================================================
              A. STICKY TOP NAVIGATION BAR:
              "Chức năng tổng quát", "Cấu tạo tổng quát", "Các cơ quan",
              "Cấu tạo từng cơ quan", "Chức năng từng cơ quan"
             ========================================================= */}
          <div className="sticky top-2 z-20 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-2.5 shadow-xl flex items-center justify-between flex-wrap gap-2">
            {/* Left: Back button to 9 systems overview */}
            <div className="flex items-center gap-2">
              <button
                id="btn-back-to-all-9-systems"
                onClick={() => {
                  setViewState('overview');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-colors"
                title="Quay lại danh sách 9 hệ cơ quan"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Danh Sách 9 Hệ</span>
              </button>

              {/* Current System Badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-950/60 border border-sky-500/30 text-xs font-bold text-sky-300">
                <span>{currentSystem.iconEmoji}</span>
                <span className="hidden sm:inline">Hệ 0{currentSystem.number}/09:</span>
                <span className="text-white font-black">{currentSystem.name}</span>
              </div>
            </div>

            {/* Middle/Right: 5 Required Navigation Tabs */}
            <div className="flex items-center gap-1 flex-wrap">
              <button
                id="nav-tab-general-function"
                onClick={() => scrollToSection('general-function')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeNavSection === 'general-function'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Chức Năng Tổng Quát
              </button>

              <button
                id="nav-tab-structure-overview"
                onClick={() => scrollToSection('structure-overview')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeNavSection === 'structure-overview'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Cấu Tạo Tổng Quát
              </button>

              <button
                id="nav-tab-organs-list"
                onClick={() => scrollToSection('organs-list')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeNavSection === 'organs-list'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Các Cơ Quan ({currentSystem.organs.length})
              </button>

              <button
                id="nav-tab-organ-structure"
                onClick={() => scrollToSection('organ-structure')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeNavSection === 'organ-structure'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Cấu Tạo Từng Cơ Quan
              </button>

              <button
                id="nav-tab-organ-functions"
                onClick={() => scrollToSection('organ-functions')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeNavSection === 'organ-functions'
                    ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                Chức Năng Từng Cơ Quan
              </button>
            </div>
          </div>

          {/* =========================================================
              B. NỘI DUNG CHÍNH (THEO ĐÚNG TRÌNH TỰ YÊU CẦU):
              1. Đầu tiên: Hình ảnh minh họa lớn về hệ cơ quan
              2. Bên dưới: Thông tin tổng quan ("Chức năng tổng quát")
              3. Tiếp theo: "Cấu tạo tổng quát"
              4. Sau đó: Lần lượt giới thiệu từng cơ quan ("Các cơ quan",
                 mỗi cơ quan có hình ảnh, cấu tạo, vị trí và chức năng)
             ========================================================= */}

          {/* 1. HÌNH ẢNH MINH HỌA LỚN VỀ HỆ CƠ QUAN */}
          <div ref={sectionIllustrationRef} id="section-big-illustration" className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">
                01 • Sơ Đồ Khoa Học & Giải Phẫu Toàn Cảnh
              </span>
              <span className="text-xs text-slate-400">
                Hệ {currentSystemIndex + 1}/9: {currentSystem.name}
              </span>
            </div>

            {/* High-res scientific anatomical vector poster */}
            <SystemLargeIllustration system={currentSystem} />
          </div>

          {/* 2. THÔNG TIN TỔNG QUAN ("CHỨC NĂNG TỔNG QUÁT") */}
          <div
            ref={sectionGeneralFunctionRef}
            id="section-general-function"
            className="rounded-3xl bg-slate-900 border border-slate-750 p-6 sm:p-8 space-y-6 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl p-2.5 rounded-2xl bg-sky-500/20 border border-sky-500/30 text-sky-400">
                <Activity className="w-6 h-6" />
              </span>
              <div>
                <div className="text-xs font-mono font-bold text-sky-400 uppercase">
                  02 • Chức Năng Tổng Quát Của Hệ
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Vai Trò Sinh Học Của {currentSystem.name}
                </h3>
              </div>
            </div>

            {/* Core definition block */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-sky-400 uppercase tracking-wide flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Định nghĩa & Chức năng cốt lõi</span>
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
                {currentSystem.generalFunction.core}
              </p>
              {currentSystem.generalFunction.keyPhrase && (
                <div className="text-xs font-mono text-cyan-300 pt-1">
                  Cơ chế phối hợp: {currentSystem.generalFunction.keyPhrase}
                </div>
              )}
            </div>

            {/* Detailed description */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              {currentSystem.generalFunction.description}
            </p>

            {/* Key highlights checklist */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                Các điểm trọng tâm cần ghi nhớ:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentSystem.generalFunction.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. CẤU TẠO TỔNG QUÁT CỦA HỆ */}
          <div
            ref={sectionStructureOverviewRef}
            id="section-structure-overview"
            className="rounded-3xl bg-slate-900 border border-slate-750 p-6 sm:p-8 space-y-6 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl p-2.5 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
                <Layers className="w-6 h-6" />
              </span>
              <div>
                <div className="text-xs font-mono font-bold text-cyan-400 uppercase">
                  03 • Cấu Tạo Tổng Quát Của Hệ
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Phân Khu Giải Phẫu & Các Thành Phần Chính
                </h3>
              </div>
            </div>

            {/* Structure Summary */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {currentSystem.structureOverview.description}
            </p>

            {/* Main components tags */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300">Các thành phần chính:</span>
              <div className="flex flex-wrap gap-2">
                {currentSystem.structureOverview.mainComponents.map((comp, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800/90 text-sky-300 border border-slate-700 text-xs sm:text-sm font-semibold flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            {/* Anatomical Divisions / Flow Sơ Đồ Phân Nhánh */}
            {currentSystem.structureOverview.flowOrDivision && (
              <div className="space-y-4 pt-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                  Sơ đồ phân loại & đường dẫn giải phẫu:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentSystem.structureOverview.flowOrDivision.map((div, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5"
                    >
                      <h4 className="text-xs sm:text-sm font-black text-sky-400 border-b border-slate-800 pb-1.5">
                        {div.title}
                      </h4>
                      <ul className="space-y-1.5">
                        {div.items.map((item, j) => (
                          <li key={j} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                            <span className="text-sky-500 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 4. CÁC CƠ QUAN THUỘC HỆ (MỖI CƠ QUAN CÓ HÌNH ẢNH, CẤU TẠO, VỊ TRÍ, CHỨC NĂNG) */}
          <div
            ref={sectionOrgansListRef}
            id="section-organs-list"
            className="space-y-6 pt-2"
          >
            {/* Header & Mode Switcher */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-800">
              <div>
                <div className="text-xs font-mono font-bold text-sky-400 uppercase">
                  04 • Danh Sách Chi Tiết Từng Cơ Quan
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  Các Cơ Quan Trực Thuộc {currentSystem.name} ({currentSystem.organs.length})
                </h3>
              </div>

              {/* View Display Mode Toggle */}
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-750 p-1 rounded-2xl">
                <button
                  onClick={() => setOrganDisplayMode('spotlight')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    organDisplayMode === 'spotlight'
                      ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem Tương Tác 2D</span>
                </button>

                <button
                  onClick={() => setOrganDisplayMode('grid_all')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    organDisplayMode === 'grid_all'
                      ? 'bg-sky-500 text-slate-950 shadow-md font-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>Xem Tất Cả Dạng Thẻ</span>
                </button>
              </div>
            </div>

            {/* Sub-Tabs: Organ selector pills (in Spotlight mode) */}
            {organDisplayMode === 'spotlight' && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
                {currentSystem.organs.map((organ, index) => {
                  const isActive = organ.id === selectedOrganId;
                  return (
                    <button
                      key={organ.id}
                      onClick={() => setSelectedOrganId(organ.id)}
                      className={`px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                        isActive
                          ? 'bg-gradient-to-r from-sky-500 to-cyan-500 text-slate-950 font-black shadow-lg shadow-sky-500/20 scale-[1.02]'
                          : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-slate-950/20 flex items-center justify-center text-[11px]">
                        {index + 1}
                      </span>
                      <span>{organ.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* MODE 1: SPOTLIGHT 2D INTERACTIVE VIEWER + 3 BLOCKS (CẤU TẠO, VỊ TRÍ, CHỨC NĂNG) */}
            {organDisplayMode === 'spotlight' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left (5 cols): Organ Vector Illustration Viewer */}
                <div className="lg:col-span-5 space-y-3">
                  <OrganIllustrationViewer
                    illustrationType={currentOrgan.illustrationType}
                    organName={currentOrgan.name}
                    color={currentOrgan.color}
                    accentColor={currentOrgan.accentColor}
                    category={currentOrgan.category}
                  />

                  {/* Latin & English names */}
                  <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <div>
                      <div className="font-semibold text-slate-200">{currentOrgan.nameEn}</div>
                      {currentOrgan.latinName && (
                        <div className="italic text-[11px] text-sky-400/80">{currentOrgan.latinName}</div>
                      )}
                    </div>
                    {currentOrgan.category && (
                      <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] font-mono">
                        {currentOrgan.category}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right (7 cols): 3 Dedicated Content Blocks (Cấu Tạo, Vị Trí, Chức Năng) */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Card 1: VỊ TRÍ CỦA CƠ QUAN */}
                  <div className="p-5 rounded-3xl bg-slate-900 border border-slate-750 space-y-2 shadow-md">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                      <MapPin className="w-4 h-4" />
                      <span>Vị Trí Giải Phẫu Trong Cơ Thể</span>
                    </div>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {getOrganLocation(currentOrgan.id, currentOrgan.location)}
                    </p>
                  </div>

                  {/* Card 2: CẤU TẠO TỪNG CƠ QUAN (ref for navigation) */}
                  <div
                    ref={sectionOrganStructureRef}
                    id="section-organ-structure"
                    className="p-5 rounded-3xl bg-slate-900 border border-slate-750 space-y-3 shadow-md"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wide">
                      <Layers className="w-4 h-4" />
                      <span>Cấu Tạo Của Cơ Quan: {currentOrgan.name}</span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed font-medium">
                      {currentOrgan.structure}
                    </p>

                    {/* Specific Structure Points if available */}
                    {currentOrgan.structurePoints && currentOrgan.structurePoints.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <div className="text-xs font-semibold text-slate-400">Các đặc điểm cấu tạo nổi bật:</div>
                        <div className="space-y-1">
                          {currentOrgan.structurePoints.map((pt, idx) => (
                            <div
                              key={idx}
                              className="text-xs sm:text-sm text-slate-300 flex items-start gap-2 bg-slate-950/60 p-2 rounded-xl border border-slate-800"
                            >
                              <span className="text-sky-400 font-bold">•</span>
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card 3: CHỨC NĂNG TỪNG CƠ QUAN (ref for navigation) */}
                  <div
                    ref={sectionOrganFunctionsRef}
                    id="section-organ-functions"
                    className="p-5 rounded-3xl bg-slate-900 border border-slate-750 space-y-3 shadow-md"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wide">
                      <Activity className="w-4 h-4" />
                      <span>Chức Năng Của Cơ Quan: {currentOrgan.name}</span>
                    </div>

                    <div className="space-y-2">
                      {currentOrgan.functions.map((func, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs sm:text-sm text-slate-200"
                        >
                          <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{func}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* MODE 2: GRID ALL ORGANS (Mỗi cơ quan là 1 thẻ riêng biệt đầy đủ Cấu tạo, Vị trí, Chức năng) */}
            {organDisplayMode === 'grid_all' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentSystem.organs.map((organ, index) => (
                  <div
                    key={organ.id}
                    id={`organ-card-grid-${organ.id}`}
                    className="rounded-3xl bg-slate-900 border border-slate-750 p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-between"
                  >
                    <div>
                      {/* Organ Header */}
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-sky-400">
                              0{index + 1}
                            </span>
                            <h4 className="text-base sm:text-lg font-black text-white">{organ.name}</h4>
                          </div>
                          <p className="text-xs text-slate-400 font-mono italic">{organ.nameEn}</p>
                        </div>
                        {organ.category && (
                          <span className="text-[10px] px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-mono border border-slate-700">
                            {organ.category}
                          </span>
                        )}
                      </div>

                      {/* Small illustration */}
                      <div className="my-3">
                        <OrganIllustrationViewer
                          illustrationType={organ.illustrationType}
                          organName={organ.name}
                          color={organ.color}
                          accentColor={organ.accentColor}
                          category={organ.category}
                        />
                      </div>

                      {/* 1. Vị Trí */}
                      <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 mb-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-400 uppercase tracking-wide mb-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Vị trí:</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {getOrganLocation(organ.id, organ.location)}
                        </p>
                      </div>

                      {/* 2. Cấu Tạo */}
                      <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 mb-3">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-400 uppercase tracking-wide mb-1">
                          <Layers className="w-3.5 h-3.5" />
                          <span>Cấu tạo:</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                          {organ.structure}
                        </p>
                      </div>

                      {/* 3. Chức Năng */}
                      <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 uppercase tracking-wide mb-1">
                          <Activity className="w-3.5 h-3.5" />
                          <span>Chức năng chính:</span>
                        </div>
                        <ul className="space-y-1">
                          {organ.functions.map((f, fi) => (
                            <li key={fi} className="text-xs text-slate-300 flex items-start gap-1.5">
                              <span className="text-emerald-400 font-bold">•</span>
                              <span className="line-clamp-2">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Spotlight CTA */}
                    <div className="pt-2 border-t border-slate-800">
                      <button
                        onClick={() => {
                          setSelectedOrganId(organ.id);
                          setOrganDisplayMode('spotlight');
                        }}
                        className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 text-xs font-bold transition-colors"
                      >
                        Phóng to & Tương tác chuyên sâu cơ quan này →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* =========================================================
              C. CUỐI TRANG: NÚT ĐIỀU HƯỚNG BƯỚC TIẾP THEO & QUAY LẠI
              Ở cuối trang, tại góc dưới cùng bên phải, có một nút nổi bật
              “Bước tiếp theo →”. Khi nhấn vào nút này, người dùng sẽ được chuyển
              sang nội dung hoặc hệ cơ quan tiếp theo trong hành trình “Khám phá cơ thể người”.
              Có thể bổ sung nút “Quay lại” ở góc đối diện để người dùng dễ dàng trở về nội dung trước đó.
             ========================================================= */}
          <div className="pt-8 border-t border-slate-800 flex items-center justify-between flex-wrap gap-4">
            {/* Left Button: "← Quay lại" */}
            <button
              id="btn-nav-previous-step"
              onClick={handlePreviousStep}
              className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs sm:text-sm transition-all shadow-md hover:scale-[1.02]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {currentSystemIndex > 0
                  ? `Quay lại: ${HUMAN_BODY_9_SYSTEMS[currentSystemIndex - 1].name}`
                  : 'Quay lại danh sách 9 hệ'}
              </span>
            </button>

            {/* Right Button: "Bước tiếp theo →" (Nổi bật) */}
            <button
              id="btn-nav-next-step"
              onClick={handleNextStep}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-400 hover:from-sky-400 hover:to-teal-300 text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>
                {currentSystemIndex < HUMAN_BODY_9_SYSTEMS.length - 1
                  ? `Bước tiếp theo: ${HUMAN_BODY_9_SYSTEMS[currentSystemIndex + 1].name} →`
                  : 'Bước tiếp theo: Đánh Giá Bản Thân →'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
