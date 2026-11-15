import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart2, TrendingUp, Building2, PieChart, Activity } from 'lucide-react';
import {
  CartesianGrid, Tooltip,
  ResponsiveContainer, Area, AreaChart, XAxis, YAxis,
} from 'recharts';
import { GlassSurface } from '../components/shared/GlassSurface';
import { MetricCard } from '../components/shared/MetricCard';
import { ANButton } from '../components/shared/ANButton';
import { UniversalCompanySelector } from '../components/shared/UniversalCompanySelector';
import { useCompanyStore } from '../stores/companyStore';
import { api } from '../services/api';
import type { Company, FinancialMetric } from '../types';

const METRICS = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'ebitda', label: 'EBITDA' },
  { id: 'net_profit', label: 'Net Profit' },
  { id: 'eps', label: 'EPS' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="glass-popover rounded-xl px-4 py-3 text-xs shadow-2xl"
      style={{ border: '1px solid var(--border)', color: 'var(--text-1)' }}
    >
      <div className="font-bold mb-1.5" style={{ color: 'var(--text-2)' }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: 'var(--brand)' }} />
          <span style={{ color: 'var(--text-3)' }}>{p.name}:</span>
          <span className="font-black font-tabular" style={{ color: 'var(--text-1)' }}>
            ₹{p.value?.toLocaleString('en-IN')} Cr
          </span>
        </div>
      ))}
    </div>
  );
};

export const FinancialAnalyticsPage: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const { selectedCompany, setSelectedCompany } = useCompanyStore();
  const [metrics, setMetrics] = useState<FinancialMetric[]>([]);
  const [ratios, setRatios] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [activeMetric, setActiveMetric] = useState('revenue');

  useEffect(() => {
    if (!selectedCompany) {
      api.getCompanies().then((d) => {
        setCompanies(d);
        if (d.length) setSelectedCompany(d[0]);
      });
    } else {
      api.getCompanies().then(setCompanies);
    }
  }, []);

  useEffect(() => {
    if (!selectedCompany?.id) return;
    setLoading(true);
    Promise.all([
      api.getCompanyFinancials(selectedCompany.id),
      api.getCompanyRatios(selectedCompany.id),
    ])
      .then(([m, r]) => {
        setMetrics(m);
        setRatios(r.computed_metrics ?? {});
      })
      .finally(() => setLoading(false));
  }, [selectedCompany?.id]);

  // Build chart data for active metric
  const chartData = metrics
    .filter((m) => m.metric_name === activeMetric)
    .sort((a, b) => a.financial_year.localeCompare(b.financial_year))
    .map((m) => ({ fy: m.financial_year, value: m.value, unit: m.unit }));

  const ratioItems = [
    { key: 'ebitda_margin',         label: 'EBITDA Margin',    suffix: '%' },
    { key: 'net_profit_margin',     label: 'Net Margin',       suffix: '%' },
    { key: 'roe',                   label: 'ROE',              suffix: '%' },
    { key: 'roce',                  label: 'ROCE',             suffix: '%' },
    { key: 'revenue_growth_yoy',    label: 'Rev Growth YoY',   suffix: '%' },
    { key: 'net_profit_growth_yoy', label: 'PAT Growth YoY',   suffix: '%' },
    { key: 'pe_ratio',              label: 'P/E Ratio',        suffix: 'x' },
    { key: 'pb_ratio',              label: 'P/B Ratio',        suffix: 'x' },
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
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Fundamental &amp; Statement Analytics</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--text-1)', letterSpacing: '-0.02em' }}>
            Financial <span style={{ color: 'var(--brand)' }}>Analytics</span>
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>
            Multi-year financial statements, cash flows, and key valuation multiples.
          </p>
        </div>

        {/* Universal Selector */}
        <div className="w-full md:w-80">
          <UniversalCompanySelector placeholder="Select or search equity..." />
        </div>
      </motion.div>

      {/* ── KEY KPIS (INSTITUTIONAL METRIC CARDS) ── */}
      {selectedCompany && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Last Traded Price"
            value={selectedCompany.current_price ? `₹${selectedCompany.current_price.toLocaleString('en-IN')}` : '—'}
            change={selectedCompany.day_change_percent != null ? `${selectedCompany.day_change_percent >= 0 ? '+' : ''}${selectedCompany.day_change_percent}%` : undefined}
            changeType={selectedCompany.day_change_percent != null && selectedCompany.day_change_percent >= 0 ? 'positive' : 'negative'}
            sublabel={`${selectedCompany.exchange || 'NSE'} Realtime`}
            delay={0.05}
          />
          <MetricCard
            label="Market Capitalization"
            value={selectedCompany.market_cap ? `₹${(selectedCompany.market_cap / 1000).toFixed(0)}K Cr` : '—'}
            sublabel="Large Cap Tier 1"
            delay={0.1}
          />
          <MetricCard
            label="Price to Earnings (P/E)"
            value={selectedCompany.pe_ratio ? `${selectedCompany.pe_ratio}x` : '—'}
            sublabel="Trailing Twelve Months"
            delay={0.15}
          />
          <MetricCard
            label="Return on Equity (ROE)"
            value={selectedCompany.roe ? `${selectedCompany.roe}%` : '—'}
            sublabel="Annualized Equity Return"
            changeType="positive"
            delay={0.2}
          />
        </div>
      )}

      {/* ── CHART + RATIOS (APPLE LIQUID GLASS SURFACES) ── */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Performance Chart Surface */}
        <GlassSurface variant="card" className="lg:col-span-2 p-6 space-y-6 rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-1)' }}>
                <Activity className="w-4 h-4" style={{ color: 'var(--brand)' }} />
                {selectedCompany?.symbol || 'Company'} · Historical Performance
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-4)' }}>
                Annualized financial trend progression (INR Crores)
              </p>
            </div>

            {/* Metric Selector Pills */}
            <div className="flex gap-1.5 flex-wrap">
              {METRICS.map((m) => {
                const active = activeMetric === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveMetric(m.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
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
          </div>

          {loading ? (
            <div className="skeleton h-56 rounded-xl w-full" />
          ) : chartData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-sm" style={{ color: 'var(--text-4)' }}>
              No historical data available for this metric.
            </div>
          ) : (
            <div className="w-full pt-2">
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                  <defs>
                    <linearGradient id="metricGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1558C9" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#1558C9" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 6" stroke="var(--border)" opacity={0.6} />
                  <XAxis
                    dataKey="fy"
                    tick={{ fill: 'var(--text-4)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--text-4)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={65}
                    tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v)}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#1558C9"
                    strokeWidth={2.5}
                    fill="url(#metricGrad)"
                    dot={{ fill: '#1558C9', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, fill: 'var(--lime)' }}
                    name={activeMetric.toUpperCase()}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="text-[11px] text-center pt-2 font-mono" style={{ color: 'var(--text-4)' }}>
                Unit: {chartData[0]?.unit || 'INR Crores'} · Verified Company Audited Filings
              </div>
            </div>
          )}
        </GlassSurface>

        {/* Financial Ratios Surface */}
        <GlassSurface variant="card" className="p-6 space-y-4 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-1)' }}>
                <PieChart className="w-4 h-4" style={{ color: 'var(--brand)' }} />
                Key Financial Ratios
              </h3>
              <span className="badge badge-brand text-[10px]">Audited</span>
            </div>

            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="skeleton h-10 rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                {ratioItems.map((r) => {
                  const val = ratios[r.key];
                  const num = typeof val === 'number' ? val : null;
                  return (
                    <div
                      key={r.key}
                      className="flex items-center justify-between p-3 rounded-xl transition-colors hover:bg-[var(--surface-3)]"
                      style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                    >
                      <span className="text-xs font-semibold" style={{ color: 'var(--text-3)' }}>
                        {r.label}
                      </span>
                      <span
                        className="text-xs font-black font-tabular"
                        style={{ color: num != null ? 'var(--text-1)' : 'var(--text-4)' }}
                      >
                        {num != null ? `${num.toFixed(1)}${r.suffix}` : '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--border)] text-[11px] text-center" style={{ color: 'var(--text-4)' }}>
            Financial Year 2024-25 Ratios · Supabase PostgreSQL
          </div>
        </GlassSurface>
      </div>
    </div>
  );
};
