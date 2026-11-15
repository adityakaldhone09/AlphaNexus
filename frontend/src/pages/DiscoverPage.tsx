import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Search, Building2, TrendingUp, TrendingDown,
  ArrowUpRight, Filter, Sparkles, SlidersHorizontal,
} from 'lucide-react';
import { GlassSurface } from '../components/shared/GlassSurface';
import { ANButton } from '../components/shared/ANButton';
import { UniversalCompanySelector } from '../components/shared/UniversalCompanySelector';
import { api } from '../services/api';
import type { Company } from '../types';

const EXCHANGES = ['All Exchanges', 'NSE', 'BSE'];
const SECTORS = [
  'All Sectors',
  'Information Technology',
  'Banking & Financial Services',
  'Energy & Conglomerate',
  'Automotive',
  'Infrastructure & Capital Goods',
];

export const DiscoverPage: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filtered,  setFiltered]  = useState<Company[]>([]);
  const [query,     setQuery]     = useState('');
  const [exchange,  setExchange]  = useState('All Exchanges');
  const [sector,    setSector]    = useState('All Sectors');
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    api.getCompanies()
      .then((d) => {
        setCompanies(d);
        setFiltered(d);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let res = [...companies];
    if (query) {
      const q = query.toLowerCase();
      res = res.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q) ||
        (c.sector && c.sector.toLowerCase().includes(q))
      );
    }
    if (exchange !== 'All Exchanges') res = res.filter((c) => c.exchange === exchange);
    if (sector   !== 'All Sectors')   res = res.filter((c) => c.sector   === sector);
    setFiltered(res);
  }, [query, exchange, sector, companies]);

  return (
    <div className="page-container py-8 space-y-8">
      {/* ── HEADER ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
            style={{ background: 'var(--brand-muted)', color: 'var(--brand)', border: '1px solid var(--border)' }}>
            <Building2 className="w-3.5 h-3.5" />
            <span>Universal Securities Master</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--text-1)', letterSpacing: '-0.02em' }}>
            Discover <span style={{ color: 'var(--brand)' }}>Companies</span>
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>
            Explore NSE and BSE listed equities with real-time analytics and fundamental metrics.
          </p>
        </div>

        {/* Global Quick Selector Dropdown */}
        <div className="w-full md:w-80">
          <UniversalCompanySelector
            placeholder="Quick search any company..."
            onSelect={(comp) => {
              window.location.href = `/company/${comp.symbol}`;
            }}
          />
        </div>
      </motion.div>

      {/* ── FILTER & SEARCH TOOLBAR (LIQUID GLASS SURFACE) ── */}
      <GlassSurface variant="card" className="p-4 sm:p-5 rounded-2xl space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Instant Search Bar */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-4)' }} />
            <input
              type="text"
              className="input w-full pl-10 pr-4 py-2.5 text-sm rounded-xl"
              placeholder="Search by company name, ticker symbol, or sector..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Exchange Filter */}
          <div className="relative">
            <select
              value={exchange}
              onChange={(e) => setExchange(e.target.value)}
              className="input px-3.5 py-2.5 text-sm rounded-xl cursor-pointer"
              style={{ minWidth: 140 }}
            >
              {EXCHANGES.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </div>

          {/* Sector Filter */}
          <div className="relative">
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="input px-3.5 py-2.5 text-sm rounded-xl cursor-pointer"
              style={{ minWidth: 200 }}
            >
              {SECTORS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Sector Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[var(--border)] text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider mr-1" style={{ color: 'var(--text-4)' }}>
            Filter Sector:
          </span>
          {SECTORS.map((s) => {
            const active = sector === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSector(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? 'btn-brand font-bold'
                    : 'hover:bg-[var(--surface-2)] text-[var(--text-3)]'
                }`}
                style={!active ? { border: '1px solid var(--border)' } : undefined}
              >
                {s}
              </button>
            );
          })}
        </div>
      </GlassSurface>

      {/* ── RESULTS COUNT ── */}
      <div className="flex items-center justify-between text-xs" style={{ color: 'var(--text-4)' }}>
        <div>
          Showing <span className="font-bold text-[var(--text-1)]">{filtered.length}</span> listed {filtered.length === 1 ? 'company' : 'companies'}
        </div>
        <div className="font-mono text-[11px]">
          Exchange universe: NSE &amp; BSE
        </div>
      </div>

      {/* ── COMPANY CARDS GRID ── */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card p-6 space-y-4">
                <div className="skeleton h-5 w-24 rounded" />
                <div className="skeleton h-3 w-44 rounded" />
                <div className="grid grid-cols-3 gap-2">
                  <div className="skeleton h-12 rounded" />
                  <div className="skeleton h-12 rounded" />
                  <div className="skeleton h-12 rounded" />
                </div>
                <div className="skeleton h-8 w-full rounded" />
              </div>
            ))
          : filtered.map((c, i) => {
              const isUp = (c.day_change_percent ?? 0) >= 0;
              return (
                <motion.div
                  key={c.id}
                  className="glass-card p-6 group flex flex-col justify-between hover:border-[var(--brand)] transition-all relative overflow-hidden"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <div>
                    {/* Header: Symbol & Day Change */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-black font-mono" style={{ color: 'var(--brand)' }}>
                            {c.symbol}
                          </span>
                          <span className="badge badge-muted text-[10px]">{c.exchange || 'NSE'}</span>
                        </div>
                        <div className="text-xs font-semibold mt-1 leading-snug line-clamp-1" style={{ color: 'var(--text-1)' }}>
                          {c.name}
                        </div>
                      </div>

                      {c.day_change_percent != null && (
                        <span
                          className={`badge inline-flex items-center gap-1 ${
                            isUp ? 'badge-pos' : 'badge-neg'
                          }`}
                        >
                          {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {Math.abs(c.day_change_percent)}%
                        </span>
                      )}
                    </div>

                    {/* Sector Subtitle */}
                    {c.sector && (
                      <div className="text-[11px] mb-4 truncate font-medium" style={{ color: 'var(--text-3)' }}>
                        {c.sector}
                      </div>
                    )}

                    {/* Financial Metrics 3-Col Bar */}
                    <div className="grid grid-cols-3 gap-2 text-center mb-5">
                      {[
                        { label: 'LTP', value: c.current_price ? `₹${c.current_price.toLocaleString('en-IN')}` : '—' },
                        { label: 'P/E', value: c.pe_ratio != null ? c.pe_ratio : '—' },
                        { label: 'ROE', value: c.roe != null ? `${c.roe}%` : '—' },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl p-2.5 transition-colors"
                          style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                        >
                          <div className="text-xs font-black font-tabular" style={{ color: 'var(--text-1)' }}>
                            {m.value}
                          </div>
                          <div className="text-[9px] uppercase tracking-wider font-semibold mt-0.5" style={{ color: 'var(--text-4)' }}>
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-[var(--border)]">
                    <Link to={`/company/${c.symbol}`} className="block">
                      <ANButton
                        variant="glass"
                        size="sm"
                        className="w-full justify-center group-hover:btn-brand transition-all"
                        icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                        iconRight
                      >
                        Institutional Research
                      </ANButton>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
      </div>
    </div>
  );
};
