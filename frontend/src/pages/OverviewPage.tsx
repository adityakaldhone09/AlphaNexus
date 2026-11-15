import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowUpRight, TrendingUp, TrendingDown, Bot, Zap,
  AlertTriangle, Building2, Layers, Compass,
} from 'lucide-react';
import { AnimatedCandlesticks } from '../components/charts/AnimatedCandlesticks';
import { GlassSurface } from '../components/shared/GlassSurface';
import { MetricCard } from '../components/shared/MetricCard';
import { ANButton } from '../components/shared/ANButton';
import { Logo } from '../components/brand/Logo';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '../components/ui/table';
import { api } from '../services/api';
import type { Company, NewsArticle, MarketEvent } from '../types';

// ── Sparkline mini-component ──
const Spark: React.FC<{ up: boolean }> = ({ up }) => (
  <svg viewBox="0 0 60 24" className="w-14 h-6 shrink-0" fill="none">
    {up ? (
      <polyline
        points="0,20 12,16 24,18 36,8 48,12 60,4"
        stroke="var(--positive-text)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <polyline
        points="0,4 12,8 24,6 36,16 48,12 60,20"
        stroke="var(--negative-text)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

// ── Index data ──
const INDICES = [
  { name: 'NIFTY 50',   value: '24,530.90', change: '+142.80 (+0.59%)', up: true,  source: 'NSE' },
  { name: 'SENSEX',     value: '80,436.84', change: '+486.25 (+0.61%)', up: true,  source: 'BSE' },
  { name: 'NIFTY BANK', value: '52,190.20', change: '+382.40 (+0.74%)', up: true,  source: 'NSE' },
  { name: 'INDIA VIX',  value: '13.42',     change: '-0.45 (-3.25%)',   up: false, source: 'NSE' },
];

export const OverviewPage: React.FC = () => {
  const [companies, setCompanies]  = useState<Company[]>([]);
  const [news, setNews]            = useState<NewsArticle[]>([]);
  const [events, setEvents]        = useState<MarketEvent[]>([]);
  const [loading, setLoading]      = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [comps, newsData, eventsData] = await Promise.all([
          api.getCompanies(),
          api.getNews(),
          api.getMarketEvents(),
        ]);
        setCompanies(comps);
        setNews(newsData.slice(0, 5));
        setEvents(eventsData.slice(0, 5));
      } catch (e) {
        console.error('Dashboard load error:', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page-container py-8 space-y-10">

      {/* ── HERO (APPLE LIQUID GLASS HERO SURFACE) ───────────── */}
      <GlassSurface
        variant="card"
        className="relative overflow-hidden rounded-3xl p-6 sm:p-10 md:p-12"
      >
        {/* Brand subtle ambient glows */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(21,88,201,0.18) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-20 left-0 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,255,36,0.08) 0%, transparent 70%)' }}
        />

        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
                style={{
                  background: 'var(--brand-muted)',
                  color: 'var(--brand)',
                  border: '1px solid var(--border)',
                }}
              >
                <Logo variant="icon" height={16} />
                <span className="font-semibold tracking-wide">AI Financial Intelligence Platform</span>
              </div>
              <h1
                className="text-4xl md:text-5xl font-black tracking-tight leading-none"
                style={{ color: 'var(--text-1)', letterSpacing: '-0.03em' }}
              >
                See Beyond the<br />
                <span style={{ color: 'var(--brand)' }}>Stock Price.</span>
              </h1>
              <p className="mt-4 text-base leading-relaxed max-w-xl" style={{ color: 'var(--text-2)' }}>
                Evidence-backed equity research powered by AI, pgvector RAG, and
                verified corporate filings from NSE / BSE listed companies.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Link to="/research">
                <ANButton variant="brand" size="md" icon={<Bot className="w-4 h-4" />}>
                  Start AI Research
                </ANButton>
              </Link>
              <Link to="/discover">
                <ANButton variant="glass" size="md" icon={<Building2 className="w-4 h-4" />}>
                  Explore Companies
                </ANButton>
              </Link>
            </motion.div>

            <motion.div
              className="flex gap-8 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {[
                { label: 'Active Universe', value: companies.length || '5+' },
                { label: 'Vector Store', value: 'pgvector' },
                { label: 'AI Reasoning', value: 'Dual-LLM' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-black font-tabular" style={{ color: 'var(--lime)' }}>
                    {s.value}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-4)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Animated Candlesticks Hero Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex justify-center items-center"
          >
            <AnimatedCandlesticks />
          </motion.div>
        </div>
      </GlassSurface>

      {/* ── MARKET INDICES ─────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4" style={{ color: 'var(--brand)' }} />
            <h2 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-3)' }}>
              Market Overview
            </h2>
          </div>
          <span className="badge badge-muted">Live Indian Indices</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDICES.map((idx, i) => (
            <MetricCard
              key={idx.name}
              label={`${idx.source} · ${idx.name}`}
              value={idx.value}
              change={idx.change}
              changeType={idx.up ? 'positive' : 'negative'}
              icon={<Spark up={idx.up} />}
              delay={i * 0.06}
            />
          ))}
        </div>
      </section>

      {/* ── COMPANIES TABLE + INTELLIGENCE FEED ─────────────── */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Companies (Using shadcn Table primitives) */}
        <div className="lg:col-span-2 card overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid var(--border)' }}>
            <div>
              <h3 className="font-bold text-base" style={{ color: 'var(--text-1)' }}>NSE / BSE Market Leaders</h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-4)' }}>Universal listed equities universe</p>
            </div>
            <Link to="/discover">
              <ANButton variant="ghost" size="xs" icon={<ArrowUpRight className="w-3.5 h-3.5" />} iconRight>
                All Companies
              </ANButton>
            </Link>
          </div>

          <div className="flex-1 overflow-x-auto">
            <Table>
              <TableHeader style={{ background: 'var(--surface-2)' }}>
                <TableRow>
                  <TableHead className="w-[110px] font-bold text-[11px] uppercase tracking-wider">Symbol</TableHead>
                  <TableHead className="font-bold text-[11px] uppercase tracking-wider">Company</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">LTP ₹</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Change</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">P/E</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">ROE</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading
                  ? Array.from({ length: 4 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><div className="skeleton h-3 w-16 rounded" /></TableCell>
                        <TableCell><div className="skeleton h-3 w-32 rounded" /></TableCell>
                        <TableCell className="text-right"><div className="skeleton h-3 w-14 rounded ml-auto" /></TableCell>
                        <TableCell className="text-right"><div className="skeleton h-3 w-12 rounded ml-auto" /></TableCell>
                        <TableCell className="text-right"><div className="skeleton h-3 w-10 rounded ml-auto" /></TableCell>
                        <TableCell className="text-right"><div className="skeleton h-3 w-10 rounded ml-auto" /></TableCell>
                        <TableCell className="text-right"><div className="skeleton h-6 w-16 rounded ml-auto" /></TableCell>
                      </TableRow>
                    ))
                  : companies.map((c) => {
                      const isUp = (c.day_change_percent ?? 0) >= 0;
                      return (
                        <TableRow
                          key={c.id}
                          className="transition-colors hover:bg-[var(--surface-2)]"
                        >
                          <TableCell className="font-black font-mono text-xs">
                            <Link
                              to={`/company/${c.symbol}`}
                              className="hover:underline flex items-center gap-1"
                              style={{ color: 'var(--brand)' }}
                            >
                              {c.symbol}
                            </Link>
                          </TableCell>
                          <TableCell className="font-medium text-xs max-w-[180px] truncate" style={{ color: 'var(--text-2)' }}>
                            {c.name}
                          </TableCell>
                          <TableCell className="text-right font-black font-tabular text-xs" style={{ color: 'var(--text-1)' }}>
                            {c.current_price ? `₹${c.current_price.toLocaleString('en-IN')}` : '—'}
                          </TableCell>
                          <TableCell className="text-right font-semibold font-tabular text-xs">
                            <span
                              className={`badge inline-flex items-center gap-1 ${
                                isUp ? 'badge-pos' : 'badge-neg'
                              }`}
                            >
                              {isUp ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
                              {c.day_change_percent != null
                                ? `${isUp ? '+' : ''}${c.day_change_percent}%`
                                : '—'}
                            </span>
                          </TableCell>
                          <TableCell className="text-right text-xs font-tabular" style={{ color: 'var(--text-3)' }}>
                            {c.pe_ratio ?? '—'}
                          </TableCell>
                          <TableCell className="text-right text-xs font-tabular" style={{ color: 'var(--text-3)' }}>
                            {c.roe != null ? `${c.roe}%` : '—'}
                          </TableCell>
                          <TableCell className="text-right">
                            <Link to={`/company/${c.symbol}`}>
                              <ANButton variant="glass" size="xs">
                                Research
                              </ANButton>
                            </Link>
                          </TableCell>
                        </TableRow>
                      );
                    })}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Intelligence Feed */}
        <div className="card flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid var(--border)' }}>
            <h3 className="font-bold flex items-center gap-2" style={{ color: 'var(--text-1)' }}>
              <Zap className="w-4 h-4" style={{ color: 'var(--lime)' }} />
              Intelligence Feed
            </h3>
            <Link to="/news">
              <ANButton variant="ghost" size="xs">View All</ANButton>
            </Link>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="rounded-xl p-3" style={{ background: 'var(--surface-2)' }}>
                    <div className="skeleton h-2.5 w-20 rounded mb-2" />
                    <div className="skeleton h-3 w-full rounded mb-1" />
                    <div className="skeleton h-3 w-3/4 rounded" />
                  </div>
                ))
              : news.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl p-3.5 transition-all hover:border-[var(--brand)] cursor-pointer group"
                    style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="badge badge-brand text-[10px]">{item.category || 'Market'}</span>
                      <span className="text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>
                        {new Date(item.published_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-xs font-semibold leading-snug line-clamp-2 group-hover:text-[var(--brand)] transition-colors" style={{ color: 'var(--text-1)' }}>
                      {item.title}
                    </p>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {/* ── AI INSIGHTS ───────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4" style={{ color: 'var(--brand)' }} />
            <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: 'var(--text-1)' }}>
              AI Equity Insights
            </h2>
            <span className="badge badge-brand">Dual-LLM Synthesis · Fact-Grounded</span>
          </div>
          <Link to="/research">
            <ANButton variant="ghost" size="xs" icon={<ArrowUpRight className="w-3.5 h-3.5" />} iconRight>
              Deep Analysis
            </ANButton>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
              company: 'RELIANCE',
              label: 'Capex Acceleration',
              text: 'SECI 10 GWh battery storage win initiates commercial scaling for Jamnagar new energy giga-factories.',
            },
            {
              icon: <Zap className="w-4 h-4 text-cyan-400" />,
              company: 'TCS',
              label: 'Margin Resilience',
              text: 'Operating margin holds at 24.6% (+50 bps) driven by subcontractor rationalization and $42.7B TCV order book.',
            },
            {
              icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
              company: 'HDFCBANK',
              label: 'LDR Normalization',
              text: 'Deposit growth outpaced loan growth by 300 bps in Q3; active trajectory toward 85% post-merger LDR ratio.',
            },
          ].map((ins, i) => (
            <motion.div
              key={ins.company}
              className="glass-card p-5 space-y-3 relative overflow-hidden group hover:border-[var(--brand)] transition-all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--brand)' }}>
                  {ins.icon}
                  <span>{ins.label}</span>
                </div>
                <span className="font-black font-mono text-xs px-2 py-0.5 rounded" style={{ background: 'var(--surface-2)', color: 'var(--text-2)' }}>
                  {ins.company}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
                {ins.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
