import React, { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Database, Bot, FileText, Compass, ExternalLink } from 'lucide-react';
import { LiquidNavbar } from '../navigation/LiquidNavbar';
import { GlobalSearch } from '../shared/GlobalSearch';
import { Logo } from '../brand/Logo';

export const AppLayout: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  // ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div
      className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col justify-between"
      style={{ background: 'var(--bg)', color: 'var(--text-1)' }}
    >
      <div className="w-full">
        <LiquidNavbar onSearchOpen={() => setSearchOpen(true)} />

        <motion.main
          key="main"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pb-16 w-full max-w-full overflow-x-hidden"
        >
          <Outlet />
        </motion.main>
      </div>

      {/* ── INSTITUTIONAL FINTECH FOOTER ── */}
      <footer
        className="w-full border-t pt-14 pb-10 px-4 sm:px-6 lg:px-8 mt-auto"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--surface-1)',
        }}
      >
        <div className="max-w-[1360px] mx-auto space-y-12">
          {/* Main Footer Columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {/* Brand Column (2 cols on md) */}
            <div className="col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <Logo variant="horizontal" height={26} asLink to="/" />
              </div>
              <p className="text-xs text-[var(--text-3)] leading-relaxed max-w-sm">
                AlphaNexus is an institutional financial intelligence platform unifying autonomous research agents,
                hybrid pgvector RAG, and verified corporate disclosures across Indian capital markets.
              </p>
              <div className="flex items-center gap-2 pt-2 text-xs font-mono text-[var(--text-4)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Systems Operational · pgvector v0.8.2 Online</span>
              </div>
            </div>

            {/* Column 1: Platform */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-4)] font-mono">
                Platform
              </div>
              <ul className="space-y-2 text-xs text-[var(--text-3)]">
                <li><Link to="/overview" className="hover:text-[var(--text-1)] transition-colors">Trading Desk</Link></li>
                <li><Link to="/discover" className="hover:text-[var(--text-1)] transition-colors">Securities Master</Link></li>
                <li><Link to="/analytics" className="hover:text-[var(--text-1)] transition-colors">Financial Statements</Link></li>
                <li><Link to="/forecasts" className="hover:text-[var(--text-1)] transition-colors">Scenario Modeling</Link></li>
              </ul>
            </div>

            {/* Column 2: Intelligence */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-4)] font-mono">
                Intelligence
              </div>
              <ul className="space-y-2 text-xs text-[var(--text-3)]">
                <li><Link to="/research" className="hover:text-[var(--text-1)] transition-colors">Research Agent</Link></li>
                <li><Link to="/documents" className="hover:text-[var(--text-1)] transition-colors">Document Ingestion</Link></li>
                <li><Link to="/news" className="hover:text-[var(--text-1)] transition-colors">Corporate Actions</Link></li>
                <li><Link to="/news" className="hover:text-[var(--text-1)] transition-colors">Exchange Wire</Link></li>
              </ul>
            </div>

            {/* Column 3: Trust & Governance */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-4)] font-mono">
                Governance
              </div>
              <ul className="space-y-2 text-xs text-[var(--text-3)]">
                <li><span className="text-[var(--text-4)]">NSE Verified Listings</span></li>
                <li><span className="text-[var(--text-4)]">BSE Securities Registry</span></li>
                <li><span className="text-[var(--text-4)]">Zero Hallucination Policy</span></li>
                <li><span className="text-[var(--text-4)]">Strict Citation Grounding</span></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar & Disclaimer */}
          <div className="pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--text-4)]">
            <div className="text-[11px] leading-relaxed text-center md:text-left max-w-2xl font-mono">
              Disclaimer: All data and scenario projections are for research and informational purposes only.
              AlphaNexus does not provide registered investment advice. Market prices may be delayed or illustrative.
            </div>

            <div className="flex items-center gap-4 text-[11px] shrink-0 font-mono">
              <span>&copy; {new Date().getFullYear()} AlphaNexus Inc.</span>
              <span>All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>

      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
