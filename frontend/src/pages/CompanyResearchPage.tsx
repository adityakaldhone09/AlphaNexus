import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  TrendingUp, TrendingDown, Globe, ArrowLeft,
  FileText, Bot, Building2, BarChart2, Newspaper,
  CalendarDays, Briefcase, Sparkles, Send,
} from 'lucide-react';
import {
  CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, XAxis, YAxis,
} from 'recharts';
import { GlassSurface } from '../components/shared/GlassSurface';
import { MetricCard } from '../components/shared/MetricCard';
import { ANButton } from '../components/shared/ANButton';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '../components/ui/table';
import { api } from '../services/api';
import type { Company, FinancialMetric, NewsArticle, CorporateAction, MarketEvent } from '../types';

const TABS = [
  { id: 'overview',   label: 'Overview',    icon: Building2 },
  { id: 'financials', label: 'Financials',  icon: BarChart2 },
  { id: 'news',       label: 'News Wire',   icon: Newspaper },
  { id: 'actions',    label: 'Corporate Actions', icon: CalendarDays },
  { id: 'events',     label: 'Market Events', icon: Briefcase },
  { id: 'research',   label: 'AI Grounded Q&A', icon: Bot },
];

export const CompanyResearchPage: React.FC = () => {
  const { symbol }   = useParams<{ symbol: string }>();
  const navigate     = useNavigate();
  const [tab, setTab] = useState('overview');
  const [company,    setCompany]  = useState<Company | null>(null);
  const [financials, setFinancials] = useState<FinancialMetric[]>([]);
  const [news,       setNews]     = useState<NewsArticle[]>([]);
  const [actions,    setActions]  = useState<CorporateAction[]>([]);
  const [events,     setEvents]   = useState<MarketEvent[]>([]);
  const [loading,    setLoading]  = useState(true);
  const [chatQuery,  setChatQuery] = useState('');
  const [chatResp,   setChatResp] = useState<{ content: string; citations: any[] } | null>(null);
  const [chatLoad,   setChatLoad] = useState(false);

  useEffect(() => {
    if (!symbol) return;
    setLoading(true);
    api.getCompany(symbol).then(async (c) => {
      setCompany(c);
      const [fins, n, acts, evts] = await Promise.all([
        api.getCompanyFinancials(c.id),
        api.getNews({ company_id: c.id }),
        api.getCorporateActions({ company_id: c.id }),
        api.getMarketEvents({ company_id: c.id }),
      ]);
      setFinancials(fins);
      setNews(n);
      setActions(acts);
      setEvents(evts);
    }).catch(() => navigate('/discover'))
    .finally(() => setLoading(false));
  }, [symbol]);

  const revenueData = financials
    .filter((m) => m.metric_name === 'revenue')
    .sort((a, b) => a.financial_year.localeCompare(b.financial_year))
    .map((m) => ({ fy: m.financial_year, value: m.value }));

  const handleChat = async () => {
    if (!chatQuery.trim() || !company) return;
    setChatLoad(true);
    try {
      const res = await api.sendResearchChat({ company_id: company.id, query: chatQuery });
      setChatResp({ content: res.content, citations: res.citations });
    } finally {
      setChatLoad(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container py-8 space-y-6">
        <div className="skeleton h-10 w-48 rounded-xl" />
        <div className="skeleton h-44 rounded-3xl" />
        <div className="skeleton h-72 rounded-3xl" />
      </div>
    );
  }

  if (!company) return null;

  const isUp = (company.day_change_percent ?? 0) >= 0;

  return (
    <div className="page-container py-8 space-y-7">
      {/* ── BACK BUTTON ── */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-xs font-semibold transition-opacity hover:opacity-70 group"
        style={{ color: 'var(--text-3)' }}
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Equities Directory
      </button>

      {/* ── COMPANY PROFILE HEADER (APPLE LIQUID GLASS HERO) ── */}
      <GlassSurface variant="card" className="p-6 sm:p-8 rounded-3xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl font-mono shrink-0 shadow-sm"
              style={{
                background: 'var(--brand-muted)',
                color: 'var(--brand)',
                border: '1px solid var(--border)',
              }}
            >
              {company.symbol.slice(0, 3)}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-mono text-xl font-black" style={{ color: 'var(--brand)' }}>
                  {company.symbol}
                </span>
                <span className="badge badge-muted text-[10px]">{company.exchange || 'NSE'}</span>
                {company.isin && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded" style={{ background: 'var(--surface-2)', color: 'var(--text-4)' }}>
                    ISIN: {company.isin}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1" style={{ color: 'var(--text-1)', letterSpacing: '-0.02em' }}>
                {company.name}
              </h1>
              {company.sector && (
                <div className="text-xs mt-1 font-medium" style={{ color: 'var(--text-3)' }}>
                  {company.sector} {company.industry ? `· ${company.industry}` : ''}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 md:text-right">
            {company.current_price && (
              <div>
                <div className="text-3xl font-black font-tabular" style={{ color: 'var(--text-1)' }}>
                  ₹{company.current_price.toLocaleString('en-IN')}
                </div>
                {company.day_change_percent != null && (
                  <div
                    className={`badge inline-flex items-center gap-1 text-xs font-bold font-tabular mt-1 ${
                      isUp ? 'badge-pos' : 'badge-neg'
                    }`}
                  >
                    {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isUp ? '+' : ''}{company.day_change_percent}%
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <Link to="/research">
                <ANButton variant="brand" size="sm" icon={<Bot className="w-3.5 h-3.5" />}>
                  AI Dossier
                </ANButton>
              </Link>
              {company.website && (
                <a href={company.website} target="_blank" rel="noopener noreferrer">
                  <ANButton variant="glass" size="sm" icon={<Globe className="w-3.5 h-3.5" />}>
                    IR Site
                  </ANButton>
                </a>
              )}
            </div>
          </div>
        </div>
      </GlassSurface>

      {/* ── INTERACTIVE TAB NAVIGATION ── */}
      <GlassSurface variant="card" className="p-2 rounded-2xl flex gap-1.5 overflow-x-auto">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                active
                  ? 'btn-brand shadow-sm'
                  : 'hover:bg-[var(--surface-2)] text-[var(--text-3)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </GlassSurface>

      {/* ── TAB CONTENT ── */}
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <MetricCard
                label="Market Cap"
                value={company.market_cap ? `₹${(company.market_cap / 1000).toFixed(0)}K Cr` : '—'}
                delay={0.05}
              />
              <MetricCard
                label="P/E Ratio"
                value={company.pe_ratio ? `${company.pe_ratio}x` : '—'}
                delay={0.1}
              />
              <MetricCard
                label="P/B Ratio"
                value={company.pb_ratio ? `${company.pb_ratio}x` : '—'}
                delay={0.15}
              />
              <MetricCard
                label="Dividend Yield"
                value={company.dividend_yield ? `${company.dividend_yield}%` : '—'}
                delay={0.2}
              />
              <MetricCard
                label="Return on Equity"
                value={company.roe ? `${company.roe}%` : '—'}
                changeType="positive"
                delay={0.25}
              />
              <MetricCard
                label="Return on Capital (ROCE)"
                value={company.roce ? `${company.roce}%` : '—'}
                changeType="positive"
                delay={0.3}
              />
              <MetricCard
                label="52-Week High"
                value={company.week_52_high ? `₹${company.week_52_high.toLocaleString('en-IN')}` : '—'}
                delay={0.35}
              />
              <MetricCard
                label="52-Week Low"
                value={company.week_52_low ? `₹${company.week_52_low.toLocaleString('en-IN')}` : '—'}
                delay={0.4}
              />
            </div>

            {company.description && (
              <GlassSurface variant="card" className="p-6 rounded-2xl space-y-2">
                <h4 className="font-bold text-sm uppercase tracking-wider" style={{ color: 'var(--text-1)' }}>
                  Business Profile &amp; Operations
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  {company.description}
                </p>
              </GlassSurface>
            )}
          </div>
        )}

        {/* FINANCIALS TAB */}
        {tab === 'financials' && (
          <GlassSurface variant="card" className="p-6 rounded-2xl space-y-4">
            <h4 className="font-bold text-base" style={{ color: 'var(--text-1)' }}>
              Revenue Trend (INR Crores)
            </h4>
            {revenueData.length === 0 ? (
              <div className="text-sm py-16 text-center" style={{ color: 'var(--text-4)' }}>
                No audited financial data available in database.
              </div>
            ) : (
              <div className="w-full pt-2">
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1558C9" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#1558C9" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 6" stroke="var(--border)" opacity={0.6} />
                    <XAxis dataKey="fy" tick={{ fill: 'var(--text-4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: 'var(--text-4)', fontSize: 11 }} axisLine={false} tickLine={false} width={65}
                      tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v)} />
                    <Tooltip contentStyle={{ background: 'var(--surface-3)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 11 }} />
                    <Area type="monotone" dataKey="value" stroke="#1558C9" strokeWidth={2.5}
                      fill="url(#revGrad)" dot={{ fill: '#1558C9', r: 4 }} name="Revenue (₹ Cr)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </GlassSurface>
        )}

        {/* NEWS TAB */}
        {tab === 'news' && (
          <div className="space-y-3">
            {news.length === 0 ? (
              <div className="card py-16 text-center text-sm" style={{ color: 'var(--text-4)' }}>
                No news articles found for {company.name}.
              </div>
            ) : (
              news.slice(0, 10).map((item) => (
                <div key={item.id} className="glass-card p-4 transition-all hover:border-[var(--brand)]">
                  <div className="flex items-center gap-2 mb-1.5 text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>
                    <span>{new Date(item.published_at).toLocaleDateString()}</span>
                    {item.publisher && <span>· {item.publisher}</span>}
                  </div>
                  <div className="font-semibold text-sm leading-snug" style={{ color: 'var(--text-1)' }}>
                    {item.title}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* CORPORATE ACTIONS TAB */}
        {tab === 'actions' && (
          <div className="card overflow-hidden">
            <Table>
              <TableHeader style={{ background: 'var(--surface-2)' }}>
                <TableRow>
                  <TableHead className="font-bold text-[11px] uppercase tracking-wider">Type</TableHead>
                  <TableHead className="font-bold text-[11px] uppercase tracking-wider">Details</TableHead>
                  <TableHead className="font-bold text-[11px] uppercase tracking-wider">Ex-Date</TableHead>
                  <TableHead className="text-right font-bold text-[11px] uppercase tracking-wider">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {actions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="py-12 text-center text-sm" style={{ color: 'var(--text-4)' }}>
                      No corporate actions recorded.
                    </TableCell>
                  </TableRow>
                ) : (
                  actions.map((a) => (
                    <TableRow key={a.id} className="hover:bg-[var(--surface-2)]">
                      <TableCell><span className="badge badge-brand">{a.action_type}</span></TableCell>
                      <TableCell style={{ color: 'var(--text-2)' }}>{a.details}</TableCell>
                      <TableCell className="font-mono text-xs" style={{ color: 'var(--text-3)' }}>{a.ex_date || '—'}</TableCell>
                      <TableCell className="text-right"><span className="badge badge-lime">{a.status}</span></TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {/* MARKET EVENTS TAB */}
        {tab === 'events' && (
          <div className="space-y-3">
            {events.length === 0 ? (
              <div className="card py-16 text-center text-sm" style={{ color: 'var(--text-4)' }}>
                No market events on record.
              </div>
            ) : (
              events.map((ev) => (
                <div key={ev.id} className="glass-card p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-brand text-[10px]">{ev.event_type}</span>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>{ev.disclosed_date}</span>
                  </div>
                  <div className="font-bold text-sm" style={{ color: 'var(--text-1)' }}>{ev.title}</div>
                  <div className="text-xs leading-relaxed" style={{ color: 'var(--text-3)' }}>{ev.description}</div>
                  {ev.deal_value && ev.deal_value > 0 && (
                    <div className="text-sm font-black font-tabular pt-1" style={{ color: 'var(--lime)' }}>
                      ₹{ev.deal_value.toLocaleString('en-IN')} Cr
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* AI RESEARCH TAB */}
        {tab === 'research' && (
          <GlassSurface variant="card" className="p-6 rounded-2xl space-y-5">
            <div>
              <h4 className="font-bold text-base flex items-center gap-2" style={{ color: 'var(--text-1)' }}>
                <Sparkles className="w-4 h-4" style={{ color: 'var(--brand)' }} />
                Instant Grounded Q&amp;A · {company.name}
              </h4>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-4)' }}>
                Synthesized from indexed annual reports, disclosures, and filings
              </p>
            </div>

            <div className="flex gap-2.5">
              <input
                value={chatQuery}
                onChange={(e) => setChatQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                placeholder="e.g. What were the key revenue drivers and capex plans in recent quarters?"
                className="input flex-1 px-4 py-2.5 text-sm rounded-xl"
              />
              <ANButton
                variant="brand"
                size="md"
                onClick={handleChat}
                loading={chatLoad}
                icon={<Send className="w-3.5 h-3.5" />}
              >
                Inquire
              </ANButton>
            </div>

            {chatResp && (
              <div
                className="rounded-2xl p-5 text-sm space-y-4"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm" style={{ color: 'var(--text-1)' }}>
                  {chatResp.content}
                </div>
                {chatResp.citations.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-[var(--border)]">
                    <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-4)' }}>
                      Grounded Sources &amp; Excerpts
                    </div>
                    {chatResp.citations.map((c: any, i: number) => (
                      <div
                        key={i}
                        className="text-xs rounded-xl p-3"
                        style={{ background: 'var(--surface-1)', border: '1px solid var(--border)' }}
                      >
                        <span className="font-bold" style={{ color: 'var(--brand)' }}>
                          [{i + 1}] {c.document_title} {c.page_number ? `· Page ${c.page_number}` : ''}
                        </span>
                        <p className="mt-1 text-[11px] italic" style={{ color: 'var(--text-3)' }}>
                          &ldquo;{c.excerpt}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </GlassSurface>
        )}
      </motion.div>
    </div>
  );
};
