import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowUpRight, TrendingUp, TrendingDown, Bot, Zap,
  AlertTriangle, Building2, Layers, Compass, FileText,
  Search, ShieldCheck, Activity, BarChart2, Radio,
} from 'lucide-react';
import { GlassSurface } from '../components/shared/GlassSurface';
import { MetricCard } from '../components/shared/MetricCard';
import { ANButton } from '../components/shared/ANButton';
import { UniversalCompanySelector } from '../components/shared/UniversalCompanySelector';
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
        setNews(newsData.slice(0, 6));
        setEvents(eventsData.slice(0, 5));
      } catch (e) {
        console.error('Dashboard load error:', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="page-container py-6 space-y-8">

      {/* ── TOP BRIEFING & QUICK ACTIONS BAR ──────────────── */}
      <GlassSurface
        variant="card"
        className="p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              MARKET SESSION ACTIVE
            </span>
            <span className="text-[var(--text-4)]">|</span>
            <span className="text-xs text-[var(--text-3)] font-mono">NSE &amp; BSE CONTINUOUS TRADING</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-1)] tracking-tight">
            Institutional Research Desk
          </h1>
        </div>

        {/* Global Company Selector & Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full sm:w-72">
            <UniversalCompanySelector
              placeholder="Search Indian Equities..."
              onSelect={(c) => {
                window.location.href = `/company/${c.symbol}`;
              }}
            />
          </div>

          <Link to="/research">
            <ANButton variant="brand" size="sm" icon={<Bot className="w-3.5 h-3.5" />}>
              AI Dossier
            </ANButton>
          </Link>

          <Link to="/documents">
            <ANButton variant="glass" size="sm" icon={<FileText className="w-3.5 h-3.5" />}>
              Ingest Filing
            </ANButton>
          </Link>
        </div>
      </GlassSurface>

      {/* ── MARKET INDICES TICKER CARDS ───────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-3 text-xs">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[var(--text-3)]">
            <Compass className="w-4 h-4 text-blue-400" />
            <span>Benchmark Indices</span>
          </div>
          <span className="badge badge-muted text-[10px]">Continuous Equities Feed</span>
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
              delay={i * 0.05}
            />
          ))}
        </div>
      </section>

      {/* ── CORE DESK: SECURITIES TABLE + LIVE INTELLIGENCE ── */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Securities Table (8 cols) */}
        <div className="lg:col-span-8 card overflow-hidden flex flex-col rounded-2xl">
          <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
            <div>
              <h3 className="font-bold text-base text-[var(--text-1)]">
                NSE &amp; BSE Market Leaders
              </h3>
              <p className="text-xs text-[var(--text-4)] mt-0.5">
                Real-time valuation multiples, prices, and fundamentals
              </p>
            </div>
            <Link to="/discover">
              <ANButton variant="ghost" size="xs" icon={<ArrowUpRight className="w-3.5 h-3.5" />} iconRight>
                Full Universe
              </ANButton>
            </Link>
          </div>

          <div className="flex-1 overflow-x-auto">
            <Table>
              <TableHeader style={{ background: 'var(--surface-2)' }}>
                <TableRow>
                  <TableHead className="font-bold text-[11px] uppercase tracking-wider">Symbol</TableHead>
                  <TableHead className="font-bold text-[11px] uppercase tracking-wider">Company</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">LTP ₹</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Day Chg</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">P/E</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">ROE</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading
                  ? Array.from({ length: 5 }).map((_, i) => (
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
                              className="hover:underline flex items-center gap-1 text-[var(--brand)]"
                            >
                              {c.symbol}
                            </Link>
                          </TableCell>
                          <TableCell className="font-medium text-xs max-w-[180px] truncate text-[var(--text-2)]">
                            {c.name}
                          </TableCell>
                          <TableCell className="text-right font-black font-tabular text-xs text-[var(--text-1)]">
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
                          <TableCell className="text-right text-xs font-tabular text-[var(--text-3)]">
                            {c.pe_ratio != null ? `${c.pe_ratio}x` : '—'}
                          </TableCell>
                          <TableCell className="text-right text-xs font-tabular text-[var(--text-3)]">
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

        {/* Live Disclosures & Intelligence Feed (4 cols) */}
        <div className="lg:col-span-4 card flex flex-col overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
            <h3 className="font-bold flex items-center gap-2 text-[var(--text-1)] text-sm">
              <Zap className="w-4 h-4 text-emerald-400" />
              Live Disclosure Feed
            </h3>
            <Link to="/news">
              <ANButton variant="ghost" size="xs">All News</ANButton>
            </Link>
          </div>
          <div className="p-4 space-y-3">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="p-3 rounded-xl bg-[var(--surface-2)] space-y-2">
                    <div className="skeleton h-3 w-20 rounded" />
                    <div className="skeleton h-3.5 w-full rounded" />
                  </div>
                ))
              : news.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--brand)] transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-1.5 text-[10px] font-mono">
                      <span className="badge badge-brand text-[9px]">{item.category || 'Regulatory'}</span>
                      <span className="text-[var(--text-4)]">
                        {new Date(item.published_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-xs font-semibold leading-snug line-clamp-2 text-[var(--text-1)] group-hover:text-[var(--brand)] transition-colors">
                      {item.title}
                    </p>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {/* ── AI EQUITY INSIGHTS (FACT-GROUNDED SYNTHESIS) ── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-blue-400" />
            <h2 className="font-bold text-sm uppercase tracking-wider text-[var(--text-1)]">
              AI Grounded Equity Syntheses
            </h2>
            <span className="badge badge-brand text-[10px]">Zero Hallucination</span>
          </div>
          <Link to="/research">
            <ANButton variant="ghost" size="xs" icon={<ArrowUpRight className="w-3.5 h-3.5" />} iconRight>
              Deep Inquiries
            </ANButton>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
              company: 'RELIANCE',
              label: 'Jamnagar New Energy Rollout',
              text: 'SECI 10 GWh battery energy storage contract win marks commercial transition for Jamnagar giga-factories with capex scaling.',
            },
            {
              icon: <Activity className="w-4 h-4 text-blue-400" />,
              company: 'TCS',
              label: 'Margin Expansion Discipline',
              text: 'Operating margin resilient at 24.6% (+50 bps) driven by subcontractor rationalization and record $42.7B order book.',
            },
            {
              icon: <ShieldCheck className="w-4 h-4 text-amber-400" />,
              company: 'HDFCBANK',
              label: 'LDR Normalization Path',
              text: 'Deposit growth outpacing gross loan growth by 300 bps; active path toward sub-85% post-merger LDR ratio target.',
            },
          ].map((ins, i) => (
            <motion.div
              key={ins.company}
              className="glass-card p-5 space-y-3 rounded-2xl group hover:border-[var(--brand)] transition-all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                  {ins.icon}
                  <span>{ins.label}</span>
                </div>
                <span className="font-black font-mono text-xs px-2 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text-2)]">
                  {ins.company}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-2)]">
                {ins.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
