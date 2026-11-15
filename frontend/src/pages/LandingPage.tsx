import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight, Bot, ShieldCheck, Zap, Database, FileText,
  TrendingUp, BarChart3, Search, Sparkles, Building2, CheckCircle2,
  ExternalLink, Layers, ChevronRight, Activity, ArrowUpRight,
  SlidersHorizontal, Lock, Newspaper, Compass,
} from 'lucide-react';
import { RealisticMarketChart } from '../components/charts/RealisticMarketChart';
import { GlassSurface } from '../components/shared/GlassSurface';
import { ANButton } from '../components/shared/ANButton';
import { Logo } from '../components/brand/Logo';

export const LandingPage: React.FC = () => {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [docTab, setDocTab] = useState<'raw' | 'parsed'>('parsed');

  // Workflow steps
  const WORKFLOW_STEPS = [
    {
      step: '01',
      title: 'Company Universe Discovery',
      badge: 'NSE & BSE Equities',
      desc: 'Dynamic identification of listed entities via ISIN, ticker symbol, and corporate aliases across Indian capital markets.',
      tech: 'Universal Securities Master',
    },
    {
      step: '02',
      title: 'Regulatory Filing Ingestion',
      badge: 'Multi-Format Parser',
      desc: 'Automatic ingestion of Annual Reports, Quarterly Earnings, Investor Decks, and exchange disclosures up to 100MB.',
      tech: 'Document Intelligence Engine',
    },
    {
      step: '03',
      title: 'Hybrid pgvector RAG Indexing',
      badge: 'BAAI/bge-small-en-v1.5',
      desc: 'High-density chunking with 384-dimensional embeddings, HNSW vector search, and BM25 Reciprocal Rank Fusion.',
      tech: 'Supabase pgvector 0.8.2',
    },
    {
      step: '04',
      title: 'Dual-LLM Multi-Angle Reasoning',
      badge: 'Google Gemini & Groq',
      desc: 'Agentic orchestration analyzing financial solvency, management commentary, risk factors, and valuation multiples.',
      tech: 'LangGraph State Engine',
    },
    {
      step: '05',
      title: 'Evidence-Backed Equity Dossier',
      badge: 'Audited Citations',
      desc: 'Every thesis, projection, and metric is fact-grounded with exact page-level citations from official disclosures.',
      tech: 'Fact-Grounded Synthesis',
    },
  ];

  return (
    <div className="w-full overflow-x-hidden space-y-24 md:space-y-36 pb-20">

      {/* ── SECTION 2: HERO SECTION ───────────────────────── */}
      <section className="relative pt-6 md:pt-12 page-container">
        {/* Ambient illumination layers */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none glow-blue blur-3xl opacity-60" />
        <div className="absolute top-48 right-10 w-[450px] h-[350px] rounded-full pointer-events-none glow-indigo blur-3xl opacity-40" />

        <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Value Prop */}
          <motion.div
            className="lg:col-span-5 space-y-6 text-left"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Pill Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md glass-card">
              <span className="w-2 h-2 rounded-full bg-[var(--brand-light)] animate-pulse" />
              <span className="text-[var(--text-1)] tracking-wide">
                AI-POWERED FINANCIAL INTELLIGENCE
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]"
              style={{ color: 'var(--text-1)', letterSpacing: '-0.035em' }}
            >
              See Beyond the<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-300">
                Stock Price.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-2)] max-w-xl">
              Transform company filings, market developments and financial data into actionable
              intelligence with AI-powered research, hybrid RAG and verified financial insights.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link to="/overview">
                <ANButton
                  variant="brand"
                  size="lg"
                  className="px-6 py-3 text-sm font-bold shadow-lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconRight
                >
                  Explore Intelligence
                </ANButton>
              </Link>
              <Link to="/discover">
                <ANButton
                  variant="glass"
                  size="lg"
                  className="px-6 py-3 text-sm font-bold"
                  icon={<Compass className="w-4 h-4" />}
                >
                  Discover the Platform
                </ANButton>
              </Link>
            </div>

            {/* Compact Trust / Technology Strip */}
            <div className="pt-6 border-t border-[var(--border)]">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-4)] mb-3">
                Institutional Core Architecture:
              </div>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs font-medium text-[var(--text-3)]">
                <div className="flex items-center gap-2">
                  <Database className="w-3.5 h-3.5 text-blue-400" />
                  <span>Hybrid pgvector RAG</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bot className="w-3.5 h-3.5 text-indigo-400" />
                  <span>AI Research Agents</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Financial Sources</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>NSE &amp; BSE Intelligence</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Realistic Financial Visualization */}
          <motion.div
            className="lg:col-span-7 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Ambient halo behind chart */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-indigo-500/10 to-transparent blur-2xl -z-10 rounded-3xl" />

            <RealisticMarketChart />

            {/* Floating Supporting Data Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
              <div className="glass-card p-3 rounded-xl flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-4)] uppercase font-semibold">Market Sentiment</div>
                  <div className="text-xs font-bold text-[var(--text-1)]">Bullish Dominance (68%)</div>
                </div>
              </div>

              <div className="glass-card p-3 rounded-xl flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-4)] uppercase font-semibold">Evidence Grounding</div>
                  <div className="text-xs font-bold text-[var(--text-1)]">100% Audited Filings</div>
                </div>
              </div>

              <div className="glass-card p-3 rounded-xl col-span-2 sm:col-span-1 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-[var(--text-4)] uppercase font-semibold">Retrieval Latency</div>
                  <div className="text-xs font-bold text-[var(--text-1)]">14ms pgvector HNSW</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: PLATFORM CAPABILITIES (BENTO GRID) ── */}
      <section className="page-container space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold glass-card text-blue-400">
            <Layers className="w-3.5 h-3.5" />
            <span>INSTITUTIONAL SUITE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--text-1)]">
            One Platform. Deeper Financial Intelligence.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-3)] leading-relaxed">
            Eliminate manual disclosure hunting. AlphaNexus brings together multi-agent research,
            vector semantic search, and quantitative modeling in one unified workspace.
          </p>
        </div>

        {/* Bento Grid Composition */}
        <div className="grid md:grid-cols-3 gap-5">
          {/* Bento Card 1: AI Research Agent (Large 2-col) */}
          <div className="md:col-span-2 bento-card p-7 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-1)]">
                Autonomous AI Financial Research Agent
              </h3>
              <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-lg">
                Ask intricate inquiries across balance sheets, competitive positioning, and capex cycles.
                The agent iterates over tools, checks filings, and synthesizes evidence-backed theses with zero hallucination.
              </p>
            </div>

            {/* Interactive Preview Element */}
            <div className="mt-6 p-4 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--text-4)]">
                <span>QUERY: Reliance Industries Jamnagar SECI Storage</span>
                <span className="text-emerald-400">Status: Verified</span>
              </div>
              <div className="p-3 rounded-lg bg-[var(--surface-1)] text-xs text-[var(--text-2)] leading-relaxed">
                &ldquo;SECI 10 GWh battery storage tender win validates commercial rollout of Jamnagar new energy giga-factories with anticipated 160 bps EBITDA accretive yield by FY26.&rdquo;
              </div>
            </div>
          </div>

          {/* Bento Card 2: Document Ingestion */}
          <div className="bento-card p-7 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-1)]">
                Intelligent Document Parsing
              </h3>
              <p className="text-sm text-[var(--text-2)] leading-relaxed">
                Drag-and-drop 100+ page annual reports. The parser extracts financial tables, determines ISIN, verifies corporate relevance, and indexes text segments.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between p-3.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-xs">
              <span className="font-mono text-[var(--text-3)]">Supported: PDF, XLSX, DOCX</span>
              <span className="badge badge-lime">Auto-Entity</span>
            </div>
          </div>

          {/* Bento Card 3: Hybrid RAG Retrieval */}
          <div className="bento-card p-7 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-1)]">
                Hybrid RRF Vector Retrieval
              </h3>
              <p className="text-sm text-[var(--text-2)] leading-relaxed">
                Combines BAAI/bge-small 384-dimension semantic search with BM25 keyword matching via Reciprocal Rank Fusion on Supabase PostgreSQL pgvector.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-mono text-[var(--text-3)]">
              <span className="px-2 py-1 rounded bg-[var(--surface-2)]">Dense Vectors</span>
              <span>+</span>
              <span className="px-2 py-1 rounded bg-[var(--surface-2)]">BM25 Sparse</span>
              <span>=</span>
              <span className="text-blue-400 font-bold">RRF 60</span>
            </div>
          </div>

          {/* Bento Card 4: Multi-Scenario Forecasts (Large 2-col) */}
          <div className="md:col-span-2 bento-card p-7 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-1)]">
                Quantitative Scenario Projections (Bull, Base, Bear)
              </h3>
              <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-lg">
                Multi-year financial forecasting based strictly on historical audited disclosure regressions.
                Inspect 3-year confidence bands for Revenue, EBITDA, PAT, and EPS with transparent error metrics.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <div className="text-[10px] text-emerald-400 uppercase font-mono font-bold">Bullish Horizon</div>
                <div className="text-base font-black font-tabular text-[var(--text-1)] mt-1">+14.2% YoY</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <div className="text-[10px] text-blue-400 uppercase font-mono font-bold">Base Horizon</div>
                <div className="text-base font-black font-tabular text-[var(--text-1)] mt-1">+9.8% YoY</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                <div className="text-[10px] text-rose-400 uppercase font-mono font-bold">Bearish Horizon</div>
                <div className="text-base font-black font-tabular text-[var(--text-1)] mt-1">+4.1% YoY</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: HOW ALPHANEXUS WORKS (WORKFLOW PIPELINE) ── */}
      <section className="page-container space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold glass-card text-emerald-400">
            <Activity className="w-3.5 h-3.5" />
            <span>END-TO-END PIPELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--text-1)]">
            How AlphaNexus Works
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-3)] leading-relaxed">
            From raw regulatory filings to structured, cross-checked analytical intelligence in seconds.
          </p>
        </div>

        {/* Connected Interactive Steps */}
        <div className="grid lg:grid-cols-5 gap-3">
          {WORKFLOW_STEPS.map((step, idx) => {
            const active = activeWorkflowStep === idx;
            return (
              <div
                key={step.step}
                onClick={() => setActiveWorkflowStep(idx)}
                className={`p-5 rounded-2xl cursor-pointer transition-all ${
                  active
                    ? 'glass-card border-[var(--brand)] shadow-lg'
                    : 'card hover:bg-[var(--surface-2)]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-mono text-sm font-black ${active ? 'text-blue-400' : 'text-[var(--text-4)]'}`}>
                    {step.step}
                  </span>
                  <span className="badge badge-muted text-[10px]">{step.badge}</span>
                </div>
                <h4 className="font-bold text-sm text-[var(--text-1)] mb-2 leading-snug">
                  {step.title}
                </h4>
                <p className="text-xs text-[var(--text-3)] leading-relaxed">
                  {step.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-[var(--border)] text-[10px] font-mono text-[var(--text-4)]">
                  {step.tech}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 5: AI RESEARCH AGENT SHOWCASE ─────────── */}
      <section className="page-container">
        <GlassSurface variant="card" className="p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="badge badge-brand text-xs font-mono mb-2">RESEARCH AGENT PREVIEW</div>
              <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-1)] tracking-tight">
                Live Evidence-Grounded Research Preview
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-3)] mt-1">
                Real-time multi-angle agent execution on verified Indian corporate filings.
              </p>
            </div>
            <Link to="/research">
              <ANButton variant="brand" size="sm" icon={<ArrowUpRight className="w-4 h-4" />} iconRight>
                Open Research Terminal
              </ANButton>
            </Link>
          </div>

          {/* Interactive Agent UI Mockup */}
          <div className="rounded-2xl bg-[var(--surface-1)] border border-[var(--border)] overflow-hidden">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[var(--surface-2)] border-b border-[var(--border)] text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-[var(--text-3)]">session_019a8 · Mode: Deep Intelligence</span>
              </div>
              <span className="text-emerald-400 font-bold">Dual-LLM Consensus: 100%</span>
            </div>

            {/* Prompt & Agent Execution */}
            <div className="p-6 space-y-6">
              {/* User Prompt */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-xs shrink-0">
                  U
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--text-3)]">Analyst Question</div>
                  <div className="text-sm font-semibold text-[var(--text-1)] mt-0.5">
                    &ldquo;Evaluate TCS FY24 operating margin resilience against wage hikes and subcontractor rationalization.&rdquo;
                  </div>
                </div>
              </div>

              {/* Agent Steps */}
              <div className="pl-10 space-y-2 font-mono text-xs text-[var(--text-3)]">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>[1/3] Discovered TCS FY24 Annual Report &amp; Investor Call Transcripts</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>[2/3] Retrieved 8 chunks via pgvector RRF (Score: 0.942)</span>
                </div>
                <div className="flex items-center gap-2 text-blue-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>[3/3] Cross-validated margins: 24.6% (+50 bps YoY)</span>
                </div>
              </div>

              {/* Agent Answer with Citations */}
              <div className="p-4 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-400">
                  <Bot className="w-4 h-4" />
                  <span>Synthesized Analytical Dossier</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-1)]">
                  TCS demonstrated notable margin resilience in FY24, expanding operating margins to <strong>24.6% (+50 bps YoY)</strong>.
                  This was achieved despite wage inflation headwinds through aggressive subcontractor rationalization
                  (reducing third-party contractor expenses by 140 bps) and operational pyramid optimization.
                </p>

                {/* Grounded Sources */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border)]">
                  <span className="text-[11px] font-mono text-[var(--text-4)]">Citations:</span>
                  <span className="badge badge-brand text-[10px]">TCS_AR_FY24.pdf · Page 42</span>
                  <span className="badge badge-brand text-[10px]">TCS_Q4_Earnings_Call.pdf · Page 8</span>
                </div>
              </div>
            </div>
          </div>
        </GlassSurface>
      </section>

      {/* ── SECTION 6: DOCUMENT INTELLIGENCE SHOWCASE ─────── */}
      <section className="page-container space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold glass-card text-indigo-400">
            <FileText className="w-3.5 h-3.5" />
            <span>INTELLIGENT PARSER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--text-1)]">
            Transform Unstructured Filings into Actionable Data
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-3)] leading-relaxed">
            See the instant transformation from a dense 180-page disclosure to structured financial entities.
          </p>
        </div>

        {/* Before / After Interactive Tabs */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Before: Raw Filing */}
          <div className="card p-6 rounded-2xl space-y-4 border-dashed">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-4)]">Input Raw Filing</span>
              <span className="badge badge-muted">PDF · 184 Pages</span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface-2)] space-y-2 opacity-75 font-mono text-xs text-[var(--text-4)]">
              <div>SECTION III — FINANCIAL STATEMENTS</div>
              <div>Notes to the standalone financial statement for the year ended March 31, 2024...</div>
              <div>Audited revenue from operations stood at ₹2,40,893 Crores compared to ₹2,25,458...</div>
              <div>(Amounts in INR Crores unless otherwise stated)</div>
              <div>... [180+ pages of unstructured dense disclosures] ...</div>
            </div>
          </div>

          {/* After: Structured Intelligence */}
          <div className="glass-card p-6 rounded-2xl space-y-4 border-[var(--brand)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">AlphaNexus Extracted Intelligence</span>
              <span className="badge badge-lime">Verified Entities</span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--surface-2)]">
                <span className="text-[var(--text-3)]">Identified Entity:</span>
                <span className="font-bold text-[var(--text-1)]">Reliance Industries Limited</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--surface-2)]">
                <span className="text-[var(--text-3)]">ISIN &amp; Symbol:</span>
                <span className="font-mono font-bold text-blue-400">INE002A01018 · RELIANCE</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--surface-2)]">
                <span className="text-[var(--text-3)]">Financial Year &amp; Type:</span>
                <span className="font-bold text-[var(--text-1)]">FY2023-24 · Audited Annual Report</span>
              </div>
              <div className="flex justify-between p-2.5 rounded-lg bg-[var(--surface-2)]">
                <span className="text-[var(--text-3)]">pgvector Chunks Generated:</span>
                <span className="font-mono font-bold text-emerald-400">312 Embedded Chunks (100% Indexed)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7 & 8: TRUST & DATA TRANSPARENCY ───────── */}
      <section className="page-container">
        <div className="p-8 sm:p-12 rounded-3xl glass-card text-center max-w-3xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-black text-[var(--text-1)] tracking-tight">
            Built for Institutional Trust &amp; Fact-Grounding
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-2)] leading-relaxed">
            Financial decision-making requires absolute accuracy. AlphaNexus enforces strict citation grounding,
            transparent statistical models, and deterministic verification against official NSE &amp; BSE filings.
            No speculative predictions. No unreferenced assertions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-mono text-[var(--text-3)]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> NSE Official Listings
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> BSE Official Security Master
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Audited Corporate Disclosures
            </span>
          </div>
        </div>
      </section>

      {/* ── SECTION 9: FINAL HIGH-IMPACT CTA ──────────────── */}
      <section className="page-container">
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-16 text-center space-y-8 glass-card border-[var(--brand)]">
          <div className="absolute inset-0 glow-blue opacity-30 pointer-events-none" />

          <div className="relative max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--text-1)]">
              Make Every Financial Decision More Informed.
            </h2>
            <p className="text-base text-[var(--text-2)] leading-relaxed">
              Explore company intelligence, verify financial evidence and uncover insights beyond the stock price.
            </p>
          </div>

          <div className="relative flex flex-wrap items-center justify-center gap-4">
            <Link to="/overview">
              <ANButton variant="brand" size="lg" className="px-8 py-3 text-sm font-bold shadow-xl">
                Explore Intelligence Now
              </ANButton>
            </Link>
            <Link to="/discover">
              <ANButton variant="glass" size="lg" className="px-8 py-3 text-sm font-bold">
                Browse Companies
              </ANButton>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
