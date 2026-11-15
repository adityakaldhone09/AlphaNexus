import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, AlertTriangle, Sparkles, BarChart3, ShieldCheck } from 'lucide-react';
import {
  ComposedChart, Area, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { GlassSurface } from '../components/shared/GlassSurface';
import { MetricCard } from '../components/shared/MetricCard';
import { ANButton } from '../components/shared/ANButton';
import { UniversalCompanySelector } from '../components/shared/UniversalCompanySelector';
import { useCompanyStore } from '../stores/companyStore';
import { api } from '../services/api';
import type { ForecastResponseData } from '../types';

const METRICS = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'ebitda', label: 'EBITDA' },
  { id: 'net_profit', label: 'Net Profit' },
  { id: 'eps', label: 'EPS' },
];

export const ForecastsPage: React.FC = () => {
  const { selectedCompany, setSelectedCompany } = useCompanyStore();
  const [metric, setMetric] = useState('revenue');
  const [forecast, setForecast] = useState<ForecastResponseData | null>(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!selectedCompany) {
      api.getCompanies().then((d) => {
        if (d.length) setSelectedCompany(d[0]);
      });
    }
  }, []);

  useEffect(() => {
    if (!selectedCompany?.id) return;
    setLoading(true);
    api.getForecasts(selectedCompany.id, metric)
      .then(setForecast)
      .catch(() => setForecast(null))
      .finally(() => setLoading(false));
  }, [selectedCompany?.id, metric]);

  const generate = async () => {
    if (!selectedCompany?.id) return;
    setGenerating(true);
    try {
      const res = await api.generateForecast(selectedCompany.id, {
        metric_name: metric,
        forecast_horizon_years: 3,
      });
      setForecast(res);
    } finally {
      setGenerating(false);
    }
  };

  // Build chart data combining historical + forecasts
  const chartData = [
    ...(forecast?.historical ?? []).map((h) => ({
      period: h.period,
      actual: h.value,
      base: null,
      bullish: null,
      bearish: null,
    })),
    ...(forecast?.forecasts ?? []).map((f) => ({
      period: f.period,
      actual: null,
      base: f.base,
      bullish: f.bullish,
      bearish: f.bearish,
    })),
  ];

  return (
    <div className="page-container py-8 space-y-8">
      {/* ── HEADER ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div className="space-y-1">
          <div
            className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
            style={{ background: 'var(--brand-muted)', color: 'var(--brand)', border: '1px solid var(--border)' }}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Scenario-Based Quantitative Modeling</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--text-1)', letterSpacing: '-0.02em' }}>
            Performance <span style={{ color: 'var(--brand)' }}>Forecasts</span>
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>
            Statistical scenario forecasting (Bullish, Base, Bearish) derived from historical filing series.
          </p>
        </div>

        {/* Universal Selector */}
        <div className="w-full md:w-80">
          <UniversalCompanySelector placeholder="Select or search equity..." />
        </div>
      </motion.div>

      {/* ── DISCLAIMER BANNER (GLASS SUBTLE) ── */}
      <div
        className="flex items-start gap-3.5 p-4 rounded-2xl backdrop-blur-md"
        style={{
          background: 'rgba(251, 191, 36, 0.05)',
          border: '1px solid rgba(251, 191, 36, 0.22)',
        }}
      >
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#F59E0B' }} />
        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
          <strong style={{ color: '#F59E0B' }}>Quantitative Disclaimer:</strong>{' '}
          Forecast models project multi-year paths based purely on regression of historical audited disclosures.
          They do not constitute financial advice, investment solicitation, or future guarantees.
        </p>
      </div>

      {/* ── CONTROLS TOOLBAR (LIQUID GLASS) ── */}
      <GlassSurface variant="card" className="p-4 sm:p-5 rounded-2xl flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider mr-1" style={{ color: 'var(--text-4)' }}>
            Metric:
          </span>
          {METRICS.map((m) => {
            const active = metric === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMetric(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  active
                    ? 'btn-brand shadow-sm'
                    : 'hover:bg-[var(--surface-2)] text-[var(--text-3)]'
                }`}
                style={!active ? { border: '1px solid var(--border)' } : undefined}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <ANButton
          variant="brand"
          size="sm"
          loading={generating}
          onClick={generate}
          icon={<Sparkles className="w-3.5 h-3.5" />}
        >
          Compute Scenario Model
        </ANButton>
      </GlassSurface>

      {/* ── FORECAST CHART (APPLE LIQUID GLASS CONTAINER) ── */}
      <GlassSurface variant="card" className="p-6 space-y-6 rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-1)' }}>
              <TrendingUp className="w-4 h-4" style={{ color: 'var(--brand)' }} />
              {selectedCompany?.symbol} · {metric.replace('_', ' ').toUpperCase()} Scenario Projection
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-4)' }}>
              Historical performance vs. 3-Year 95% Confidence Forecast Bounds
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#10B981' }} />
              <span className="font-semibold" style={{ color: 'var(--text-2)' }}>Bullish</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#1558C9' }} />
              <span className="font-semibold" style={{ color: 'var(--text-2)' }}>Base</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#EF4444' }} />
              <span className="font-semibold" style={{ color: 'var(--text-2)' }}>Bearish</span>
            </span>
          </div>
        </div>

        {loading ? (
          <div className="skeleton h-72 rounded-xl w-full" />
        ) : chartData.length === 0 ? (
          <div className="h-72 flex flex-col items-center justify-center gap-3 text-sm" style={{ color: 'var(--text-4)' }}>
            <BarChart3 className="w-8 h-8 opacity-40" />
            <span>Click &ldquo;Compute Scenario Model&rdquo; to execute the multi-year statistical projection.</span>
          </div>
        ) : (
          <div className="w-full">
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1558C9" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#1558C9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" stroke="var(--border)" opacity={0.6} />
                <XAxis
                  dataKey="period"
                  tick={{ fill: 'var(--text-4)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: 'var(--text-4)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={65}
                  tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : String(v))}
                />
                <Tooltip
                  contentStyle={{
                    background: 'var(--surface-3)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    fontSize: 11,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />

                {/* Actual Historical Series */}
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#1558C9"
                  strokeWidth={2.5}
                  fill="url(#actualGrad)"
                  dot={{ fill: '#1558C9', r: 4 }}
                  name="Audited Actual"
                  connectNulls
                />

                {/* Forecast scenarios with Authentic Market Colors */}
                <Bar
                  dataKey="bullish"
                  fill="#10B981"
                  fillOpacity={0.75}
                  radius={[4, 4, 0, 0]}
                  name="Bullish Scenario"
                />
                <Bar
                  dataKey="base"
                  fill="#1558C9"
                  fillOpacity={0.75}
                  radius={[4, 4, 0, 0]}
                  name="Base Scenario"
                />
                <Bar
                  dataKey="bearish"
                  fill="#EF4444"
                  fillOpacity={0.75}
                  radius={[4, 4, 0, 0]}
                  name="Bearish Scenario"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}

        {forecast?.disclaimer && (
          <div className="text-[11px] text-center font-mono pt-2" style={{ color: 'var(--text-4)' }}>
            {forecast.disclaimer}
          </div>
        )}
      </GlassSurface>

      {/* ── STATISTICAL ACCURACY & EVALUATION (METRIC CARDS) ── */}
      {forecast?.evaluation && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" style={{ color: 'var(--brand)' }} />
            <h3 className="font-bold text-sm uppercase tracking-wider" style={{ color: 'var(--text-1)' }}>
              Model Validation &amp; Error Convergence
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              label="Mean Absolute Error (MAE)"
              value={forecast.evaluation.mae?.toFixed(2) ?? '—'}
              sublabel="Lower is better"
              delay={0.05}
            />
            <MetricCard
              label="Root Mean Squared (RMSE)"
              value={forecast.evaluation.rmse?.toFixed(2) ?? '—'}
              sublabel="Penalizes outlier misses"
              delay={0.1}
            />
            <MetricCard
              label="Percentage Error (MAPE)"
              value={forecast.evaluation.mape != null ? `${forecast.evaluation.mape.toFixed(1)}%` : '—'}
              sublabel="Relative accuracy error"
              delay={0.15}
            />
            <MetricCard
              label="Directional Accuracy"
              value={
                forecast.evaluation.directional_accuracy != null
                  ? `${(forecast.evaluation.directional_accuracy * 100).toFixed(0)}%`
                  : '—'
              }
              sublabel="Trend sign correctness"
              changeType="positive"
              delay={0.2}
            />
          </div>
        </section>
      )}
    </div>
  );
};
