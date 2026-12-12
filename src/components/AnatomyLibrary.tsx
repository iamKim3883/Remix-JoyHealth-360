import React, { useState, useMemo } from 'react';
import { SystemInfo, OrganKnowledge, MedicalDisease } from '../types';
import { ANATOMY_SYSTEMS, ORGAN_KNOWLEDGE_BASE } from '../data/anatomyLibraryData';
import { Anatomy2DDiagram } from './Anatomy2DDiagram';
import {
  Brain,
  Heart,
  Wind,
  Utensils,
  Activity,
  Sparkles,
  Flame,
  Layers,
  Shield,
  ShieldCheck,
  Eye,
  Search,
  ArrowLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Apple,
  Info,
  Stethoscope,
  X,
  BookOpen,
  Zap,
  HelpCircle,
  ExternalLink,
  Award,
  Compass,
  Database
} from 'lucide-react';

interface AnatomyLibraryProps {
  onNavigateBack?: () => void;
  onNavigateToAssessment?: () => void;
}

type ViewState =
  | { mode: 'systems_list' }
  | { mode: 'organ_list'; systemId: string }
  | { mode: 'organ_knowledge'; systemId: string; organId: string }
  | { mode: 'disease_detail'; systemId: string; organId: string; diseaseId: string };

export const AnatomyLibrary: React.FC<AnatomyLibraryProps> = ({
  onNavigateBack,
  onNavigateToAssessment
}) => {
  // Navigation State Stack
  const [viewState, setViewState] = useState<ViewState>({ mode: 'systems_list' });

  // Global Search State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState<boolean>(false);

  // Icon Map Helper
  const getSystemIcon = (iconName: string, className = 'w-6 h-6') => {
    switch (iconName) {
      case 'Brain': return <Brain className={className} />;
      case 'Heart': return <Heart className={className} />;
      case 'Wind': return <Wind className={className} />;
      case 'Utensils': return <Utensils className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Flame': return <Flame className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Eye': return <Eye className={className} />;
      default: return <Activity className={className} />;
    }
  };

  // Search Filtering across Systems, Organs, and Diseases
  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];

    const matchedSystems: { type: 'system'; system: SystemInfo }[] = [];
    const matchedOrgans: { type: 'organ'; organ: OrganKnowledge; system: SystemInfo }[] = [];
    const matchedDiseases: { type: 'disease'; disease: MedicalDisease; organ: OrganKnowledge; system: SystemInfo }[] = [];

    ANATOMY_SYSTEMS.forEach((system) => {
      if (system.name.toLowerCase().includes(q) || system.nameEn.toLowerCase().includes(q)) {
        matchedSystems.push({ type: 'system', system });
      }

      system.organIds.forEach((organId) => {
        const organ = ORGAN_KNOWLEDGE_BASE[organId];
        if (organ) {
          if (
            organ.name.toLowerCase().includes(q) ||
            organ.nameEn.toLowerCase().includes(q) ||
            organ.latinName.toLowerCase().includes(q)
          ) {
            matchedOrgans.push({ type: 'organ', organ, system });
          }

          organ.section06_Diseases.forEach((disease) => {
            if (
              disease.name.toLowerCase().includes(q) ||
              disease.nameEn.toLowerCase().includes(q) ||
              disease.shortDesc.toLowerCase().includes(q)
            ) {
              matchedDiseases.push({ type: 'disease', disease, organ, system });
            }
          });
        }
      });
    });

    return [...matchedSystems, ...matchedOrgans, ...matchedDiseases];
  }, [searchQuery]);

  // Back Button Navigation Logic
  const handleGoBack = () => {
    switch (viewState.mode) {
      case 'disease_detail':
        setViewState({
          mode: 'organ_knowledge',
          systemId: viewState.systemId,
          organId: viewState.organId
        });
        break;
      case 'organ_knowledge':
        setViewState({
          mode: 'organ_list',
          systemId: viewState.systemId
        });
        break;
      case 'organ_list':
        setViewState({ mode: 'systems_list' });
        break;
      case 'systems_list':
      default:
        if (onNavigateBack) onNavigateBack();
        break;
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-900 text-slate-100 font-sans pb-16 space-y-8">
      
      {/* GLOBAL TOP NAVIGATION & SEARCH BAR */}
      <div className="sticky top-0 z-30 bg-slate-900/95 border-b border-slate-800 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={handleGoBack}
            className="px-3.5 py-2 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-bold transition-all flex items-center gap-2 shadow-md group"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400 group-hover:-translate-x-0.5 transition-transform" />
            <span>
              {viewState.mode === 'systems_list' ? 'Quay Lại Hub' : 'QUAY LẠI'}
            </span>
          </button>

          {/* Breadcrumb path */}
          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-400">
            <span
              onClick={() => setViewState({ mode: 'systems_list' })}
              className="hover:text-emerald-400 cursor-pointer transition-colors"
            >
              PHÂN LOẠI TỪNG HỆ
            </span>
            {viewState.mode !== 'systems_list' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span
                  onClick={() =>
                    setViewState({
                      mode: 'organ_list',
                      systemId: viewState.systemId
                    })
                  }
                  className="hover:text-emerald-400 cursor-pointer transition-colors uppercase text-slate-200"
                >
                  {ANATOMY_SYSTEMS.find((s) => s.id === viewState.systemId)?.name}
                </span>
              </>
            )}
            {(viewState.mode === 'organ_knowledge' || viewState.mode === 'disease_detail') && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-emerald-400 uppercase font-black">
                  {ORGAN_KNOWLEDGE_BASE[viewState.organId]?.name}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative max-w-md w-full">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-850 border border-slate-750 focus-within:border-emerald-500 shadow-inner transition-all">
            <Search className="w-4 h-4 text-emerald-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              onFocus={() => setSearchFocused(true)}
              placeholder="Tìm kiếm cơ quan hoặc bệnh (Dạ dày, Tim, Hen suyễn...)"
              className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchFocused(false);
                }}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {searchFocused && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-750 rounded-2xl shadow-2xl overflow-hidden z-40 max-h-80 overflow-y-auto backdrop-blur-md space-y-1 p-2">
              {searchResults.map((item, idx) => {
                if (item.type === 'system') {
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setViewState({ mode: 'organ_list', systemId: item.system.id });
                        setSearchQuery('');
                        setSearchFocused(false);
                      }}
                      className="w-full text-left p-3 rounded-xl hover:bg-slate-800 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                          {getSystemIcon(item.system.iconName, 'w-4 h-4')}
                        </div>
                        <div>
                          <div className="text-xs font-black text-white">{item.system.name}</div>
                          <div className="text-[10px] text-slate-400">{item.system.nameEn} • Hệ cơ quan</div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  );
                } else if (item.type === 'organ') {
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setViewState({
                          mode: 'organ_knowledge',
                          systemId: item.system.id,
                          organId: item.organ.id
                        });
                        setSearchQuery('');
                        setSearchFocused(false);
                      }}
                      className="w-full text-left p-3 rounded-xl hover:bg-emerald-500/10 transition-all flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-black text-white flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>{item.organ.name}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">{item.system.name} • {item.organ.latinName}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  );
                } else {
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setViewState({
                          mode: 'disease_detail',
                          systemId: item.system.id,
                          organId: item.organ.id,
                          diseaseId: item.disease.id
                        });
                        setSearchQuery('');
                        setSearchFocused(false);
                      }}
                      className="w-full text-left p-3 rounded-xl hover:bg-rose-500/10 transition-all flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs font-black text-rose-400 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>{item.disease.name}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">Bệnh thuộc {item.organ.name} ({item.system.name})</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  );
                }
              })}
            </div>
          )}
        </div>
      </div>

      {/* ==================================================
          1. VIEW 1: TRANG "PHÂN LOẠI TỪNG HỆ"
         ================================================== */}
      {viewState.mode === 'systems_list' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 animate-in fade-in duration-300">
          
          {/* Header Title */}
          <div className="space-y-3 border-b border-slate-800 pb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <BookOpen className="w-4 h-4" />
              <span>THƯ VIỆN GIẢI PHẪU SỐ JOYHIT</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
              PHÂN LOẠI TỪNG HỆ
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-medium">
              Khám phá cơ thể con người qua từng hệ cơ quan với dữ liệu giải phẫu chuẩn y khoa.
            </p>
          </div>

          {/* 12 System Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {ANATOMY_SYSTEMS.map((system) => (
              <div
                key={system.id}
                onClick={() => setViewState({ mode: 'organ_list', systemId: system.id })}
                className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-slate-850/90 border border-slate-750 hover:border-emerald-500/60 hover:bg-slate-800 shadow-xl hover:shadow-2xl hover:shadow-emerald-950/30 hover:-translate-y-1 transition-all cursor-pointer group space-y-3 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Background Glow */}
                <div
                  className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                  style={{ backgroundColor: system.color }}
                />

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-md transition-transform group-hover:scale-110 border"
                      style={{
                        backgroundColor: `${system.color}20`,
                        borderColor: `${system.color}50`,
                        color: system.color
                      }}
                    >
                      {getSystemIcon(system.iconName, 'w-5 h-5')}
                    </div>
                    <span className="text-[10px] sm:text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
                      {system.organIds.length} Cơ Quan
                    </span>
                  </div>

                  <div>
                    <h4 className="font-black text-sm sm:text-base text-white group-hover:text-emerald-400 transition-colors line-clamp-1 uppercase">
                      {system.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono line-clamp-1">
                      {system.nameEn} • {system.latinName}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed hidden sm:block">
                    {system.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:translate-x-0.5 transition-transform relative z-10 mt-2">
                  <span>Khám phá sơ đồ 2D</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================
          2. VIEW 2: TRANG "DANH SÁCH CƠ QUAN CỦA HỆ"
         ================================================== */}
      {viewState.mode === 'organ_list' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 animate-in fade-in duration-300">
          {(() => {
            const system = ANATOMY_SYSTEMS.find((s) => s.id === viewState.systemId);
            if (!system) return null;

            // Get organs belonging to this system
            const organsInSystem = system.organIds
              .map((id) => ORGAN_KNOWLEDGE_BASE[id])
              .filter(Boolean);

            return (
              <>
                {/* System Header */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-850 border border-slate-750 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {getSystemIcon(system.iconName, 'w-4 h-4')}
                      <span className="uppercase">{system.groupName}</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                      {system.name}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                      {system.shortDescription}
                    </p>
                  </div>

                  <button
                    onClick={() => setViewState({ mode: 'systems_list' })}
                    className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4 text-emerald-400" />
                    <span>Xem Tất Cả Các Hệ</span>
                  </button>
                </div>

                {/* Organ Cards List */}
                <div className="space-y-4">
                  <h2 className="text-xs font-black text-slate-400 uppercase tracking-wider">
                    DANH SÁCH CƠ QUAN THUỘC {system.name.toUpperCase()} ({organsInSystem.length})
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {organsInSystem.map((organ) => (
                      <div
                        key={organ.id}
                        onClick={() =>
                          setViewState({
                            mode: 'organ_knowledge',
                            systemId: system.id,
                            organId: organ.id
                          })
                        }
                        className="group rounded-3xl bg-slate-850 border border-slate-750 hover:border-emerald-500/50 p-6 flex flex-col justify-between space-y-6 shadow-xl hover:shadow-2xl hover:shadow-emerald-950/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                      >
                        {/* 3D Organ Preview Card Header */}
                        <div className="h-44 rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-emerald-500/30 transition-colors">
                          {/* Visual 3D Rendering Badge */}
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-slate-950/80 border border-slate-750 text-[10px] font-black text-emerald-400 flex items-center gap-1.5 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>HÌNH ẢNH GIẢI PHẪU 2D</span>
                          </div>

                          {/* Center Realistic Render Icon */}
                          <div
                            className="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300"
                            style={{
                              backgroundColor: `${organ.color}20`,
                              border: `2px solid ${organ.color}50`,
                              color: organ.color
                            }}
                          >
                            {getSystemIcon(organ.iconName, 'w-10 h-10')}
                          </div>
                        </div>

                        {/* Organ Name Card Label ONLY */}
                        <div className="flex items-center justify-between pt-2">
                          <div>
                            <h3 className="text-xl font-black text-white group-hover:text-emerald-400 transition-colors uppercase">
                              {organ.name}
                            </h3>
                            <p className="text-xs font-mono text-slate-400">{organ.latinName} • {organ.nameEn}</p>
                          </div>

                          <div className="w-10 h-10 rounded-2xl bg-slate-800 group-hover:bg-emerald-500 group-hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all shadow-md">
                            <ChevronRight className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* ==================================================
          3. VIEW 3: "TRANG KIẾN THỨC CƠ QUAN"
         ================================================== */}
      {viewState.mode === 'organ_knowledge' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 animate-in fade-in duration-300">
          {(() => {
            const organ = ORGAN_KNOWLEDGE_BASE[viewState.organId];
            if (!organ) return null;

            return (
              <>
                {/* Header Title & Back button */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <button
                    onClick={handleGoBack}
                    className="px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold transition-all flex items-center gap-2 border border-slate-700 shadow-md"
                  >
                    <ArrowLeft className="w-4 h-4 text-emerald-400" />
                    <span>Quay Lại Danh Sách Cơ Quan</span>
                  </button>

                  <div className="text-right">
                    <h1 className="text-2xl sm:text-3xl font-black text-white uppercase">
                      TRANG KIẾN THỨC GIẢI PHẪU: {organ.name}
                    </h1>
                    <p className="text-xs font-mono text-slate-400">{organ.systemName} • {organ.latinName}</p>
                  </div>
                </div>

                {/* 2D INTERACTIVE ORGAN ANATOMICAL DIAGRAM */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      MINH HỌA GIẢI PHẪU 2D TRỰC QUAN (HÌNH THỂ & MẶT CẮT CẤU TRÚC)
                    </span>
                    <span className="text-[11px] text-slate-400">Xem hình thể ngoài & mặt cắt giải phẫu • Zoom phóng to</span>
                  </div>

                  <Anatomy2DDiagram
                    organId={organ.id}
                    organName={organ.name}
                    color={organ.color}
                    glowColor={organ.glowColor}
                    parts={organ.section02_Structure.parts}
                  />
                </div>

                {/* DETAILED KNOWLEDGE SECTIONS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
                  
                  {/* LEFT 2 COLUMNS: CORE ANATOMY & PHYSIOLOGY */}
                  <div className="lg:col-span-2 space-y-8">
                    
                    {/* TỔNG QUAN GIẢI PHẪU */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-emerald-400" />
                          TỔNG QUAN GIẢI PHẪU
                        </h3>
                        <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[10px] font-mono font-bold text-slate-300">
                          Hình thái & Vị trí
                        </span>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed font-normal">
                        {organ.section01_Overview}
                      </p>
                    </div>

                    {/* CẤU TẠO CHI TIẾT */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                          <Layers className="w-4 h-4 text-amber-400" />
                          CẤU TẠO CHI TIẾT & MÔ HỌC
                        </h3>
                        <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[10px] font-mono font-bold text-slate-300">
                          Các phần giải phẫu
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">{organ.section02_Structure.overview}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {organ.section02_Structure.parts.map((part, idx) => (
                          <div key={idx} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                            <div className="font-bold text-white text-xs text-emerald-300">{part.name}</div>
                            <div className="text-[11px] text-slate-400 leading-relaxed">{part.desc}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CHỨC NĂNG SINH HỌC */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h3 className="text-xs font-black text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                          <Activity className="w-4 h-4 text-cyan-400" />
                          CHỨC NĂNG SINH HỌC TỐI QUAN TRỌNG
                        </h3>
                        <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[10px] font-mono font-bold text-slate-300">
                          Sinh lý học
                        </span>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 font-bold text-xs text-white">
                        {organ.section03_Function.main}
                      </div>

                      <div className="space-y-2">
                        {organ.section03_Function.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CƠ CHẾ HOẠT ĐỘNG */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-3 shadow-xl">
                      <h3 className="text-xs font-black text-purple-400 uppercase tracking-wider flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-400" />
                        CƠ CHẾ HOẠT ĐỘNG
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {organ.section04_Mechanism}
                      </p>
                    </div>

                    {/* CÁC CƠ QUAN LIÊN QUAN */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <h3 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-2">
                        <Compass className="w-4 h-4 text-rose-400" />
                        CÁC CƠ QUAN LIÊN QUAN TRONG HỆ
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {organ.section05_RelatedOrgans.map((rel, idx) => (
                          <div key={idx} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                            <div className="font-bold text-white text-xs text-emerald-300">{rel.name}</div>
                            <div className="text-[11px] text-slate-400 leading-relaxed">{rel.relationship}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* BỆNH THƯỜNG GẶP */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-rose-500/30 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h3 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-rose-400" />
                          KHI CƠ QUAN BỊ BỆNH (BỆNH THƯỜNG GẶP)
                        </h3>
                        <span className="text-[10px] text-slate-400">Click để xem giải phẫu bệnh lý</span>
                      </div>

                      <div className="space-y-3">
                        {organ.section06_Diseases.map((disease) => (
                          <div
                            key={disease.id}
                            onClick={() =>
                              setViewState({
                                mode: 'disease_detail',
                                systemId: viewState.systemId,
                                organId: organ.id,
                                diseaseId: disease.id
                              })
                            }
                            className="group p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 hover:bg-rose-500/10 transition-all cursor-pointer flex items-center justify-between"
                          >
                            <div className="space-y-1">
                              <div className="font-black text-sm text-rose-300 group-hover:text-rose-400 transition-colors flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-400" />
                                <span>{disease.name}</span>
                              </div>
                              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                                {disease.shortDesc}
                              </p>
                            </div>

                            <div className="w-8 h-8 rounded-xl bg-slate-800 group-hover:bg-rose-500 group-hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all shrink-0">
                              <ChevronRight className="w-4 h-4" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MANDATORY SECTION: NGUỒN THAM KHẢO GIẢI PHẪU Y KHOA */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-sky-500/30 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <h3 className="text-xs font-black text-sky-400 uppercase tracking-wider flex items-center gap-2">
                          <Database className="w-4 h-4 text-sky-400" />
                          NGUỒN THAM KHẢO GIẢI PHẪU Y KHOA
                        </h3>
                        <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 text-[10px] font-mono font-bold border border-sky-500/20">
                          Medical Reference Sources
                        </span>
                      </div>

                      <div className="space-y-3">
                        {organ.references.map((ref, idx) => (
                          <div key={idx} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3">
                            <div className="space-y-0.5">
                              <div className="font-bold text-xs text-slate-100 flex items-center gap-2">
                                <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                <span>{ref.title}</span>
                              </div>
                              <div className="text-[11px] text-slate-400 font-mono">{ref.source}</div>
                            </div>

                            {ref.url && (
                              <a
                                href={ref.url}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-bold border border-slate-700 flex items-center gap-1 shrink-0 transition-colors"
                              >
                                <span>Xem Nguồn</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        ))}

                        {/* Attribution Disclaimer Label */}
                        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 leading-relaxed italic flex items-start gap-2">
                          <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>
                            Minh họa giáo dục dựa trên nguồn giải phẫu y khoa tham khảo (National Institutes of Health / Medical Imaging Atlas).
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* RIGHT COLUMN: WARNINGS, PREVENTION, NUTRITION */}
                  <div className="space-y-8">
                    
                    {/* DẤU HIỆU CẦN CHÚ Ý */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        DẤU HIỆU BÁO ĐỘNG CẦN CHÚ Ý
                      </h3>
                      <div className="space-y-2">
                        {organ.section07_WarningSigns.map((sign, idx) => (
                          <div key={idx} className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                            <span>{sign}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PHÒNG NGỪA VÀ BẢO VỆ */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        PHÒNG NGỪA VÀ BẢO VỆ
                      </h3>
                      <div className="space-y-2">
                        {organ.section08_Prevention.map((prev, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{prev}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* THỰC PHẨM / THÓI QUEN CÓ LỢI */}
                    <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-4 shadow-xl">
                      <h3 className="text-xs font-black text-teal-400 uppercase tracking-wider flex items-center gap-2">
                        <Apple className="w-4 h-4 text-teal-400" />
                        THỰC PHẨM & THÓI QUEN CÓ LỢI
                      </h3>

                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block">Thực phẩm nuôi dưỡng:</span>
                        {organ.section09_BeneficialHabits.foods.map((food, idx) => (
                          <div key={idx} className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-0.5">
                            <div className="font-bold text-xs text-white flex items-center gap-1.5">
                              <Apple className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{food.name}</span>
                            </div>
                            <div className="text-[11px] text-slate-400">{food.benefit}</div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-800">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block">Thói quen sống tích cực:</span>
                        {organ.section09_BeneficialHabits.habits.map((habit, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{habit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* ==================================================
          4. VIEW 4: "TRANG KIẾN THỨC CHUYÊN SÂU BỆNH LÝ"
         ================================================== */}
      {viewState.mode === 'disease_detail' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 animate-in fade-in duration-300">
          {(() => {
            const organ = ORGAN_KNOWLEDGE_BASE[viewState.organId];
            if (!organ) return null;

            const disease = organ.section06_Diseases.find((d) => d.id === viewState.diseaseId);
            if (!disease) return null;

            return (
              <>
                {/* Header Title & Back button */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <button
                    onClick={handleGoBack}
                    className="px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold transition-all flex items-center gap-2 border border-slate-700 shadow-md"
                  >
                    <ArrowLeft className="w-4 h-4 text-rose-400" />
                    <span>Quay Lại Trang Cơ Quan {organ.name}</span>
                  </button>

                  <div className="text-right">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      THÔNG TIN BỆNH LÝ Y KHOA
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-black text-white uppercase mt-1">
                      {disease.name}
                    </h1>
                  </div>
                </div>

                {/* 2D PATHOLOGICAL ORGAN DIAGRAM */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-400" />
                      MINH HỌA GIẢI PHẪU 2D BỆNH LÝ - CHẨN ĐOÁN HÌNH THÁI
                    </span>
                    <span className="text-[11px] text-slate-400">Minh họa biến đổi mô bệnh lý</span>
                  </div>

                  <Anatomy2DDiagram
                    organId={organ.id}
                    organName={organ.name}
                    color={organ.color}
                    glowColor={organ.glowColor}
                    parts={organ.section02_Structure.parts}
                    isPathological={true}
                    diseaseName={disease.name}
                    diseaseDesc={disease.shortDesc}
                  />
                </div>

                {/* VISUAL 3D ANATOMICAL COMPARISON (NORMAL VS DISEASED) */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-850 border border-slate-750 space-y-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <h2 className="text-lg font-black text-white uppercase tracking-tight">
                        SO SÁNH CẤU TRÚC GIẢI PHẪU (BÌNH THƯỜNG VS MẮC BỆNH)
                      </h2>
                      <p className="text-xs text-slate-400">Hình ảnh minh họa khoa học sự thay đổi cấu trúc khi mắc bệnh</p>
                    </div>

                    <span className="px-3 py-1 rounded-xl bg-slate-800 text-xs font-mono font-bold text-slate-300 border border-slate-700">
                      Giáo Dục Trực Quan
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* NORMAL ORGAN CARD */}
                    <div className="p-5 rounded-2xl bg-slate-900 border border-emerald-500/40 space-y-3">
                      <div className="flex items-center gap-2 text-emerald-400 font-black text-xs uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{disease.comparison.normalTitle}</span>
                      </div>

                      <div className="h-40 rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col items-center justify-center text-center space-y-2">
                        <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                          {getSystemIcon(organ.iconName, 'w-8 h-8')}
                        </div>
                        <span className="text-xs font-bold text-emerald-300">Cấu Trúc Mô Bình Thường</span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {disease.comparison.normalDesc}
                      </p>
                    </div>

                    {/* DISEASED ORGAN CARD */}
                    <div className="p-5 rounded-2xl bg-slate-900 border border-rose-500/40 space-y-3">
                      <div className="flex items-center gap-2 text-rose-400 font-black text-xs uppercase tracking-wider">
                        <AlertTriangle className="w-4 h-4" />
                        <span>{disease.comparison.diseasedTitle}</span>
                      </div>

                      <div className="h-40 rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col items-center justify-center text-center space-y-2">
                        <div className="w-16 h-16 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 flex items-center justify-center animate-pulse">
                          <AlertTriangle className="w-8 h-8" />
                        </div>
                        <span className="text-xs font-bold text-rose-300">Biến Đổi Cấu Trúc Bệnh Lý</span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {disease.comparison.diseasedDesc}
                      </p>
                    </div>
                  </div>

                  {/* KEY STRUCTURAL DIFFERENCES */}
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <span className="text-xs font-black text-amber-400 uppercase tracking-wider block">
                      ĐIỂM KHÁC BIỆT GIẢI PHẪU CHÍNH:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      {disease.comparison.keyDifferences.map((diff, idx) => (
                        <li key={idx} className="leading-relaxed">{diff}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* DISEASE DETAILED MEDICAL SECTIONS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* BỆNH ẢNH HƯỞNG NHƯ THẾ NÀO */}
                  <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-3 shadow-xl">
                    <h3 className="text-xs font-black text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      BỆNH ẢNH HƯỞNG NHƯ THẾ NÀO?
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed font-normal">
                      {disease.howItAffects}
                    </p>
                  </div>

                  {/* BỘ PHẬN NÀO BỊ ẢNH HƯỞNG */}
                  <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-3 shadow-xl">
                    <h3 className="text-xs font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                      <Stethoscope className="w-4 h-4" />
                      BỘ PHẬN BỊ TỔN THƯƠNG TRỰC TIẾP
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed font-normal">
                      {disease.affectedStructure}
                    </p>
                  </div>

                  {/* DẤU HIỆU THƯỜNG GẶP */}
                  <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-3 shadow-xl">
                    <h3 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      DẤU HIỆU THƯỜNG GẶP (TRIỆU CHỨNG)
                    </h3>
                    <div className="space-y-1.5">
                      {disease.symptoms.map((sym, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                          <span>{sym}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* YẾU TỐ NGUY CƠ */}
                  <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-3 shadow-xl">
                    <h3 className="text-xs font-black text-purple-400 uppercase tracking-wider flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      YẾU TỐ NGUY CƠ TĂNG BỆNH
                    </h3>
                    <div className="space-y-1.5">
                      {disease.riskFactors.map((rf, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                          <span>{rf}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CÁCH PHÒNG NGỪA */}
                  <div className="p-6 rounded-3xl bg-slate-850 border border-slate-750 space-y-3 shadow-xl">
                    <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4" />
                      CÁCH PHÒNG NGỪA VÀ KIỂM SOÁT
                    </h3>
                    <div className="space-y-1.5">
                      {disease.prevention.map((prev, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{prev}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* KHI NÀO NÊN TÌM SỰ HỖ TRỢ Y TẾ */}
                  <div className="p-6 rounded-3xl bg-rose-500/10 border border-rose-500/30 space-y-3 shadow-xl">
                    <h3 className="text-xs font-black text-rose-300 uppercase tracking-wider flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-rose-400" />
                      KHI NÀO NÊN TÌM SỰ HỖ TRỢ Y TẾ?
                    </h3>
                    <div className="space-y-1.5">
                      {disease.whenToSeekMedicalAdvice.map((adv, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-rose-200">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          <span className="font-bold">{adv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </>
            );
          })()}
        </div>
      )}

    </div>
  );
};
