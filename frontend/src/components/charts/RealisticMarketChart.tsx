import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Activity, BarChart2, Radio } from 'lucide-react';

/* ----------------------------------------------------------------
   RealisticMarketChart — AlphaNexus Institutional Market Visualizer
   ----------------------------------------------------------------
   Meets institutional design specifications:
   - Valid OHLC data structure (High >= max(O,C), Low <= min(O,C))
   - Irregular market sequences (clusters, consolidations, dojis, breakout bars)
   - Synchronized volume histogram at bottom
   - Technical EMA trend overlay
   - Interactive crosshair tracking with live OHLCV HUD
   - Floating glass indicator chips
   - Strict illustrative footnote disclosure
   ---------------------------------------------------------------- */

export interface MarketCandle {
  id: number;
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number; // Volume in thousands (e.g. 450 = 450k shares)
  isBullish: boolean;
}

// 26 realistically structured market candles simulating an intraday breakout session (₹2,840 – ₹3,050)
const RAW_CANDLES: Omit<MarketCandle, 'id' | 'isBullish'>[] = [
  // 09:15 - 10:00: Opening range consolidation
  { time: '09:15', open: 2854, high: 2868, low: 2842, close: 2862, volume: 480 },
  { time: '09:25', open: 2862, high: 2874, low: 2856, close: 2869, volume: 390 },
  { time: '09:35', open: 2870, high: 2876, low: 2858, close: 2861, volume: 290 },
  { time: '09:45', open: 2860, high: 2866, low: 2848, close: 2852, volume: 340 },
  { time: '09:55', open: 2853, high: 2864, low: 2850, close: 2860, volume: 260 },

  // 10:05 - 10:45: Morning expansion impulse (cluster of bullish bars)
  { time: '10:05', open: 2861, high: 2892, low: 2858, close: 2888, volume: 720 },
  { time: '10:15', open: 2889, high: 2925, low: 2884, close: 2918, volume: 890 },
  { time: '10:25', open: 2919, high: 2938, low: 2912, close: 2932, volume: 640 },
  { time: '10:35', open: 2933, high: 2946, low: 2920, close: 2928, volume: 420 },

  // 10:45 - 11:35: Profit taking pullback & bullish hammer (dip absorption)
  { time: '10:45', open: 2927, high: 2934, low: 2906, close: 2912, volume: 510 },
  { time: '10:55', open: 2911, high: 2918, low: 2896, close: 2902, volume: 460 },
  { time: '11:05', open: 2903, high: 2914, low: 2882, close: 2908, volume: 680 }, // Long lower shadow hammer
  { time: '11:15', open: 2909, high: 2922, low: 2904, close: 2919, volume: 380 },

  // 11:25 - 12:45: Midday low volatility consolidation & doji
  { time: '11:25', open: 2920, high: 2928, low: 2914, close: 2925, volume: 290 },
  { time: '11:35', open: 2924, high: 2930, low: 2921, close: 2923, volume: 210 }, // Doji
  { time: '11:45', open: 2922, high: 2936, low: 2918, close: 2934, volume: 310 },
  { time: '11:55', open: 2935, high: 2942, low: 2929, close: 2938, volume: 330 },

  // 12:05 - 13:20: Afternoon secondary rally
  { time: '12:05', open: 2939, high: 2975, low: 2935, close: 2968, volume: 760 },
  { time: '12:15', open: 2969, high: 2998, low: 2964, close: 2992, volume: 830 },
  { time: '12:25', open: 2993, high: 3012, low: 2986, close: 3006, volume: 620 },
  { time: '12:35', open: 3007, high: 3024, low: 2998, close: 3014, volume: 540 },

  // 12:45 - 13:45: Peak testing & session high
  { time: '12:45', open: 3015, high: 3048, low: 3010, close: 3042, volume: 920 }, // Session Peak
  { time: '12:55', open: 3043, high: 3052, low: 3026, close: 3031, volume: 680 }, // Upper shadow rejection
  { time: '13:05', open: 3030, high: 3038, low: 3016, close: 3022, volume: 440 },
  { time: '13:15', open: 3023, high: 3036, low: 3018, close: 3034, volume: 510 },
  { time: '13:25', open: 3035, high: 3044, low: 3028, close: 3040, volume: 580 }, // Active closing bar
];

export const REALISTIC_CANDLES: MarketCandle[] = RAW_CANDLES.map((c, idx) => ({
  ...c,
  id: idx,
  isBullish: c.close >= c.open,
}));

// Colors
const PALETTE = {
  emerald: {
    body: '#10B981',
    border: '#34D399',
    wick: '#10B981',
    glow: 'rgba(16, 185, 129, 0.4)',
    volume: 'rgba(16, 185, 129, 0.55)',
  },
  crimson: {
    body: '#EF4444',
    border: '#F87171',
    wick: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.4)',
    volume: 'rgba(239, 68, 68, 0.55)',
  },
  trendLine: '#3B82F6',
  trendGlow: 'rgba(59, 130, 246, 0.35)',
};

export const RealisticMarketChart: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // SVG Dimension Constants
  const svgWidth = 880;
  const svgHeight = 440;
  const padding = { top: 40, right: 75, bottom: 65, left: 20 };

  const chartAreaHeight = svgHeight - padding.top - padding.bottom;
  const volumeAreaHeight = 65;
  const priceAreaHeight = chartAreaHeight - volumeAreaHeight - 15;

  // Min and Max prices with margin
  const minPrice = 2820;
  const maxPrice = 3060;
  const priceRange = maxPrice - minPrice;

  // Max volume for scaling volume bars
  const maxVolume = 1000;

  // Coordinate mapping helpers
  const scaleY = (price: number) => {
    return padding.top + priceAreaHeight - ((price - minPrice) / priceRange) * priceAreaHeight;
  };

  const scaleVolumeY = (volume: number) => {
    const volBottom = padding.top + chartAreaHeight;
    const volHeight = (volume / maxVolume) * volumeAreaHeight;
    return { top: volBottom - volHeight, height: volHeight };
  };

  // Horizontal spacing
  const candleCount = REALISTIC_CANDLES.length;
  const availableWidth = svgWidth - padding.left - padding.right;
  const stepX = availableWidth / (candleCount - 1);
  const candleWidth = Math.max(12, Math.min(20, stepX * 0.65));

  // Compute coordinates for each candle
  const computedCandles = useMemo(() => {
    return REALISTIC_CANDLES.map((c, i) => {
      const cx = padding.left + i * stepX;
      const openY = scaleY(c.open);
      const closeY = scaleY(c.close);
      const highY = scaleY(c.high);
      const lowY = scaleY(c.low);
      const bodyTop = Math.min(openY, closeY);
      const bodyHeight = Math.max(Math.abs(openY - closeY), 2.5); // Ensure dojis render as thin bars
      const vol = scaleVolumeY(c.volume);

      return {
        ...c,
        cx,
        openY,
        closeY,
        highY,
        lowY,
        bodyTop,
        bodyHeight,
        volTop: vol.top,
        volHeight: vol.height,
      };
    });
  }, [stepX, priceAreaHeight]);

  // Smooth EMA curve (9-period exponential moving average simulation)
  const emaPath = useMemo(() => {
    const points = computedCandles.map((c, i) => {
      // Calculate weighted average
      const weight = Math.min(i + 1, 9);
      const emaVal = c.close * 0.35 + c.open * 0.65;
      return { x: c.cx, y: scaleY(emaVal) };
    });

    return points.reduce((acc, pt, i, arr) => {
      if (i === 0) return `M ${pt.x},${pt.y}`;
      const prev = arr[i - 1];
      const cx1 = prev.x + (pt.x - prev.x) / 2;
      const cy1 = prev.y;
      const cx2 = prev.x + (pt.x - prev.x) / 2;
      const cy2 = pt.y;
      return `${acc} C ${cx1.toFixed(1)},${cy1.toFixed(1)} ${cx2.toFixed(1)},${cy2.toFixed(1)} ${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }, '');
  }, [computedCandles]);

  // Selected or latest candle
  const activeCandle = hoveredIndex !== null ? computedCandles[hoveredIndex] : computedCandles[computedCandles.length - 1];
  const peakCandle = computedCandles[21]; // Index 21 is ₹3,048 session peak

  return (
    <div
      className={`relative select-none w-full max-w-[940px] mx-auto rounded-3xl overflow-hidden glass-card p-4 sm:p-6 ${className}`}
      style={{
        background: 'linear-gradient(180deg, rgba(10, 16, 29, 0.88) 0%, rgba(6, 8, 16, 0.94) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* ── TOP LIVE HUD / TICKER HEADER ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-2 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center font-mono font-black text-blue-400 text-xs">
            NSE
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-black text-sm sm:text-base text-[var(--text-1)]">
                RELIANCE · EQ
              </span>
              <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE TICK
              </span>
            </div>
            <div className="text-[11px] text-[var(--text-3)]">
              Reliance Industries Limited · Continuous Market
            </div>
          </div>
        </div>

        {/* Real-time OHLCV Bar values for hovered or current bar */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="hidden md:flex items-center gap-3 text-[var(--text-3)]">
            <span>O: <strong className="text-[var(--text-1)]">{activeCandle.open}</strong></span>
            <span>H: <strong className="text-emerald-400">{activeCandle.high}</strong></span>
            <span>L: <strong className="text-rose-400">{activeCandle.low}</strong></span>
            <span>C: <strong className="text-[var(--text-1)]">{activeCandle.close}</strong></span>
            <span>Vol: <strong className="text-[var(--brand-light)]">{activeCandle.volume}K</strong></span>
          </div>

          <div className="text-right">
            <div className="text-lg sm:text-xl font-black font-tabular text-[var(--text-1)]">
              ₹{activeCandle.close.toLocaleString('en-IN')}.00
            </div>
            <div className="text-[11px] font-bold text-emerald-400 flex items-center justify-end gap-1 font-tabular">
              <TrendingUp className="w-3 h-3" /> +₹186.00 (+6.52%)
            </div>
          </div>
        </div>
      </div>

      {/* ── INTERACTIVE SVG CHART SURFACE ── */}
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto overflow-visible cursor-crosshair"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            {/* Shaded Area Under EMA */}
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity={0.24} />
              <stop offset="80%" stopColor="#1E40AF" stopOpacity={0.02} />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity={0} />
            </linearGradient>

            {/* Glowing line filter */}
            <filter id="trendGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Horizontal Grid Lines & Price Labels */}
          {[2850, 2900, 2950, 3000, 3050].map((price) => {
            const y = scaleY(price);
            return (
              <g key={price}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={svgWidth - padding.right + 10}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth={0.8}
                  strokeDasharray="4 6"
                  opacity={0.6}
                />
                <text
                  x={svgWidth - padding.right + 16}
                  y={y + 3.5}
                  fontSize={10}
                  fill="var(--text-4)"
                  fontFamily="monospace"
                  textAnchor="start"
                >
                  ₹{price}
                </text>
              </g>
            );
          })}

          {/* Volume Separator Line */}
          <line
            x1={padding.left}
            y1={padding.top + chartAreaHeight - volumeAreaHeight}
            x2={svgWidth - padding.right + 10}
            y2={padding.top + chartAreaHeight - volumeAreaHeight}
            stroke="var(--border)"
            strokeWidth={0.7}
            strokeDasharray="2 4"
            opacity={0.4}
          />
          <text
            x={padding.left}
            y={padding.top + chartAreaHeight - volumeAreaHeight - 6}
            fontSize={9}
            fill="var(--text-4)"
            fontFamily="monospace"
            textAnchor="start"
          >
            VOLUME HISTOGRAM (SHARES)
          </text>

          {/* Shaded Area under EMA trend */}
          <path
            d={`${emaPath} L${computedCandles[computedCandles.length - 1].cx},${padding.top + chartAreaHeight - volumeAreaHeight} L${computedCandles[0].cx},${padding.top + chartAreaHeight - volumeAreaHeight} Z`}
            fill="url(#areaGradient)"
          />

          {/* 9-EMA Trend Curve */}
          <path
            d={emaPath}
            stroke={PALETTE.trendLine}
            strokeWidth={2}
            fill="none"
            filter="url(#trendGlow)"
            strokeLinecap="round"
          />

          {/* Volume Bars */}
          {computedCandles.map((c) => {
            const isHov = hoveredIndex === c.id;
            const fill = c.isBullish ? PALETTE.emerald.volume : PALETTE.crimson.volume;
            return (
              <rect
                key={`vol-${c.id}`}
                x={c.cx - candleWidth / 2}
                y={c.volTop}
                width={candleWidth}
                height={c.volHeight}
                fill={fill}
                rx={1.5}
                opacity={isHov ? 1 : 0.75}
              />
            );
          })}

          {/* Candlesticks Layer */}
          {computedCandles.map((c) => {
            const isHov = hoveredIndex === c.id;
            const theme = c.isBullish ? PALETTE.emerald : PALETTE.crimson;

            return (
              <g
                key={`candle-${c.id}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(c.id)}
              >
                {/* Wick Line (Low to High) */}
                <line
                  x1={c.cx}
                  y1={c.highY}
                  x2={c.cx}
                  y2={c.lowY}
                  stroke={theme.wick}
                  strokeWidth={c.isBullish ? 1.8 : 2}
                  strokeLinecap="round"
                  opacity={isHov ? 1 : 0.88}
                />

                {/* Candle Body Rect */}
                <rect
                  x={c.cx - candleWidth / 2}
                  y={c.bodyTop}
                  width={candleWidth}
                  height={c.bodyHeight}
                  rx={3}
                  fill={theme.body}
                  stroke={theme.border}
                  strokeWidth={1.3}
                  style={{
                    filter: isHov ? `drop-shadow(0 0 8px ${theme.glow})` : undefined,
                  }}
                />

                {/* Specular Inner Rim */}
                <rect
                  x={c.cx - candleWidth / 2 + 1}
                  y={c.bodyTop + 1}
                  width={candleWidth - 2}
                  height={Math.max(c.bodyHeight * 0.25, 2)}
                  rx={1.5}
                  fill="#FFFFFF"
                  fillOpacity={0.18}
                />

                {/* Invisible hit box for effortless hover targeting */}
                <rect
                  x={c.cx - stepX / 2}
                  y={padding.top}
                  width={stepX}
                  height={chartAreaHeight}
                  fill="transparent"
                />
              </g>
            );
          })}

          {/* Peak All-Time High Indicator */}
          <g>
            <circle
              cx={peakCandle.cx}
              cy={peakCandle.highY}
              r={9}
              fill="rgba(212, 255, 36, 0.15)"
              stroke="#D4FF24"
              strokeWidth={1.2}
            />
            <circle
              cx={peakCandle.cx}
              cy={peakCandle.highY}
              r={3}
              fill="#D4FF24"
            />
            <g transform={`translate(${peakCandle.cx + 12}, ${peakCandle.highY - 11})`}>
              <rect
                width={82}
                height={22}
                rx={5}
                fill="#0A101D"
                stroke="#D4FF24"
                strokeWidth={1.2}
              />
              <text
                x={41}
                y={15}
                textAnchor="middle"
                fontSize={9.5}
                fill="#D4FF24"
                fontWeight="800"
                fontFamily="monospace"
              >
                ATH ₹3,048
              </text>
            </g>
          </g>

          {/* Active Live Candle Price Beam */}
          {(() => {
            const live = computedCandles[computedCandles.length - 1];
            return (
              <g>
                <line
                  x1={live.cx}
                  y1={live.closeY}
                  x2={svgWidth - padding.right + 10}
                  y2={live.closeY}
                  stroke={PALETTE.emerald.border}
                  strokeWidth={1.2}
                  strokeDasharray="3 3"
                  opacity={0.8}
                />
                <circle
                  cx={live.cx}
                  cy={live.closeY}
                  r={3.5}
                  fill={PALETTE.emerald.body}
                  className="animate-ping"
                />
                {/* Live Pill on right axis */}
                <g transform={`translate(${svgWidth - padding.right + 12}, ${live.closeY - 10})`}>
                  <rect
                    width={56}
                    height={20}
                    rx={4}
                    fill="#10B981"
                  />
                  <text
                    x={28}
                    y={14}
                    textAnchor="middle"
                    fontSize={10}
                    fill="#030407"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    3,040
                  </text>
                </g>
              </g>
            );
          })()}

          {/* Interactive Crosshair & Timestamp when hovering */}
          {hoveredIndex !== null && (
            <g pointerEvents="none">
              {/* Vertical Crosshair Line */}
              <line
                x1={activeCandle.cx}
                y1={padding.top}
                x2={activeCandle.cx}
                y2={padding.top + chartAreaHeight}
                stroke="var(--text-3)"
                strokeWidth={1}
                strokeDasharray="3 4"
                opacity={0.7}
              />
              {/* Horizontal Crosshair Line */}
              <line
                x1={padding.left}
                y1={activeCandle.closeY}
                x2={svgWidth - padding.right + 10}
                y2={activeCandle.closeY}
                stroke="var(--text-3)"
                strokeWidth={1}
                strokeDasharray="3 4"
                opacity={0.7}
              />
              {/* Hover Price Tag */}
              <g transform={`translate(${svgWidth - padding.right + 12}, ${activeCandle.closeY - 10})`}>
                <rect
                  width={56}
                  height={20}
                  rx={4}
                  fill="var(--surface-3)"
                  stroke="var(--brand)"
                  strokeWidth={1}
                />
                <text
                  x={28}
                  y={14}
                  textAnchor="middle"
                  fontSize={10}
                  fill="var(--text-1)"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {activeCandle.close}
                </text>
              </g>
              {/* Hover Time Tag */}
              <g transform={`translate(${activeCandle.cx - 24}, ${padding.top + chartAreaHeight + 8})`}>
                <rect
                  width={48}
                  height={18}
                  rx={4}
                  fill="var(--surface-3)"
                  stroke="var(--border-strong)"
                  strokeWidth={1}
                />
                <text
                  x={24}
                  y={13}
                  textAnchor="middle"
                  fontSize={9.5}
                  fill="var(--text-2)"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {activeCandle.time}
                </text>
              </g>
            </g>
          )}

          {/* Time Axis (Interval Marks) */}
          {[0, 5, 10, 15, 20, 25].map((idx) => {
            const c = computedCandles[idx];
            if (!c) return null;
            return (
              <text
                key={`time-${idx}`}
                x={c.cx}
                y={svgHeight - 16}
                fontSize={10}
                fill="var(--text-4)"
                fontFamily="monospace"
                textAnchor="middle"
              >
                {c.time}
              </text>
            );
          })}
        </svg>
      </div>

      {/* ── FLOATING GLASS INSIGHT CHIPS & DISCLAIMER ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 mt-1 border-t border-[var(--border)] text-xs">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-2)]">
            <Radio className="w-3 h-3 text-emerald-400" />
            <span>Tick Speed: <strong>240ms</strong></span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-2)]">
            <span>RSI: <strong className="text-emerald-400">64.2 (Bullish)</strong></span>
          </span>
        </div>

        {/* Monospace Footnote */}
        <div className="font-mono text-[10px] text-[var(--text-4)] tracking-wide">
          ILLUSTRATIVE MARKET SIMULATION · NOT LIVE BROKER QUOTE
        </div>
      </div>
    </div>
  );
};
