import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { historicalTrendData } from '../data/mockData';
import { 
  LineChart, 
  TrendingUp, 
  Thermometer, 
  Droplets, 
  Wind, 
  CloudRain, 
  Activity, 
  AlertCircle,
  BarChart3,
  Calendar
} from 'lucide-react';

interface TrendsPageProps {
  language: Language;
}

export const TrendsPage: React.FC<TrendsPageProps> = ({ language }) => {
  const t = translations[language];
  const [activeRange, setActiveRange] = useState<'7d' | '30d'>('7d');
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  // SVG Chart Dimensions
  const chartWidth = 640;
  const chartHeight = 220;
  const padding = { top: 20, right: 30, bottom: 35, left: 40 };

  const usableWidth = chartWidth - padding.left - padding.right;
  const usableHeight = chartHeight - padding.top - padding.bottom;

  // Normalization helpers for Dual-axis Temp (0-40°C) & Humidity (0-100%)
  const points = historicalTrendData.map((d, index) => {
    const x = padding.left + (index / (historicalTrendData.length - 1)) * usableWidth;
    const yTemp = chartHeight - padding.bottom - ((d.temp - 15) / 25) * usableHeight;
    const yHumidity = chartHeight - padding.bottom - (d.humidity / 100) * usableHeight;
    const yMoisture = chartHeight - padding.bottom - (d.moisture / 100) * usableHeight;
    return { ...d, x, yTemp, yHumidity, yMoisture };
  });

  const tempPath = `M ${points.map((p) => `${p.x} ${p.yTemp}`).join(' L ')}`;
  const humidityPath = `M ${points.map((p) => `${p.x} ${p.yHumidity}`).join(' L ')}`;
  const moisturePath = `M ${points.map((p) => `${p.x} ${p.yMoisture}`).join(' L ')}`;

  // Disease incidence breakdown data
  const diseaseBreakdown = [
    { name: "Early Blight (Alternaria)", count: 7, pct: 45, color: "bg-amber-500" },
    { name: "Late Blight (Phytophthora)", count: 3, pct: 20, color: "bg-red-500" },
    { name: "Yellow Leaf Curl Virus", count: 2, pct: 15, color: "bg-yellow-500" },
    { name: "Bacterial Spot", count: 2, pct: 12, color: "bg-purple-500" },
    { name: "Healthy Foliage", count: 12, pct: 80, color: "bg-emerald-500" }
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
            {t.trendsTitle}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
            {t.trendsSubtitle}
          </p>
        </div>

        {/* Range switcher */}
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveRange('7d')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              activeRange === '7d'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            Past 7 Days
          </button>
          <button
            onClick={() => setActiveRange('30d')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              activeRange === '30d'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            30-Day Aggregation
          </button>
        </div>
      </div>

      {/* Insight Highlight Banner */}
      <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-3 text-xs">
        <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="font-bold text-emerald-900 dark:text-emerald-200">
            {t.trendInsight}
          </span>
          <p className="text-emerald-800/90 dark:text-emerald-300 leading-relaxed">
            {t.trendInsightText}
          </p>
        </div>
      </div>

      {/* Grid of Trends Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Temperature & Humidity Dual Trend */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-amber-500" />
                <span>{t.tempHumidityChart}</span>
              </h2>

              <div className="flex items-center gap-3 text-[11px] font-semibold">
                <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>Temp (°C)</span>
                </span>
                <span className="flex items-center gap-1 text-teal-600 dark:text-teal-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                  <span>Humidity (%)</span>
                </span>
              </div>
            </div>

            {/* SVG Line Graphic */}
            <div className="pt-4 overflow-x-auto">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto select-none">
                {/* Horizontal reference lines */}
                {[0, 25, 50, 75, 100].map((v) => {
                  const y = chartHeight - padding.bottom - (v / 100) * usableHeight;
                  return (
                    <g key={v}>
                      <line
                        x1={padding.left}
                        y1={y}
                        x2={chartWidth - padding.right}
                        y2={y}
                        stroke="rgba(148, 163, 184, 0.2)"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padding.left - 8}
                        y={y + 3}
                        textAnchor="end"
                        className="text-[10px] fill-neutral-400 font-mono"
                      >
                        {v}%
                      </text>
                    </g>
                  );
                })}

                {/* Day Labels on X Axis */}
                {points.map((p, idx) => (
                  <text
                    key={idx}
                    x={p.x}
                    y={chartHeight - 10}
                    textAnchor="middle"
                    className="text-[11px] fill-neutral-500 font-medium"
                  >
                    {p.day.split(' ')[0]}
                  </text>
                ))}

                {/* Humidity Line */}
                <path
                  d={humidityPath}
                  fill="none"
                  stroke="#14b8a6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Temperature Line */}
                <path
                  d={tempPath}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Interactive Data Points */}
                {points.map((p, idx) => (
                  <g key={idx}>
                    {/* Humidity dot */}
                    <circle
                      cx={p.x}
                      cy={p.yHumidity}
                      r="4"
                      fill="#14b8a6"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    {/* Temp dot */}
                    <circle
                      cx={p.x}
                      cy={p.yTemp}
                      r="4"
                      fill="#f59e0b"
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-400 flex items-center justify-between">
            <span>Peak Humidity: 82% (Thursday Rain)</span>
            <span>Avg Weekly Temp: 27.1°C</span>
          </div>
        </div>

        {/* Chart 2: Soil Moisture vs Cumulative Rainfall */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span>{t.moistureRainChart}</span>
              </h2>

              <div className="flex items-center gap-3 text-[11px] font-semibold">
                <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span>Moisture (%)</span>
                </span>
                <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                  <span className="w-2.5 h-2.5 rounded-md bg-indigo-500" />
                  <span>Rain (mm)</span>
                </span>
              </div>
            </div>

            {/* SVG Chart with Bars (Rain) and Line (Moisture) */}
            <div className="pt-4 overflow-x-auto">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto select-none">
                {/* Horizontal reference lines */}
                {[0, 25, 50, 75, 100].map((v) => {
                  const y = chartHeight - padding.bottom - (v / 100) * usableHeight;
                  return (
                    <line
                      key={v}
                      x1={padding.left}
                      y1={y}
                      x2={chartWidth - padding.right}
                      y2={y}
                      stroke="rgba(148, 163, 184, 0.2)"
                      strokeDasharray="3 3"
                    />
                  );
                })}

                {/* Rainfall Vertical Bars */}
                {points.map((p, idx) => {
                  const barHeight = (p.rain / 20) * usableHeight;
                  const barY = chartHeight - padding.bottom - barHeight;
                  return (
                    <g key={`bar-${idx}`}>
                      <rect
                        x={p.x - 10}
                        y={barY}
                        width="20"
                        height={barHeight}
                        rx="3"
                        fill="#6366f1"
                        opacity={p.rain > 0 ? "0.85" : "0.15"}
                      />
                      {p.rain > 0 && (
                        <text
                          x={p.x}
                          y={barY - 4}
                          textAnchor="middle"
                          className="text-[10px] fill-indigo-600 dark:fill-indigo-400 font-mono font-bold"
                        >
                          {p.rain}mm
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Soil Moisture Curve */}
                <path
                  d={moisturePath}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Day Labels on X Axis */}
                {points.map((p, idx) => (
                  <text
                    key={`lbl-${idx}`}
                    x={p.x}
                    y={chartHeight - 10}
                    textAnchor="middle"
                    className="text-[11px] fill-neutral-500 font-medium"
                  >
                    {p.day.split(' ')[0]}
                  </text>
                ))}

                {/* Moisture dots */}
                {points.map((p, idx) => (
                  <circle
                    key={`dot-${idx}`}
                    cx={p.x}
                    cy={p.yMoisture}
                    r="4"
                    fill="#3b82f6"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-400 flex items-center justify-between">
            <span>Soil Moisture Stable at 62%</span>
            <span>Total Rain: 18 mm</span>
          </div>
        </div>

      </div>

      {/* Disease Detection Frequency Breakdown */}
      <section className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <span>{t.diseaseFrequency}</span>
          </h2>
          <span className="text-xs text-neutral-400">Total Scans: 26 Leaf Samples</span>
        </div>

        <div className="space-y-3 pt-2">
          {diseaseBreakdown.map((item, index) => (
            <div key={index} className="space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span className="text-neutral-800 dark:text-neutral-200">{item.name}</span>
                <span className="font-mono text-neutral-500 tabular-nums">
                  {item.count} samples ({item.pct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.color} transition-all duration-500`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
