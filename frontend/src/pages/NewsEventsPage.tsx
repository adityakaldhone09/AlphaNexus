import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Newspaper, ExternalLink, TrendingUp, TrendingDown, Minus, Calendar, Zap, Filter } from 'lucide-react';
import { GlassSurface } from '../components/shared/GlassSurface';
import { StatusBadge } from '../components/shared/StatusBadge';
import { ANButton } from '../components/shared/ANButton';
import { api } from '../services/api';
import type { NewsArticle, MarketEvent } from '../types';

const SentimentBadge: React.FC<{ sentiment: string }> = ({ sentiment }) => {
  if (sentiment === 'Positive') {
    return (
      <span className="badge badge-pos inline-flex items-center gap-1 text-[10px]">
        <TrendingUp className="w-2.5 h-2.5" /> Positive
      </span>
    );
  }
  if (sentiment === 'Negative') {
    return (
      <span className="badge badge-neg inline-flex items-center gap-1 text-[10px]">
        <TrendingDown className="w-2.5 h-2.5" /> Negative
      </span>
    );
  }
  return (
    <span className="badge badge-muted inline-flex items-center gap-1 text-[10px]">
      <Minus className="w-2.5 h-2.5" /> Neutral
    </span>
  );
};

export const NewsEventsPage: React.FC = () => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [events, setEvents] = useState<MarketEvent[]>([]);
  const [tab, setTab] = useState<'news' | 'events'>('news');
  const [loading, setLoading] = useState(true);
  const [sentiment, setSentiment] = useState('All');

  useEffect(() => {
    Promise.all([api.getNews(), api.getMarketEvents()])
      .then(([n, e]) => {
        setNews(n);
        setEvents(e);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredNews =
    sentiment === 'All' ? news : news.filter((n) => n.sentiment_label === sentiment);

  return (
    <div className="page-container py-8 space-y-8">
      {/* ── HEADER ── */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-1">
        <div
          className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md"
          style={{ background: 'var(--brand-muted)', color: 'var(--brand)', border: '1px solid var(--border)' }}
        >
          <Newspaper className="w-3.5 h-3.5" />
          <span>Real-Time Market Disclosures &amp; Wire</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight" style={{ color: 'var(--text-1)', letterSpacing: '-0.02em' }}>
          News &amp; <span style={{ color: 'var(--brand)' }}>Events</span>
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>
          Regulatory filings, board meeting outcomes, M&amp;A transactions, and parsed sentiment signals.
        </p>
      </motion.div>

      {/* ── NAVIGATION TABS & FILTERS (LIQUID GLASS TOOLBAR) ── */}
      <GlassSurface variant="card" className="p-4 sm:p-5 rounded-2xl flex flex-wrap gap-4 items-center justify-between">
        {/* Primary View Toggle */}
        <div className="flex gap-2">
          {(['news', 'events'] as const).map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all capitalize ${
                  active
                    ? 'btn-brand shadow-sm'
                    : 'hover:bg-[var(--surface-2)] text-[var(--text-3)]'
                }`}
                style={!active ? { border: '1px solid var(--border)' } : undefined}
              >
                {t === 'news' ? `Market Wire (${news.length})` : `Corporate Events (${events.length})`}
              </button>
            );
          })}
        </div>

        {/* Sentiment Filter Pills (When on News tab) */}
        {tab === 'news' && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-semibold uppercase tracking-wider mr-1" style={{ color: 'var(--text-4)' }}>
              Sentiment:
            </span>
            {['All', 'Positive', 'Negative', 'Neutral'].map((s) => {
              const active = sentiment === s;
              return (
                <button
                  key={s}
                  onClick={() => setSentiment(s)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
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
        )}
      </GlassSurface>

      {/* ── NEWS STREAM ── */}
      {tab === 'news' && (
        <div className="space-y-3.5">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="card p-5 space-y-3 rounded-2xl">
                <div className="skeleton h-4 w-32 rounded" />
                <div className="skeleton h-4 w-3/4 rounded" />
                <div className="skeleton h-3 w-full rounded" />
              </div>
            ))
          ) : filteredNews.length === 0 ? (
            <div className="text-center py-20 text-sm" style={{ color: 'var(--text-4)' }}>
              No articles found matching the current sentiment filter.
            </div>
          ) : (
            filteredNews.map((item, i) => (
              <motion.div
                key={item.id}
                className="glass-card p-5 group flex items-start justify-between gap-4 relative overflow-hidden transition-all hover:border-[var(--brand)]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <SentimentBadge sentiment={item.sentiment_label} />
                    <span className="badge badge-brand text-[10px]">{item.category || 'Market'}</span>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>
                      {new Date(item.published_at).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    {item.publisher && (
                      <span className="text-[10px] font-medium" style={{ color: 'var(--text-3)' }}>
                        · {item.publisher}
                      </span>
                    )}
                  </div>

                  <h3
                    className="font-bold text-sm leading-snug group-hover:text-[var(--brand)] transition-colors"
                    style={{ color: 'var(--text-1)' }}
                  >
                    {item.title}
                  </h3>

                  {item.ai_summary && (
                    <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-3)' }}>
                      {item.ai_summary}
                    </p>
                  )}
                </div>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 p-2 rounded-xl transition-all hover:bg-[var(--surface-2)] text-[var(--text-4)] hover:text-[var(--text-1)]"
                    title="Open original disclosure source"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            ))
          )}
        </div>
      )}

      {/* ── CORPORATE EVENTS STREAM ── */}
      {tab === 'events' && (
        <div className="space-y-3.5">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card p-5 space-y-3 rounded-2xl">
                <div className="skeleton h-4 w-28 rounded" />
                <div className="skeleton h-4 w-2/3 rounded" />
                <div className="skeleton h-3 w-full rounded" />
              </div>
            ))
          ) : events.length === 0 ? (
            <div className="text-center py-20 text-sm" style={{ color: 'var(--text-4)' }}>
              No corporate actions or market events recorded.
            </div>
          ) : (
            events.map((ev, i) => (
              <motion.div
                key={ev.id}
                className="glass-card p-5 group flex flex-col sm:flex-row items-start justify-between gap-4 relative overflow-hidden transition-all hover:border-[var(--brand)]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="badge badge-brand text-[10px] font-bold">{ev.event_type}</span>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>
                      {new Date(ev.disclosed_date).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm leading-snug" style={{ color: 'var(--text-1)' }}>
                    {ev.title}
                  </h3>

                  <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-3)' }}>
                    {ev.description}
                  </p>

                  {ev.strategic_implications && (
                    <div
                      className="text-xs p-2.5 rounded-xl flex items-center gap-2"
                      style={{ background: 'var(--surface-2)', color: 'var(--brand)' }}
                    >
                      <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--lime)' }} />
                      <span className="font-medium truncate">Strategic Implication: {ev.strategic_implications}</span>
                    </div>
                  )}
                </div>

                {ev.deal_value && ev.deal_value > 0 && (
                  <div className="shrink-0 sm:text-right pt-2 sm:pt-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-4)' }}>
                      Deal Value
                    </div>
                    <div className="text-base font-black font-tabular" style={{ color: 'var(--lime)' }}>
                      ₹{ev.deal_value.toLocaleString('en-IN')} Cr
                    </div>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
