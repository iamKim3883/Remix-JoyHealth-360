import React from 'react';
import { VisitStats } from '../services/visitCounterService';
import { SectionType } from '../types';
import { Eye, Users, CalendarDays, BarChart3, X, RefreshCw, Sparkles } from 'lucide-react';

const formatNumber = (num: number): string => num.toLocaleString('vi-VN');

const formatShortDate = (isoDate: string): string => {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}`;
};

const SECTION_LABELS: Array<{ key: SectionType; label: string; colorClass: string }> = [
  { key: 'home', label: 'Trang Chủ', colorClass: 'from-emerald-400 to-teal-400' },
  { key: 'main_hub', label: 'Không Gian Trái Tim', colorClass: 'from-rose-400 to-pink-400' },
  { key: 'explore3d', label: '1. Khám Phá Bản Thân', colorClass: 'from-emerald-500 to-cyan-400' },
  { key: 'assessment', label: '2. Nhìn Nhận Thói Quen', colorClass: 'from-pink-500 to-rose-400' },
  { key: 'roadmap', label: '3. Hành Trình 30 Ngày', colorClass: 'from-teal-400 to-emerald-400' },
  { key: 'game', label: 'Trò Chơi: Bạn Có Biết?', colorClass: 'from-purple-400 to-pink-400' },
];

interface VisitCounterBarProps {
  stats: VisitStats | null;
  onOpenDetails: () => void;
  variant?: 'hero' | 'footer';
}

export const VisitCounterBar: React.FC<VisitCounterBarProps> = ({
  stats,
  onOpenDetails,
  variant = 'footer',
}) => {
  const total = stats ? formatNumber(stats.totalVisits) : '...';
  const today = stats ? formatNumber(stats.todayVisits) : '...';
  const unique = stats ? formatNumber(stats.uniqueVisitors) : '...';

  if (variant === 'hero') {
    return (
      <div className="pt-4 flex justify-center">
        <button
          id="btn-hero-visit-stats"
          type="button"
          onClick={onOpenDetails}
          className="group inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 py-3 rounded-2xl bg-slate-900/75 hover:bg-slate-800/90 border border-emerald-500/25 hover:border-emerald-400/50 transition-all shadow-lg cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs">
            <Eye className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-slate-400">Tổng lượt truy cập:</span>
            <span className="font-black text-white tabular-nums text-sm">{total}</span>
          </div>

          <span className="hidden sm:inline-block w-px h-4 bg-slate-700" />

          <div className="flex items-center gap-2 text-xs">
            <CalendarDays className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="text-slate-400">Hôm nay:</span>
            <span className="font-black text-rose-300 tabular-nums text-sm">{today}</span>
          </div>

          <span className="hidden sm:inline-block w-px h-4 bg-slate-700" />

          <div className="flex items-center gap-2 text-xs">
            <Users className="w-4 h-4 text-teal-400 shrink-0" />
            <span className="text-slate-400">Bạn học ghé thăm:</span>
            <span className="font-black text-teal-300 tabular-nums text-sm">{unique}</span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 group-hover:text-emerald-300 pl-1">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Thống kê</span>
          </span>
        </button>
      </div>
    );
  }

  return (
    <div
      id="footer-visit-counter"
      className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/20 flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-rose-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
          <BarChart3 className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
            Thống Kê Lượt Truy Cập JOYHEALTH 360
          </h4>
          <p className="text-[11px] text-slate-400">
            Ghi nhận ẩn danh 100%, không thu thập thông tin cá nhân học sinh
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <div className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2.5">
          <Eye className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Tổng truy cập</div>
            <div className="text-sm font-black text-white tabular-nums">{total}</div>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2.5">
          <CalendarDays className="w-4 h-4 text-rose-400 shrink-0" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Hôm nay</div>
            <div className="text-sm font-black text-rose-300 tabular-nums">{today}</div>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2.5">
          <Users className="w-4 h-4 text-teal-400 shrink-0" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Người ghé thăm</div>
            <div className="text-sm font-black text-teal-300 tabular-nums">{unique}</div>
          </div>
        </div>

        <button
          id="btn-footer-visit-details"
          type="button"
          onClick={onOpenDetails}
          className="px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Xem chi tiết</span>
        </button>
      </div>
    </div>
  );
};

interface VisitStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: VisitStats | null;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const VisitStatsModal: React.FC<VisitStatsModalProps> = ({
  isOpen,
  onClose,
  stats,
  onRefresh,
  isRefreshing,
}) => {
  if (!isOpen) return null;

  const recentDays = stats?.recentDays ?? [];
  const maxDayCount = Math.max(1, ...recentDays.map((d) => d.count));

  const sectionTotals = SECTION_LABELS.map((item) => ({
    ...item,
    count: stats?.sectionViews?.[item.key] ?? 0,
  })).sort((a, b) => b.count - a.count);

  const maxSectionCount = Math.max(1, ...sectionTotals.map((s) => s.count));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
              <Sparkles className="w-3 h-3" />
              <span>THỐNG KÊ HOẠT ĐỘNG NỀN TẢNG</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Lượt Truy Cập JOYHEALTH 360
            </h3>
            <p className="text-xs text-slate-400">
              Số liệu cập nhật theo múi giờ Việt Nam (UTC+7), hoàn toàn ẩn danh.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              title="Làm mới số liệu"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/25 space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <Eye className="w-4 h-4" />
              <span>Tổng lượt truy cập</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">
              {stats ? formatNumber(stats.totalVisits) : '...'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-rose-500/25 space-y-1">
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold">
              <CalendarDays className="w-4 h-4" />
              <span>Truy cập hôm nay</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rose-300 tabular-nums">
              {stats ? formatNumber(stats.todayVisits) : '...'}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-teal-500/25 space-y-1">
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold">
              <Users className="w-4 h-4" />
              <span>Bạn học ghé thăm</span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-teal-300 tabular-nums">
              {stats ? formatNumber(stats.uniqueVisitors) : '...'}
            </div>
          </div>
        </div>

        {/* 7-day Visit Chart */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Lượt truy cập 7 ngày gần nhất
            </h4>
            {stats?.todayDate && (
              <span className="text-[11px] text-slate-400">
                Hôm nay: {formatShortDate(stats.todayDate)}
              </span>
            )}
          </div>

          <div className="grid grid-cols-7 gap-2 items-end pt-2">
            {recentDays.map((day) => {
              const barHeight = day.count > 0 ? Math.max(12, Math.round((day.count / maxDayCount) * 96)) : 5;
              const isToday = day.date === stats?.todayDate;
              return (
                <div key={day.date} className="flex flex-col items-center justify-end gap-1.5">
                  <span className={`text-[11px] font-bold tabular-nums ${isToday ? 'text-emerald-300' : 'text-slate-400'}`}>
                    {formatNumber(day.count)}
                  </span>
                  <svg
                    viewBox="0 0 36 100"
                    className="w-8 h-24 overflow-visible"
                    role="img"
                    aria-label={`Ngày ${formatShortDate(day.date)}: ${day.count} lượt`}
                  >
                    <defs>
                      <linearGradient id={`bar-grad-${day.date}`} x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor={isToday ? '#059669' : '#047857'} />
                        <stop offset="100%" stopColor={isToday ? '#fb7185' : '#2dd4bf'} />
                      </linearGradient>
                    </defs>
                    <rect
                      x="4"
                      y={100 - barHeight}
                      width="28"
                      height={barHeight}
                      rx="6"
                      fill={day.count > 0 ? `url(#bar-grad-${day.date})` : '#1e293b'}
                    />
                  </svg>
                  <span className={`text-[10px] font-semibold ${isToday ? 'text-white' : 'text-slate-500'}`}>
                    {formatShortDate(day.date)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Popularity Breakdown */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-3.5">
          <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
            Lượt khám phá theo chuyên mục
          </h4>
          <div className="space-y-2.5">
            {sectionTotals.map((item) => {
              const barWidth = item.count > 0 ? Math.max(6, Math.round((item.count / maxSectionCount) * 100)) : 0;
              return (
                <div key={item.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200 font-semibold">{item.label}</span>
                    <span className="text-slate-400 font-bold tabular-nums">
                      {formatNumber(item.count)} lượt
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 100 4"
                    preserveAspectRatio="none"
                    className="w-full h-2 rounded-full overflow-hidden bg-slate-800"
                    role="img"
                    aria-label={`${item.label}: ${item.count} lượt`}
                  >
                    <rect x="0" y="0" width="100" height="4" fill="#1e293b" />
                    {barWidth > 0 && (
                      <rect
                        x="0"
                        y="0"
                        width={barWidth}
                        height="4"
                        rx="2"
                        fill={item.key === 'assessment' || item.key === 'main_hub' ? '#f43f5e' : item.key === 'game' ? '#c084fc' : '#10b981'}
                      />
                    )}
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
