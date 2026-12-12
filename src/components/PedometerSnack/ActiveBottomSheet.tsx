import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Camera, 
  Upload, 
  Sparkles, 
  Flame, 
  Footprints, 
  Trophy, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ChevronDown, 
  Zap, 
  ArrowRight,
  TrendingUp,
  Apple,
  Info,
  Medal,
  Award,
  Calendar,
  Check,
  UserCheck
} from 'lucide-react';
import { SCHOOL_SNACKS_DB, INITIAL_HONOR_ROLL } from '../../data/pedometerSnackData';
import { analyzeSnackWithAi, ScanResult } from '../../services/snackAiService';
import { 
  getUserSteps, 
  saveUserSteps, 
  syncHealthApiSteps, 
  getLastSyncTime 
} from '../../services/pedometerService';
import { StudentHonorItem } from '../../types';

interface ActiveBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'snack' | 'steps';
}

const STORAGE_KEY_USER_ROADMAP_DAYS = 'joyhealth_user_roadmap_completed_days';

export const ActiveBottomSheet: React.FC<ActiveBottomSheetProps> = ({
  isOpen,
  onClose,
  initialTab = 'snack'
}) => {
  const [activeTab, setActiveTab] = useState<'snack' | 'steps'>(initialTab);
  
  // Steps & 30-Day Roadmap State
  const [userSteps, setUserSteps] = useState<number>(getUserSteps());
  const [isSyncingSteps, setIsSyncingSteps] = useState<boolean>(false);
  const [syncSuccessMsg, setSyncSuccessMsg] = useState<string | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<string>(getLastSyncTime());
  
  // 30-Day Perseverance Roadmap state
  const [userRoadmapDays, setUserRoadmapDays] = useState<number>(() => {
    // Check RoadmapJourney saved state if available
    try {
      const savedKey = `joyhit_roadmap_plan-balanced`;
      const stored = localStorage.getItem(savedKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const completedCount = parsed.filter((d: any) => d.dayCompleted).length;
          if (completedCount > 0) return completedCount;
        }
      }
      const customVal = localStorage.getItem(STORAGE_KEY_USER_ROADMAP_DAYS);
      return customVal ? parseInt(customVal, 10) : 12;
    } catch (e) {
      return 12;
    }
  });

  const [honorRollList, setHonorRollList] = useState<StudentHonorItem[]>(() => {
    try {
      const saved = localStorage.getItem('joyhealth_student_honor_roll_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_HONOR_ROLL;
  });

  // Snack Scanner state
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string>('tra-sua-tran-chau');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync state whenever opened
  useEffect(() => {
    if (isOpen) {
      const current = getUserSteps();
      setUserSteps(current);
      setLastSyncTime(getLastSyncTime());
      if (!scanResult) {
        // Run initial snack preview
        analyzeSnackWithAi(null, 'tra-sua-tran-chau', current).then((res) => {
          setScanResult(res);
        });
      }
    } else {
      stopCamera();
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Handle camera start/stop
  const startCamera = async () => {
    setIsCameraActive(true);
    setCapturedImage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {});
      }
    } catch (err) {
      console.warn('Camera access denied or not available, using simulation', err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 320;
      canvas.height = videoRef.current.videoHeight || 240;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCapturedImage(dataUrl);
        stopCamera();
        runAiAnalysis(dataUrl);
      }
    } else {
      // Simulation fallback
      setCapturedImage('data:image/simulated');
      runAiAnalysis('data:image/simulated');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setCapturedImage(result);
        stopCamera();
        runAiAnalysis(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAiAnalysis = async (imageSrc: string | null, presetId?: string) => {
    setIsScanning(true);
    try {
      const result = await analyzeSnackWithAi(imageSrc, presetId, userSteps);
      setScanResult(result);
    } catch (e) {
      console.error('Scan error:', e);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectPreset = (snackId: string) => {
    setSelectedPresetId(snackId);
    stopCamera();
    setCapturedImage(null);
    runAiAnalysis(null, snackId);
  };

  // Check-in +1 Day to 30-Day Perseverance Roadmap
  const handleCheckinRoadmapDay = () => {
    if (userRoadmapDays >= 30) return;
    const nextDays = userRoadmapDays + 1;
    setUserRoadmapDays(nextDays);
    localStorage.setItem(STORAGE_KEY_USER_ROADMAP_DAYS, nextDays.toString());

    // Update honor roll state for current user
    const updated = honorRollList.map((item) => {
      if (item.isCurrentUser) {
        return {
          ...item,
          completedDays: nextDays,
          badgeTitle: nextDays >= 30 ? 'Đại Sứ Sức Khỏe Vàng 🏆' : nextDays >= 20 ? 'Chiến Binh Kiên Trì 🌟' : 'Mầm Xanh Bền Bỉ 🌿'
        };
      }
      return item;
    });
    setHonorRollList(updated);
    try {
      localStorage.setItem('joyhealth_student_honor_roll_v1', JSON.stringify(updated));
    } catch (e) {}
  };

  // Sync Steps via Health Sensor API
  const handleSyncHealthSteps = async () => {
    setIsSyncingSteps(true);
    setSyncSuccessMsg(null);
    try {
      const result = await syncHealthApiSteps();
      setUserSteps(result.steps);
      setLastSyncTime(getLastSyncTime());
      setSyncSuccessMsg(`+${result.added} bước mới từ cảm biến!`);
      // Update snack comparison if active
      if (scanResult) {
        const updatedScan = await analyzeSnackWithAi(capturedImage, scanResult.snack.id, result.steps);
        setScanResult(updatedScan);
      }
      setTimeout(() => setSyncSuccessMsg(null), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncingSteps(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      id="pedometer-snack-bottom-sheet-overlay"
      className="fixed inset-0 z-50 flex flex-col justify-end bg-slate-950/65 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      {/* 50% Screen Bottom Sheet Container */}
      <div 
        id="active-bottom-sheet-content"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl mx-auto h-[55vh] max-h-[58vh] min-h-[400px] bg-slate-900 border-t-2 border-x-2 border-emerald-500/40 rounded-t-[32px] shadow-2xl shadow-emerald-950/70 flex flex-col overflow-hidden animate-slideUp"
      >
        {/* Top Swipe Bar & Actions */}
        <div className="pt-2.5 pb-2 px-4 sm:px-6 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 shrink-0">
          {/* Swipe indicator handle */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-1 rounded-full bg-slate-700 mx-auto" />
            <span className="text-[11px] font-bold text-slate-400">Vuốt xuống để đóng</span>
          </div>

          {/* Quick Dual Switcher Tabs */}
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-750 text-xs font-bold">
            <button
              id="tab-snack-scanner"
              onClick={() => {
                setActiveTab('snack');
                stopCamera();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'snack'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-sm">🥗</span>
              <span>Chụp Đồ Ăn (Calo &amp; Dinh Dưỡng)</span>
            </button>

            <button
              id="tab-step-leaderboard"
              onClick={() => {
                setActiveTab('steps');
                stopCamera();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                activeTab === 'steps'
                  ? 'bg-gradient-to-r from-amber-600 to-yellow-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-sm">🏆</span>
              <span>Vinh Danh Lộ Trình 30 Ngày</span>
            </button>
          </div>

          {/* Close button */}
          <button
            id="btn-close-active-sheet"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-850 hover:bg-rose-500 text-slate-400 hover:text-white transition-colors border border-slate-750 cursor-pointer"
            title="Đóng bảng điều khiển"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: SNACK KCAL & DETAILED NUTRITION (CALO, ĐẠM, XƠ, TINH BỘT, BÉO)     */}
        {/* ========================================================================= */}
        {activeTab === 'snack' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* Top Quick Bar: Camera Trigger & Popular School Snacks */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                {/* Take Photo Camera Button */}
                <button
                  id="btn-open-snack-camera"
                  onClick={isCameraActive ? capturePhoto : startCamera}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{isCameraActive ? 'Bấm Chụp Ngay 📸' : 'Mở Máy Ảnh Chụp Món'}</span>
                </button>

                {/* Upload File button */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold border border-slate-700 transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Tải ảnh</span>
                </button>
              </div>

              {/* Sync steps mini pill */}
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <Footprints className="w-3.5 h-3.5 text-emerald-400" />
                <span>Bước chân hôm nay: <strong className="text-white font-mono">{userSteps.toLocaleString()}</strong></span>
              </div>
            </div>

            {/* Camera Viewfinder (if active) */}
            {isCameraActive && (
              <div className="relative rounded-2xl overflow-hidden bg-black border-2 border-emerald-500 max-h-52 flex items-center justify-center shadow-xl">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-48 object-cover"
                />
                {/* Overlay Scanning Guide */}
                <div className="absolute inset-4 border-2 border-dashed border-emerald-400/70 rounded-xl pointer-events-none flex flex-col justify-between p-2">
                  <span className="text-[10px] bg-emerald-950/80 text-emerald-300 font-bold px-2 py-0.5 rounded self-start">
                    Đặt đĩa/cốc đồ ăn vào giữa khung hình
                  </span>
                  <div className="w-full h-0.5 bg-emerald-400/80 animate-pulse self-center" />
                </div>

                <div className="absolute bottom-2 flex gap-2">
                  <button
                    onClick={capturePhoto}
                    className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg cursor-pointer"
                  >
                    Chụp &amp; Phân Tích Dinh Dưỡng
                  </button>
                  <button
                    onClick={stopCamera}
                    className="px-3 py-1.5 rounded-xl bg-slate-800/90 text-slate-300 hover:text-white font-bold text-xs"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}

            {/* Quick Preset Selector Chips (Bổ sung thêm nhiều món ăn học đường) */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Hoặc chọn nhanh món ăn học đường phổ biến:
              </span>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
                {SCHOOL_SNACKS_DB.map((snack) => (
                  <button
                    key={snack.id}
                    onClick={() => handleSelectPreset(snack.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedPresetId === snack.id && !capturedImage
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                        : 'bg-slate-800/80 hover:bg-slate-750 text-slate-300 border border-slate-750'
                    }`}
                  >
                    <span>{snack.name}</span>
                    <span className="ml-1.5 text-[10px] text-rose-400 font-mono">~{snack.calories} kcal</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Loading Skeleton */}
            {isScanning && (
              <div className="p-8 rounded-2xl bg-slate-850/60 border border-emerald-500/30 flex flex-col items-center justify-center gap-3 text-center animate-pulse">
                <Sparkles className="w-8 h-8 text-emerald-400 animate-spin" />
                <span className="text-sm font-bold text-emerald-300">
                  AI Vision đang phân tích hình ảnh, ước tính Calo, Đạm, Xơ và Tinh Bột...
                </span>
              </div>
            )}

            {/* AI Scan Result Card */}
            {scanResult && !isScanning && (
              <div className="p-4 rounded-2xl bg-slate-850 border border-emerald-500/30 space-y-3.5 shadow-xl animate-fadeIn">
                {/* Title & Calories Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase">
                        {scanResult.source === 'ai_vision' ? '✨ Nhận Diện AI Vision (Gemini)' : 'Thư viện THCS'} ({scanResult.confidenceScore}%)
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-white">
                        {scanResult.snack.name}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400">
                      Khẩu phần: {scanResult.snack.portion}
                    </p>
                  </div>

                  {/* Calories Badge */}
                  <div className="text-left sm:text-right shrink-0">
                    <div className="inline-flex items-center gap-1 text-rose-400 font-black text-lg sm:text-xl">
                      <Flame className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
                      <span>~{scanResult.snack.calories} Kcal</span>
                    </div>
                    <span className="block text-[10px] text-slate-400">Năng lượng nạp vào</span>
                  </div>
                </div>

                {/* DETAILED NUTRITIONAL MACROS BREAKDOWN (Đạm, Xơ, Tinh bột, Đường, Béo) */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Bảng phân tích dưỡng chất chi tiết:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                    {/* Protein / Đạm */}
                    <div className="p-2.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-center">
                      <span className="text-[10px] text-blue-300 block font-bold">🍗 Đạm (Protein)</span>
                      <strong className="text-sm font-black text-white">{scanResult.snack.proteinGram}g</strong>
                    </div>

                    {/* Fiber / Chất xơ */}
                    <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center">
                      <span className="text-[10px] text-emerald-300 block font-bold">🥦 Chất Xơ (Fiber)</span>
                      <strong className="text-sm font-black text-emerald-200">{scanResult.snack.fiberGram}g</strong>
                    </div>

                    {/* Carbs / Tinh bột */}
                    <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-center">
                      <span className="text-[10px] text-amber-300 block font-bold">🌾 Tinh Bột (Carb)</span>
                      <strong className="text-sm font-black text-amber-200">{scanResult.snack.carbGram}g</strong>
                    </div>

                    {/* Sugar / Đường */}
                    <div className="p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-center">
                      <span className="text-[10px] text-purple-300 block font-bold">🍬 Đường (Sugar)</span>
                      <strong className="text-sm font-black text-purple-200">{scanResult.snack.sugarGram}g</strong>
                    </div>

                    {/* Fat / Chất béo */}
                    <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/30 text-center">
                      <span className="text-[10px] text-rose-300 block font-bold">🧈 Chất Béo (Lipid)</span>
                      <strong className="text-sm font-black text-rose-200">{scanResult.snack.fatGram}g</strong>
                    </div>
                  </div>
                </div>

                {/* HIGHLIGHT: Fun Real-life Conversion */}
                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200 leading-relaxed font-semibold flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 text-lg">
                    👟
                  </div>
                  <div>
                    <p className="text-white font-bold">
                      "{scanResult.snack.funReaction}"
                    </p>
                  </div>
                </div>

                {/* Exercise & Step Comparison Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-750 text-center">
                    <span className="text-[10px] text-slate-400 block">Thời gian chạy bộ</span>
                    <strong className="text-sm font-black text-white">~{scanResult.snack.exerciseMinutes} phút</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-750 text-center">
                    <span className="text-[10px] text-slate-400 block">Quy đổi bước chân</span>
                    <strong className="text-sm font-black text-emerald-300">~{scanResult.snack.stepsEquiv.toLocaleString()} bước</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-750 text-center">
                    <span className="text-[10px] text-slate-400 block">Đã đi hôm nay</span>
                    <strong className="text-sm font-black text-teal-300">{userSteps.toLocaleString()} bước</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-750 text-center">
                    <span className="text-[10px] text-slate-400 block">Độ tiêu hao</span>
                    <strong className={`text-sm font-black ${scanResult.comparisonWithUserSteps.hasCovered ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {scanResult.comparisonWithUserSteps.hasCovered ? '✅ Đã tiêu hết' : `Còn ~${Math.max(0, scanResult.snack.stepsEquiv - userSteps).toLocaleString()} bước`}
                    </strong>
                  </div>
                </div>

                {/* Health Advice */}
                <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-750 text-xs text-slate-300 flex items-start gap-2">
                  <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Lời khuyên dinh dưỡng:</strong> {scanResult.snack.healthAdvice}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: BẢNG VINH DANH HỌC SINH KIÊN TRÌ THEO LỘ TRÌNH 30 NGÀY            */}
        {/* Khi học sinh tham gia lộ trình 30 ngày - hệ thống sẽ ghi nhận + vinh danh */}
        {/* ========================================================================= */}
        {activeTab === 'steps' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* Top Student 30-Day Roadmap Progress Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/60 via-slate-850 to-emerald-950/60 border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="w-13 h-13 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center text-3xl shadow-inner shrink-0">
                  🏅
                </div>
                <div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                      Lộ Trình Rèn Luyện 30 Ngày Của Bạn
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 text-[10px] font-bold border border-amber-500/30">
                      Lớp 9C8
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 justify-center sm:justify-start mt-0.5">
                    <span className="text-2xl font-black text-white font-mono">{userRoadmapDays} / 30</span>
                    <span className="text-xs text-slate-300 font-bold">Ngày kiên trì</span>
                    <span className="text-xs text-emerald-400 font-bold">
                      ({Math.round((userRoadmapDays / 30) * 100)}%)
                    </span>
                  </div>

                  {/* Visual Progress Bar */}
                  <div className="w-48 sm:w-64 h-2.5 rounded-full bg-slate-800 overflow-hidden mt-1.5">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-500"
                      style={{ width: `${Math.min(100, (userRoadmapDays / 30) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Check-in & Sync Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <button
                  id="btn-checkin-roadmap-day"
                  onClick={handleCheckinRoadmapDay}
                  disabled={userRoadmapDays >= 30}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-xs shadow-md transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-slate-950" />
                  <span>{userRoadmapDays >= 30 ? '🎉 Đã Chạm Đích 30 Ngày' : '+ Điểm Danh Hôm Nay'}</span>
                </button>

                <button
                  id="btn-sync-steps-api"
                  onClick={handleSyncHealthSteps}
                  disabled={isSyncingSteps}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white font-bold text-xs border border-slate-700 transition-all active:scale-95 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSteps ? 'animate-spin' : ''}`} />
                  <span>{isSyncingSteps ? 'Đang đọc...' : 'Đồng Bộ'}</span>
                </button>
              </div>
            </div>

            {/* Vinh danh Banner */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1 pt-1">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>BẢNG VINH DANH HỌC SINH KIÊN TRÌ (LỘ TRÌNH 30 NGÀY)</span>
              </span>
              <span className="text-[11px] text-slate-400">THCS Châu Văn Liêm</span>
            </div>

            {/* Student Honor List */}
            <div className="space-y-2 pr-1 max-h-60 overflow-y-auto">
              {honorRollList.map((student, idx) => {
                const isComplete = student.completedDays >= 30;
                return (
                  <div
                    key={student.id}
                    className={`p-3 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 border transition-all ${
                      student.isCurrentUser
                        ? 'bg-amber-950/40 border-amber-400/80 text-white shadow-lg ring-1 ring-amber-500/40'
                        : isComplete
                        ? 'bg-slate-850/90 border-amber-500/30 text-slate-200'
                        : 'bg-slate-850/60 border-slate-750 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Avatar Circle */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 border ${
                        isComplete
                          ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 border-amber-300 shadow-md'
                          : 'bg-slate-800 text-amber-300 border-slate-700'
                      }`}>
                        {student.avatarText}
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <strong className="text-sm font-bold text-white">
                            {student.studentName}
                          </strong>
                          <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 text-[10px] font-semibold border border-slate-700">
                            Lớp {student.className}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-black border border-amber-500/30">
                            {student.badgeTitle}
                          </span>
                          {student.isCurrentUser && (
                            <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 text-[9px] font-black uppercase">
                              Bạn 🏆
                            </span>
                          )}
                        </div>

                        <p className="text-[11px] text-slate-300 leading-tight italic">
                          "{student.motto}"
                        </p>
                      </div>
                    </div>

                    {/* Progress Badge */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                      <div className="text-left sm:text-right">
                        <div className="flex items-center gap-1">
                          <strong className="text-sm font-black text-amber-300">
                            {student.completedDays}/30
                          </strong>
                          <span className="text-[10px] text-slate-400">ngày</span>
                        </div>
                        <span className="text-[10px] text-slate-400 block">
                          Bắt đầu: {student.joinedDate}
                        </span>
                      </div>

                      {isComplete ? (
                        <span className="px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs font-black flex items-center gap-1 shadow-md">
                          <span>Vinh danh</span>
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700">
                          Đang bền bỉ
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
