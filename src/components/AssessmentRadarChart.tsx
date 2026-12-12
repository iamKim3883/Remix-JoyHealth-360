import React from 'react';
import { GroupScoreDetail, AssessmentGroupKey } from '../types';

interface AssessmentRadarChartProps {
  groupScores: Record<AssessmentGroupKey, GroupScoreDetail>;
}

export const AssessmentRadarChart: React.FC<AssessmentRadarChartProps> = ({ groupScores }) => {
  const groups: { key: AssessmentGroupKey; label: string; emoji: string }[] = [
    { key: 'sleep', label: 'Giấc Ngủ', emoji: '🌙' },
    { key: 'nutrition_water', label: 'Dinh Dưỡng & Nước', emoji: '🥗' },
    { key: 'activity', label: 'Vận Động', emoji: '🏃' },
    { key: 'mental', label: 'Tinh Thần', emoji: '🧠' },
    { key: 'physical', label: 'Thể Chất', emoji: '❤️' }
  ];

  // SVG Radar setup
  const size = 300;
  const center = size / 2;
  const radius = 100;
  const total = groups.length;
  const angleSlice = (Math.PI * 2) / total;

  // Level rings (25%, 50%, 75%, 100%)
  const levels = [0.25, 0.5, 0.75, 1.0];

  // Coordinates for each group
  const points = groups.map((g, i) => {
    const percentage = groupScores[g.key]?.percentage || 50;
    const r = (percentage / 100) * radius;
    const angle = i * angleSlice - Math.PI / 2;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y, percentage };
  });

  const polygonPointsString = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col md:flex-row items-center justify-around gap-6 p-4 rounded-3xl bg-slate-950/70 border border-slate-800">
      {/* 1. Radar Chart SVG */}
      <div className="relative flex flex-col items-center shrink-0">
        <svg width={size} height={size} className="overflow-visible">
          {/* Circular / Polygon Grid Rings */}
          {levels.map((level, idx) => {
            const r = level * radius;
            const ringPoints = groups
              .map((_, i) => {
                const angle = i * angleSlice - Math.PI / 2;
                const x = center + r * Math.cos(angle);
                const y = center + r * Math.sin(angle);
                return `${x},${y}`;
              })
              .join(' ');

            return (
              <g key={idx}>
                <polygon
                  points={ringPoints}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1"
                  strokeDasharray={level === 1 ? 'none' : '3 3'}
                />
                <text
                  x={center + 4}
                  y={center - r + 10}
                  fill="#64748b"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {Math.round(level * 100)}%
                </text>
              </g>
            );
          })}

          {/* Spokes from center to outer ring */}
          {groups.map((_, i) => {
            const angle = i * angleSlice - Math.PI / 2;
            const x = center + radius * Math.cos(angle);
            const y = center + radius * Math.sin(angle);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                stroke="#334155"
                strokeWidth="1"
              />
            );
          })}

          {/* Area polygon */}
          <polygon
            points={polygonPointsString}
            fill="url(#radarGradient)"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Data Points (Dots) */}
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="4.5"
              fill="#0284c7"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          ))}

          {/* Gradient Definition */}
          <defs>
            <radialGradient id="radarGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
            </radialGradient>
          </defs>

          {/* Labels with Emojis */}
          {groups.map((g, i) => {
            const angle = i * angleSlice - Math.PI / 2;
            const labelRadius = radius + 28;
            const lx = center + labelRadius * Math.cos(angle);
            const ly = center + labelRadius * Math.sin(angle);
            const percent = groupScores[g.key]?.percentage || 0;

            return (
              <text
                key={i}
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="central"
                className="text-[11px] font-bold fill-slate-200"
              >
                {g.emoji} {g.label} ({percent}%)
              </text>
            );
          })}
        </svg>

        <span className="text-[11px] text-slate-400 font-mono mt-2">
          Biểu đồ mạng nhện cân bằng 5 nhóm thói quen
        </span>
      </div>

      {/* 2. Horizontal Progress Bars for each Group */}
      <div className="w-full max-w-md space-y-3.5">
        <div className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between pb-1 border-b border-slate-800">
          <span>Chi tiết mức độ từng nhóm</span>
          <span>Điểm số / Tối đa</span>
        </div>

        {groups.map((g) => {
          const detail = groupScores[g.key];
          if (!detail) return null;

          return (
            <div key={g.key} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200 flex items-center gap-1.5">
                  <span>{detail.groupEmoji}</span>
                  <span>{detail.groupName}</span>
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${detail.statusColor}20`,
                      color: detail.statusColor,
                      border: `1px solid ${detail.statusColor}40`
                    }}
                  >
                    {detail.statusLabel}
                  </span>
                  <span className="font-mono font-bold text-slate-100">
                    {detail.score}/{detail.maxScore} ({detail.percentage}%)
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden relative">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${detail.percentage}%`,
                    backgroundColor: detail.statusColor
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
