import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/* ----------------------------------------------------------------
   Animated Candlestick Hero — AlphaNexus
   Premium institutional financial composition matching the reference:
   - Clean, balanced set of elongated candlesticks
   - Authentic financial market colors: Emerald Green & Crimson Red
   - Zig-zag Cobalt Blue trend line traversing candle points
   - Concentric target reticle with attached [ ▲ HIGH ] pill badge
   - Subtle horizontal dashed grid lines
   - Monospace disclaimer: "ILLUSTRATIVE DATA — NOT REAL MARKET PRICES"
   - Liquid Glass interactive hover card with OHLC
   ---------------------------------------------------------------- */

interface CandleData {
  id: number;
  x: number;
  open: number;
  close: number;
  high: number;
  low: number;
  bullish: boolean;
  price: string;
  change: string;
  delay: number;
}

// 10 balanced, elongated candles with pronounced price ranges (ascending channel)
const CANDLES: CandleData[] = [
  { id: 0, x: 70,  open: 215, close: 275, high: 185, low: 295, bullish: false, price: '₹2,520', change: '-1.85%', delay: 0.05 },
  { id: 1, x: 155, open: 270, close: 165, high: 140, low: 285, bullish: true,  price: '₹2,640', change: '+3.40%', delay: 0.16 },
  { id: 2, x: 240, open: 170, close: 220, high: 150, low: 245, bullish: false, price: '₹2,610', change: '-1.15%', delay: 0.27 },
  { id: 3, x: 325, open: 215, close: 125, high: 105, low: 235, bullish: true,  price: '₹2,725', change: '+2.90%', delay: 0.38 },
  { id: 4, x: 410, open: 130, close: 195, high: 115, low: 220, bullish: false, price: '₹2,680', change: '-1.40%', delay: 0.49 },
  { id: 5, x: 495, open: 190, close: 95,  high: 80,  low: 210, bullish: true,  price: '₹2,795', change: '+3.55%', delay: 0.60 },
  { id: 6, x: 580, open: 100, close: 160, high: 88,  low: 180, bullish: false, price: '₹2,750', change: '-1.20%', delay: 0.71 },
  { id: 7, x: 665, open: 155, close: 70,  high: 52,  low: 175, bullish: true,  price: '₹2,860', change: '+3.25%', delay: 0.82 },
  { id: 8, x: 750, open: 75,  close: 26,  high: 14,  low: 95,  bullish: true,  price: '₹2,955', change: '+3.80%', delay: 0.93 },
  { id: 9, x: 835, open: 34,  close: 85,  high: 22,  low: 110, bullish: false, price: '₹2,915', change: '-0.90%', delay: 1.04 },
];

// Authentic financial market colors
const COLORS = {
  green: {
    fill: '#10B981',       // Vibrant Emerald Green
    stroke: '#34D399',     // Crisp Highlight Rim
    wick: '#10B981',
    glow: 'rgba(16, 185, 129, 0.45)',
  },
  red: {
    fill: '#EF4444',       // Vibrant Crimson Red
    stroke: '#F87171',     // Crisp Highlight Rim
    wick: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.45)',
  },
};

// Polyline trend path connecting candle closes / pivot points (matches reference image)
function buildTrendPolyline(candles: CandleData[]): string {
  if (candles.length === 0) return '';
  return candles.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x},${c.close}`).join(' ');
}

const TREND_PATH = buildTrendPolyline(CANDLES);
const APPROX_PATH_LENGTH = 1200;

interface CandleStickProps {
  candle: CandleData;
  isHovered: boolean;
  onHover: (c: CandleData | null) => void;
  isLive?: boolean;
}

const CandleStick: React.FC<CandleStickProps> = ({ candle, isHovered, onHover, isLive }) => {
  const { x, open, close, high, low, bullish, delay } = candle;
  const bodyTop = Math.min(open, close);
  const bodyHeight = Math.max(Math.abs(open - close), 10);
  const candleWidth = 32; // Elongated, balanced width
  const theme = bullish ? COLORS.green : COLORS.red;

  return (
    <g
      className="cursor-pointer transition-opacity duration-200"
      onMouseEnter={() => onHover(candle)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Dynamic ambient bloom glow on hover / active */}
      {(isHovered || isLive) && (
        <motion.ellipse
          cx={x}
          cy={bodyTop + bodyHeight / 2}
          rx={candleWidth * 0.9}
          ry={bodyHeight * 0.65 + 14}
          fill={theme.glow}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.75 : [0.2, 0.5, 0.2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ filter: 'blur(8px)' }}
        />
      )}

      {/* Wick */}
      <motion.line
        x1={x}
        y1={high}
        x2={x}
        y2={low}
        stroke={theme.wick}
        strokeWidth={2.2}
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: isHovered ? 1 : 0.85 }}
        transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      />

      {/* Elongated Candle Body */}
      <motion.rect
        x={x - candleWidth / 2}
        y={bodyTop}
        width={candleWidth}
        height={bodyHeight}
        rx={4}
        fill={theme.fill}
        fillOpacity={isHovered ? 1 : 0.94}
        stroke={theme.stroke}
        strokeWidth={1.5}
        initial={{ scaleY: 0 }}
        animate={{
          scaleY: isHovered ? 1.05 : 1,
          scaleX: isHovered ? 1.04 : 1,
        }}
        style={{
          transformOrigin: `${x}px ${open}px`,
        }}
        transition={{
          duration: 0.55,
          delay: delay + 0.08,
          ease: [0.16, 1, 0.3, 1],
        }}
      />

      {/* Specular inner glass highlight rim for Apple Liquid Glass depth */}
      <motion.rect
        x={x - candleWidth / 2 + 2}
        y={bodyTop + 1}
        width={candleWidth - 4}
        height={Math.max(bodyHeight * 0.22, 3)}
        rx={2}
        fill="#FFFFFF"
        fillOpacity={0.2}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: delay + 0.35, duration: 0.3 }}
      />
    </g>
  );
};

export const AnimatedCandlesticks: React.FC = () => {
  const [hoveredCandle, setHoveredCandle] = useState<CandleData | null>(null);

  // Peak High Candle (Candle 8 — all-time high of session)
  const peakCandle = CANDLES[8];
  // Live Active Candle (Candle 9 — rightmost candle)
  const liveCandle = CANDLES[9];

  return (
    <div
      className="relative select-none w-full max-w-[960px] mx-auto"
      aria-label="Decorative animated financial chart — illustrative data only"
      role="img"
    >
      {/* Floating container with smooth organic float */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          viewBox="0 0 940 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible"
        >
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563EB" stopOpacity={0.85} />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity={1} />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity={1} />
            </linearGradient>

            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity={0.24} />
              <stop offset="60%" stopColor="#1E40AF" stopOpacity={0.06} />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity={0} />
            </linearGradient>

            <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Dotted horizontal grid lines (matches reference image) */}
          {[60, 120, 180, 240, 290].map((y) => (
            <line
              key={y}
              x1="30"
              y1={y}
              x2="910"
              y2={y}
              stroke="var(--border)"
              strokeWidth={0.8}
              strokeDasharray="4 8"
              opacity={0.65}
            />
          ))}

          {/* Shaded Area fill under trend line */}
          <motion.path
            d={`${TREND_PATH} L${liveCandle.x},300 L${CANDLES[0].x},300 Z`}
            fill="url(#areaGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.4, ease: 'easeOut' }}
          />

          {/* Crisp Cobalt Blue Trend Line (matches reference image) */}
          <motion.path
            d={TREND_PATH}
            stroke="url(#trendGradient)"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            filter="url(#lineGlow)"
            strokeDasharray={APPROX_PATH_LENGTH}
            strokeDashoffset={APPROX_PATH_LENGTH}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.2, delay: 1.0, ease: [0.25, 1, 0.5, 1] }}
          />

          {/* Elongated Candlesticks */}
          {CANDLES.map((c) => (
            <CandleStick
              key={c.id}
              candle={c}
              isHovered={hoveredCandle?.id === c.id}
              onHover={setHoveredCandle}
              isLive={c.id === liveCandle.id}
            />
          ))}

          {/* --- PEAK HIGH INDICATOR (matches reference image) --- */}
          <g>
            {/* Concentric radar reticle ring at peak candle */}
            <motion.circle
              cx={peakCandle.x}
              cy={peakCandle.close}
              r={11}
              fill="rgba(212, 255, 36, 0.12)"
              stroke="#D4FF24"
              strokeWidth={1.4}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [1, 1.15, 1], opacity: 1 }}
              transition={{ delay: 2.2, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Center dot inside reticle */}
            <motion.circle
              cx={peakCandle.x}
              cy={peakCandle.close}
              r={3.5}
              fill="#D4FF24"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.2, duration: 0.4 }}
            />

            {/* Attached [ ▲ HIGH ] Pill Badge */}
            <motion.g
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.4, duration: 0.5 }}
            >
              {/* Badge rectangle touching reticle circle */}
              <rect
                x={peakCandle.x + 11}
                y={peakCandle.close - 12}
                width={70}
                height={24}
                rx={6}
                fill="#0A0E1A"
                fillOpacity={0.92}
                stroke="#D4FF24"
                strokeWidth={1.3}
              />
              {/* Triangle icon & HIGH label */}
              <text
                x={peakCandle.x + 46}
                y={peakCandle.close + 4}
                textAnchor="middle"
                fontSize={10}
                fill="#D4FF24"
                fontWeight="800"
                fontFamily="monospace"
                letterSpacing="0.6px"
              >
                ▲ HIGH
              </text>
            </motion.g>
          </g>

          {/* --- ACTIVE LIVE CANDLE PRICE BEAM (RIGHT AXIS) --- */}
          <g>
            <motion.line
              x1={liveCandle.x}
              y1={liveCandle.close}
              x2={925}
              y2={liveCandle.close}
              stroke={COLORS.red.stroke}
              strokeWidth={1.2}
              strokeDasharray="4 4"
              opacity={0.65}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2.2, duration: 0.6 }}
            />
            <motion.circle
              cx={liveCandle.x}
              cy={liveCandle.close}
              r={3.5}
              fill={COLORS.red.fill}
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ delay: 2.4, duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.g
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2.4, duration: 0.5 }}
            >
              <rect
                x={870}
                y={liveCandle.close - 10}
                width={56}
                height={20}
                rx={4}
                fill="#0F172A"
                stroke={COLORS.red.stroke}
                strokeWidth={1}
                strokeOpacity={0.8}
              />
              <circle cx={878} cy={liveCandle.close} r={3} fill={COLORS.red.fill} />
              <text
                x={904}
                y={liveCandle.close + 3.5}
                textAnchor="middle"
                fontSize={9.5}
                fill="#F87171"
                fontWeight="700"
                fontFamily="monospace"
              >
                LIVE
              </text>
            </motion.g>
          </g>

          {/* Interactive Crosshair & Tooltip when hovering over a candle */}
          {hoveredCandle && (
            <g pointerEvents="none">
              <line
                x1={hoveredCandle.x}
                y1={30}
                x2={hoveredCandle.x}
                y2={290}
                stroke="var(--text-4)"
                strokeWidth={1}
                strokeDasharray="3 4"
                opacity={0.5}
              />
              <g transform={`translate(${Math.max(60, Math.min(780, hoveredCandle.x - 70))}, ${Math.max(10, hoveredCandle.high - 44)})`}>
                <rect
                  width={140}
                  height={34}
                  rx={6}
                  fill="#0B132B"
                  fillOpacity={0.95}
                  stroke={hoveredCandle.bullish ? COLORS.green.stroke : COLORS.red.stroke}
                  strokeWidth={1}
                  style={{ filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.5))' }}
                />
                <text x={12} y={16} fontSize={11} fill="#FFFFFF" fontWeight="700" fontFamily="monospace">
                  {hoveredCandle.price}
                </text>
                <text
                  x={128}
                  y={16}
                  textAnchor="end"
                  fontSize={10.5}
                  fill={hoveredCandle.bullish ? COLORS.green.stroke : COLORS.red.stroke}
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {hoveredCandle.change}
                </text>
                <text x={12} y={28} fontSize={8.5} fill="#94A3B8" fontFamily="monospace">
                  O:{hoveredCandle.open} H:{hoveredCandle.high} L:{hoveredCandle.low} C:{hoveredCandle.close}
                </text>
              </g>
            </g>
          )}

          {/* Monospace Demo Disclaimer (matches reference image) */}
          <motion.text
            x={470}
            y={310}
            textAnchor="middle"
            fontSize={9.5}
            fill="var(--text-4)"
            fontFamily="monospace"
            letterSpacing="0.8px"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 2.8, duration: 0.6 }}
          >
            ILLUSTRATIVE DATA — NOT REAL MARKET PRICES
          </motion.text>
        </svg>
      </motion.div>

      {/* Atmospheric glow behind chart */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 55%, rgba(16, 185, 129, 0.05) 0%, rgba(37, 99, 235, 0.06) 40%, transparent 75%)',
        }}
      />
    </div>
  );
};
