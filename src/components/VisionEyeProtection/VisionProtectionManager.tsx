import React, { useState, useEffect, useRef } from 'react';
import {
  Eye,
  EyeOff,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Coins,
  Settings,
  X,
  Camera,
  RotateCcw,
  Volume2,
  Info,
  ShieldAlert,
  BellRing
} from 'lucide-react';

const STORAGE_KEY_COINS = 'joyhealth_health_coins_v1';
const STORAGE_KEY_VISION_ENABLED = 'joyhealth_vision_protection_enabled';

export const VisionProtectionManager: React.FC = () => {
  // Master toggle
  const [isEnabled, setIsEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_VISION_ENABLED);
    return saved !== null ? saved === 'true' : true;
  });

  // Permanent Bypass of Eye Protection Alerts
  const [isPermanentlyBypassed, setIsPermanentlyBypassed] = useState<boolean>(() => {
    return localStorage.getItem('joyhealth_vision_permanently_bypassed') === 'true';
  });

  const [healthCoins, setHealthCoins] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_COINS);
    return saved ? parseInt(saved, 10) : 20;
  });

  const [cameraStatus, setCameraStatus] = useState<'idle' | 'requesting' | 'active' | 'denied' | 'unsupported'>('idle');
  const [currentDistanceCm, setCurrentDistanceCm] = useState<number>(45); // Safe baseline ~45cm
  const [isFaceDetected, setIsFaceDetected] = useState<boolean>(false);
  const [isTooCloseAlert, setIsTooCloseAlert] = useState<boolean>(false);

  // 20-20-20 timer (strictly 20 minutes = 1200 seconds)
  const [screenTimeSeconds, setScreenTimeSeconds] = useState<number>(0);
  const [isBreakModalOpen, setIsBreakModalOpen] = useState<boolean>(false);
  const [breakCountdown, setBreakCountdown] = useState<number>(20);
  const [breakCompletedAward, setBreakCompletedAward] = useState<boolean>(false);

  // Gentle audio chime helper
  const audioContextRef = useRef<AudioContext | null>(null);

  const playSoftChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880.0, ctx.currentTime + 0.3); // A5
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  };

  // Top-left Popover toggle
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Video & Canvas refs for Computer Vision
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const checkIntervalRef = useRef<any>(null);
  const usageTimerRef = useRef<any>(null);

  // Save coins
  const addCoins = (amount: number) => {
    setHealthCoins((prev) => {
      const updated = prev + amount;
      localStorage.setItem(STORAGE_KEY_COINS, updated.toString());
      return updated;
    });
  };

  // Toggle master switch
  const handleToggleEnabled = () => {
    const nextState = !isEnabled;
    setIsEnabled(nextState);
    localStorage.setItem(STORAGE_KEY_VISION_ENABLED, nextState.toString());
    if (!nextState) {
      stopCamera();
      setIsTooCloseAlert(false);
    } else {
      // Re-enabling turns off the permanent bypass
      setIsPermanentlyBypassed(false);
      localStorage.setItem('joyhealth_vision_permanently_bypassed', 'false');
    }
  };

  // Permanently bypass eye warnings
  const handlePermanentlyBypass = () => {
    setIsPermanentlyBypassed(true);
    localStorage.setItem('joyhealth_vision_permanently_bypassed', 'true');
    setIsTooCloseAlert(false);
    setIsBreakModalOpen(false);
    stopCamera();
  };

  // Start Front Camera for Computer Vision Distance Estimation
  const startCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('unsupported');
      return;
    }

    try {
      setCameraStatus('requesting');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 320 },
          height: { ideal: 240 }
        },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {});
      }
      setCameraStatus('active');
    } catch (err) {
      console.warn('Camera access denied or unavailable for vision protection:', err);
      setCameraStatus('denied');
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraStatus('idle');
  };

  // Enhanced Face & Distance Estimation from Camera Stream
  const estimateDistanceFromFrame = (): { distanceCm: number; detected: boolean } => {
    if (!videoRef.current || !canvasRef.current || cameraStatus !== 'active') {
      return { distanceCm: currentDistanceCm, detected: false };
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || video.videoWidth === 0) {
      return { distanceCm: currentDistanceCm, detected: false };
    }

    const W = 160;
    const H = 120;
    canvas.width = W;
    canvas.height = H;
    ctx.drawImage(video, 0, 0, W, H);

    let frameData: ImageData;
    try {
      frameData = ctx.getImageData(0, 0, W, H);
    } catch (e) {
      return { distanceCm: currentDistanceCm, detected: false };
    }

    const data = frameData.data;

    // Multi-pass Skin Detection in RGB & YCbCr approximations
    let minX = W;
    let maxX = 0;
    let minY = H;
    let maxY = 0;
    let skinPixelCount = 0;

    for (let y = 10; y < H - 10; y += 2) {
      for (let x = 10; x < W - 10; x += 2) {
        const i = (y * W + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Robust skin tone threshold for diverse lighting
        const isSkin =
          r > 70 &&
          g > 40 &&
          b > 20 &&
          r > g &&
          r > b &&
          r - g >= 15 &&
          Math.abs(r - g) > 15 &&
          r > 1.15 * g;

        if (isSkin) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          skinPixelCount++;
        }
      }
    }

    // A valid human face in 160x120 frame contains at least ~90 skin pixels
    if (skinPixelCount < 90 || maxX <= minX || maxY <= minY) {
      return { distanceCm: currentDistanceCm, detected: false };
    }

    const faceWidth = maxX - minX;
    const faceHeight = maxY - minY;
    // Normalize geometric face dimension
    const faceDimension = Math.max(faceWidth, faceHeight * 0.75);
    const faceRatio = faceDimension / W; // ~0.15 (far) to ~0.75 (very close)

    // Detect if the face touches the camera frame boundaries (incomplete face)
    const touchesTop = minY <= 12;
    const touchesBottom = maxY >= 108;
    const touchesLeft = minX <= 12;
    const touchesRight = maxX >= 148;

    // Check if the face is zoomed / enlarged ("đã phóng to" / "quá gần")
    const isEnlarged = faceRatio > 0.38 || skinPixelCount > 450;

    let isFaceIncompleteAndTooClose = false;
    if (isEnlarged && (touchesTop || touchesBottom || touchesLeft || touchesRight)) {
      // "Chỉ cần thấy không trọn vẹn gương mặt khi đã quá gần thì báo đưa cảnh báo"
      isFaceIncompleteAndTooClose = true;
    }

    // Calibration based on standard 60-degree FOV front camera:
    // Ratio 0.22 ≈ 55cm (an toàn)
    // Ratio 0.32 ≈ 40cm (bình thường)
    // Ratio 0.44 ≈ 30cm (ngưỡng cảnh báo)
    // Ratio 0.58 ≈ 22cm (quá gần)
    // Formula: distance = 30 * (0.44 / faceRatio)
    let rawCm = Math.round(30 * (0.44 / Math.max(0.12, Math.min(0.85, faceRatio))));

    if (isFaceIncompleteAndTooClose) {
      // Force trigger warning immediately by setting the estimated distance to 8cm (under 15cm threshold)
      rawCm = 8;
    }

    // Allow measuring extremely close (from 3 cm upwards, instead of clamping at 16 cm)
    const clampedCm = Math.max(3, Math.min(80, rawCm));

    // Smooth moving average with previous reading (20% current, 80% previous) to filter out jitter and stabilize numbers
    const smoothedCm = Math.round(clampedCm * 0.2 + currentDistanceCm * 0.8);

    return { distanceCm: smoothedCm, detected: true };
  };

  // Lifecycle: Active monitoring
  useEffect(() => {
    if (!isEnabled || isPermanentlyBypassed) {
      stopCamera();
      return;
    }

    startCamera();

    return () => {
      stopCamera();
    };
  }, [isEnabled, isPermanentlyBypassed]);

  // Real-time Optical distance check loop (every 300ms for immediate responsiveness)
  useEffect(() => {
    if (!isEnabled || isPermanentlyBypassed) return;

    checkIntervalRef.current = setInterval(() => {
      const result = estimateDistanceFromFrame();
      if (result.detected) {
        setIsFaceDetected(true);
        setCurrentDistanceCm(result.distanceCm);

        // IMMEDIATE RED ALERT LOGIC:
        // When student is closer than 15cm (ok for phone 15cm, precise close range 3-5cm for web) -> trigger Red Alert screen instructing to move back
        // When student moves back to safe distance >= 18cm -> automatically clear alert back to normal
        if (result.distanceCm < 15) {
          setIsTooCloseAlert(true);
        } else if (result.distanceCm >= 18) {
          setIsTooCloseAlert(false);
        }
      }
    }, 350);

    return () => {
      if (checkIntervalRef.current) clearInterval(checkIntervalRef.current);
    };
  }, [isEnabled, cameraStatus, currentDistanceCm, isPermanentlyBypassed]);

  // STRICT 20-MINUTE (1200 SECONDS) 20-20-20 TIMER
  useEffect(() => {
    if (!isEnabled || isPermanentlyBypassed) return;

    usageTimerRef.current = setInterval(() => {
      setScreenTimeSeconds((prev) => {
        const next = prev + 1;
        // Exactly after 20 minutes (1200 seconds):
        if (next >= 1200) {
          setIsBreakModalOpen(true);
          setBreakCountdown(20);
          setBreakCompletedAward(false);
          playSoftChime();

          // Also trigger browser notification if permitted
          if (typeof window !== 'undefined' && 'Notification' in window) {
            if (Notification.permission === 'granted') {
              try {
                new Notification('🌿 JOYHEALTH 360 - Đến Giờ Thư Giãn Mắt!', {
                  body: 'Bạn đã tập trung nhìn màn hình 20 phút rồi. Hãy nhìn xa 6m trong 20 giây nhé!',
                  icon: '/favicon.ico'
                });
              } catch (e) {}
            } else if (Notification.permission === 'default') {
              Notification.requestPermission();
            }
          }

          return 0; // Reset screen time cycle
        }
        return next;
      });
    }, 1000);

    return () => {
      if (usageTimerRef.current) clearInterval(usageTimerRef.current);
    };
  }, [isEnabled, isPermanentlyBypassed]);

  // Break Countdown 20s
  useEffect(() => {
    let timer: any = null;
    if (isBreakModalOpen && breakCountdown > 0) {
      timer = setInterval(() => {
        setBreakCountdown((prev) => {
          if (prev <= 1) {
            // Reward +5 Health Coins
            addCoins(5);
            setBreakCompletedAward(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isBreakModalOpen, breakCountdown]);

  // Manual Trigger for 20-20-20 Break Demo
  const handleTriggerTestBreak = () => {
    setIsDrawerOpen(false);
    setIsBreakModalOpen(true);
    setBreakCountdown(20);
    setBreakCompletedAward(false);
    playSoftChime();
  };

  // Manual Test: Simulate Too Close
  const handleSimulateTooClose = () => {
    // Force re-enable if bypassed to let them test it
    setIsPermanentlyBypassed(false);
    localStorage.setItem('joyhealth_vision_permanently_bypassed', 'false');
    setCurrentDistanceCm(10); // Under 15cm trigger threshold
    setIsTooCloseAlert(true);
    setIsDrawerOpen(false);
  };

  // Manual Test: Simulate Safe Distance
  const handleSimulateSafeDistance = () => {
    setCurrentDistanceCm(45);
    setIsTooCloseAlert(false);
  };

  // Format screen time mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      {/* Hidden Video & Canvas for Computer Vision Pipeline */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="hidden pointer-events-none"
        style={{ display: 'none' }}
      />
      <canvas ref={canvasRef} className="hidden" style={{ display: 'none' }} />

      {/* ========================================================================= */}
      {/* TOP-LEFT CORNER UI: MONITORING INDICATOR BADGE & DRAWER                    */}
      {/* ========================================================================= */}
      <div className="fixed top-3 left-3 z-40 select-none">
        <div className="relative flex items-center">
          <button
            id="btn-vision-protection-indicator"
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="group relative flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-850 border border-slate-750 shadow-xl backdrop-blur-md transition-all hover:scale-105"
            title="Bảo Vệ Thị Lực Học Sinh - Nhấn để xem khoảng cách & hẹn giờ"
          >
            {/* Status Indicator Dot */}
            <span className="relative flex h-3 w-3">
              {isEnabled && !isPermanentlyBypassed && (
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  currentDistanceCm < 15 ? 'bg-rose-400' : 'bg-emerald-400'
                }`} />
              )}
              <span
                className={`relative inline-flex rounded-full h-3 w-3 ${
                  !isEnabled || isPermanentlyBypassed
                    ? 'bg-slate-600'
                    : currentDistanceCm < 15
                    ? 'bg-rose-500'
                    : 'bg-emerald-500'
                }`}
              />
            </span>

            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-slate-300">
              {isPermanentlyBypassed ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                  <span>Cảnh Báo Mắt (Đã tắt)</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Bảo Vệ Mắt (~{currentDistanceCm}cm)</span>
                </>
              )}
            </span>

            {/* Health Coins Badge */}
            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-full border border-amber-500/30">
              <Coins className="w-3 h-3 text-amber-400" />
              <span>{healthCoins}</span>
            </span>
          </button>
        </div>

        {/* Status & Settings Popover Drawer */}
        {isDrawerOpen && (
          <div className="absolute left-0 mt-2 w-80 sm:w-88 rounded-3xl bg-slate-900/95 border border-slate-750 shadow-2xl backdrop-blur-xl p-5 space-y-4 animate-in fade-in slide-in-from-top-2 text-slate-200 z-50">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">
                    Bảo Vệ Thị Lực Học Sinh
                  </h4>
                  <p className="text-[10px] text-slate-400">Đo khoảng cách &amp; nhắc 20-20-20</p>
                </div>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

             {/* Master Toggle */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-850 border border-slate-750">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-white block">Giám sát mắt tự động</span>
                <span className="text-[11px] text-slate-400 block">
                  {isEnabled && !isPermanentlyBypassed ? 'Đang bật camera trước đo khoảng cách' : 'Đang tạm dừng'}
                </span>
              </div>
              <button
                onClick={handleToggleEnabled}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isEnabled && !isPermanentlyBypassed ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    isEnabled && !isPermanentlyBypassed ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Permanent Bypass Switch */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-850 border border-slate-750">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-white block">Bỏ qua cảnh báo thị lực</span>
                <span className="text-[10px] text-slate-400 block">Không hiện thông báo về mắt nữa</span>
              </div>
              <button
                id="btn-drawer-toggle-bypass"
                onClick={() => {
                  if (isPermanentlyBypassed) {
                    setIsPermanentlyBypassed(false);
                    localStorage.setItem('joyhealth_vision_permanently_bypassed', 'false');
                    setIsEnabled(true);
                    localStorage.setItem(STORAGE_KEY_VISION_ENABLED, 'true');
                  } else {
                    handlePermanentlyBypass();
                  }
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isPermanentlyBypassed ? 'bg-rose-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    isPermanentlyBypassed ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Live Distance & 20m Timer Metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-3 rounded-2xl bg-slate-850 border border-slate-750 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Khoảng cách mắt
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`text-base font-black font-mono ${
                    isPermanentlyBypassed ? 'text-slate-500' : currentDistanceCm < 15 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'
                  }`}>
                    {isPermanentlyBypassed ? '--' : `~${currentDistanceCm}`} cm
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {isPermanentlyBypassed ? '🔇 Tắt' : currentDistanceCm >= 18 ? '✅ An toàn' : '⚠️ Quá gần!'}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-850 border border-slate-750 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Đồng hồ 20-20-20
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`text-base font-black font-mono ${isPermanentlyBypassed ? 'text-slate-500' : 'text-sky-400'}`}>
                    {isPermanentlyBypassed ? '--:--' : formatTime(screenTimeSeconds)}
                  </span>
                  <span className="text-[10px] text-slate-400">/ 20:00</span>
                </div>
              </div>
            </div>

            {/* Camera Status Notification */}
            <div className="p-2.5 rounded-xl bg-slate-850/80 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Camera className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {cameraStatus === 'active' && (isFaceDetected ? 'Camera trước: Nhận diện khuôn mặt tốt ✅' : 'Camera trước: Đang tìm khuôn mặt...')}
                  {cameraStatus === 'denied' && 'Camera: Chưa cấp quyền (Dùng mô phỏng)'}
                  {cameraStatus === 'unsupported' && 'Thiết bị không hỗ trợ camera'}
                  {cameraStatus === 'requesting' && 'Đang xin quyền camera...'}
                  {cameraStatus === 'idle' && 'Đã tắt'}
                </span>
              </div>
              {cameraStatus === 'denied' && (
                <button
                  onClick={startCamera}
                  className="text-sky-400 font-bold hover:underline"
                >
                  Bật lại
                </button>
              )}
            </div>

            {/* Health Coins & Rewards info */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                  🪙
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-300 block">Xu Sức Khỏe (Health Coins)</span>
                  <span className="text-[10px] text-slate-300">+5 xu mỗi lần thư giãn 20s</span>
                </div>
              </div>
              <span className="text-sm font-black font-mono text-amber-400">
                {healthCoins} xu
              </span>
            </div>

            {/* Interactive Test Triggers */}
            <div className="pt-1 space-y-1.5 border-t border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">
                Kiểm thử nhanh chức năng:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleSimulateTooClose}
                  className="px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-[11px] font-bold text-center transition-colors"
                >
                  ⚠️ Thử cảnh báo đỏ (&lt;15cm)
                </button>
                <button
                  onClick={handleTriggerTestBreak}
                  className="px-2.5 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-[11px] font-bold text-center transition-colors"
                >
                  🌿 Thử nhắc nghỉ 20p (+5 xu)
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 1. RED ALERT FULL SCREEN WARNING WHEN STUDENT IS TOO CLOSE TO THE SCREEN  */}
      {/* Khi học sinh đưa lại gần màn hình sẽ hiện cảnh báo đỏ kêu xích xa ra đến    */}
      {/* khoảng cách phù hợp rồi tự động quay trở lại bình thường                    */}
      {/* ========================================================================= */}
      {isTooCloseAlert && (
        <div 
          id="vision-too-close-red-alert"
          className="fixed inset-0 z-[9999] backdrop-blur-2xl bg-rose-950/90 flex flex-col items-center justify-center p-6 text-center select-none animate-fadeIn"
        >
          {/* Pulsing Red Aura Border */}
          <div className="absolute inset-0 border-8 border-rose-600 animate-pulse pointer-events-none" />

          <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900/95 border-2 border-rose-500 shadow-2xl shadow-rose-900/90 space-y-6 relative overflow-hidden">
            {/* Header Icon */}
            <div className="w-20 h-20 rounded-3xl bg-rose-600/30 border border-rose-500/60 text-rose-400 flex items-center justify-center mx-auto shadow-xl shadow-rose-600/40 animate-bounce">
              <AlertTriangle className="w-11 h-11 text-rose-300" />
            </div>

            <div className="space-y-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-500 text-white shadow-md">
                🚨 CẢNH BÁO ĐỎ - THỊ LỰC HỌC ĐƯỜNG
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                XÍCH RA XA MÀN HÌNH NÀO!
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Khoảng cách hiện tại của bạn là{' '}
                <strong className="text-rose-400 font-mono text-lg font-black">
                  ~{currentDistanceCm} cm
                </strong>.
                <br />
                Đưa mắt quá gần điện thoại (&lt; 15 cm) làm trục nhãn cầu bị kéo dài, dễ gây tăng số độ cận thị!
              </p>
            </div>

            {/* Visual Real-time Distance Indicator */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-rose-500/40 space-y-2.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-rose-400">Hiện tại: ~{currentDistanceCm} cm</span>
                <span className="text-emerald-400">Mục tiêu an toàn: ≥ 15 cm</span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-slate-800 overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-rose-400 transition-all duration-300"
                  style={{ width: `${Math.min(100, (currentDistanceCm / 30) * 100)}%` }}
                />
              </div>
              <p className="text-xs font-semibold text-emerald-300 animate-pulse">
                👉 Hãy lùi người hoặc đẩy thiết bị ra xa hơn 15cm, cảnh báo sẽ tự động tắt ngay!
              </p>
            </div>

            {/* Actions Block */}
            <div className="space-y-2">
              {/* Safe Confirmation Button */}
              <button
                id="btn-confirm-safe-distance"
                onClick={handleSimulateSafeDistance}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Tôi Đã Ngồi Xa Đúng Chuẩn (&gt; 15cm)</span>
              </button>

              {/* Bỏ qua cảnh báo thị lực - Permanently dismiss warnings button */}
              <button
                id="btn-bypass-vision-alerts"
                onClick={handlePermanentlyBypass}
                className="w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 text-slate-400 hover:text-rose-300 font-bold text-xs border border-slate-700 hover:border-rose-500/30 transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                title="Sẽ không nhận bất kì cảnh báo hay thông báo nào nữa về mắt"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Bỏ qua cảnh báo thị lực (Tắt vĩnh viễn)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. 20-20-20 EYE REST COUNTDOWN MODAL (TRIGGERED AFTER STRICT 20 MINUTES)  */}
      {/* Sau 20p gửi thông báo nhắc nhẹ                                            */}
      {/* ========================================================================= */}
      {isBreakModalOpen && (
        <div 
          id="vision-20-20-20-reminder-modal"
          className="fixed inset-0 z-[9998] backdrop-blur-xl bg-slate-950/80 flex items-center justify-center p-4 sm:p-6 select-none animate-fadeIn"
        >
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-3xl bg-slate-900 border border-sky-500/40 shadow-2xl text-center space-y-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => setIsBreakModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-xs transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Icon & Title */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold uppercase tracking-wider border border-sky-500/30">
                <BellRing className="w-4 h-4 text-sky-400 animate-pulse" />
                <span>NHẮC NHẸ BẢO VỆ MẮT (QUY TẮC 20-20-20)</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Đã Đủ 20 Phút Màn Hình! 🌿
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
                Bạn đã nhìn màn hình <strong>20 phút</strong> chuẩn xác. Hãy hướng ánh mắt nhìn ra xa <strong>6 mét (20 feet)</strong> hoặc ngắm nhìn cây xanh ngoài cửa sổ trong <strong>20 giây</strong> để cơ mi mắt được thả lỏng hoàn toàn nhé!
              </p>
            </div>

            {/* 20 Seconds Countdown Circle */}
            <div className="py-2">
              <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-sky-500/20 to-emerald-500/20 border-4 border-sky-400/60 flex flex-col items-center justify-center mx-auto shadow-xl shadow-sky-500/20 animate-pulse">
                {breakCountdown > 0 ? (
                  <>
                    <span className="text-3xl sm:text-4xl font-black font-mono text-sky-300">
                      {breakCountdown}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-400">
                      Giây thư giãn
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 animate-bounce" />
                    <span className="text-[10px] font-bold text-emerald-300 mt-1">
                      Hoàn thành!
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Reward Banner */}
            {breakCompletedAward ? (
              <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 animate-fadeIn">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Tuyệt vời! Bạn nhận được +5 Xu Sức Khỏe vì đôi mắt sáng khỏe!</span>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-850 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-2">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span>Giữ mắt nhìn xa đến hết 20 giây để tích lũy +5 Xu Sức Khỏe</span>
              </div>
            )}

            {/* Action */}
            <button
              onClick={() => setIsBreakModalOpen(false)}
              className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white font-bold text-xs transition-colors border border-slate-700"
            >
              {breakCountdown === 0 ? 'Đã Thư Giãn Xong, Tiếp Tục Học Tập' : 'Tôi Đã Cho Mắt Nghỉ Ngơi Xong'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
