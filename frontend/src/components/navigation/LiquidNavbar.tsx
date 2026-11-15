import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Compass,
  Bot,
  FileText,
  BarChart2,
  Newspaper,
  TrendingUp,
  Search,
  Sun,
  Moon,
  Bell,
  Menu,
  Settings,
  Bookmark,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  ChevronDown,
  ArrowRight,
  Terminal,
} from 'lucide-react';
import { useThemeStore } from '../../stores/themeStore';
import { NavigationIndicator } from './NavigationIndicator';
import { MobileNavigation, MobileNavItem } from './MobileNavigation';
import { Logo } from '../brand/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const NAV_ITEMS: MobileNavItem[] = [
  { path: '/overview',  label: 'Overview',      icon: LayoutDashboard },
  { path: '/discover',  label: 'Discover',      icon: Compass },
  { path: '/research',  label: 'Research',      icon: Bot },
  { path: '/documents', label: 'Documents',     icon: FileText },
  { path: '/analytics', label: 'Analytics',     icon: BarChart2 },
  { path: '/news',      label: 'News & Events', icon: Newspaper },
  { path: '/forecasts', label: 'Forecasts',     icon: TrendingUp },
];

/**
 * Deterministically resolves the active navigation path for top-level
 * and nested routes, guaranteeing that exactly one navigation item is active.
 */
export const getActiveNavPath = (pathname: string): string => {
  if (pathname === '/overview') return '/overview';
  if (pathname === '/' || pathname === '/landing') return '/';
  if (pathname.startsWith('/discover') || pathname.startsWith('/explore') || pathname.startsWith('/company')) {
    return '/discover';
  }
  if (pathname.startsWith('/research') || pathname.startsWith('/reports')) {
    return '/research';
  }
  if (pathname.startsWith('/documents')) {
    return '/documents';
  }
  if (pathname.startsWith('/analytics') || pathname.startsWith('/financials') || pathname.startsWith('/compare')) {
    return '/analytics';
  }
  if (pathname.startsWith('/news') || pathname.startsWith('/corporate-actions') || pathname.startsWith('/market-events')) {
    return '/news';
  }
  if (pathname.startsWith('/forecasts')) {
    return '/forecasts';
  }
  return '';
};

interface LiquidNavbarProps {
  onSearchOpen: () => void;
}

export const LiquidNavbar: React.FC<LiquidNavbarProps> = ({ onSearchOpen }) => {
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(2);

  const isLandingPage = location.pathname === '/' || location.pathname === '/landing';
  const activePath = getActiveNavPath(location.pathname);

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          1. DESKTOP / TABLET HORIZONTAL NAVBAR (>= 1024px)
          ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full px-3 xl:px-4 pt-3 pb-2 hidden lg:block">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass-navbar rounded-2xl mx-auto w-full max-w-[1380px] px-3.5 xl:px-4 relative"
        >
          {/* Specular top light streak */}
          <div
            className="absolute inset-x-6 top-0 h-[1px] pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--glass-highlight) 30%, var(--glass-highlight) 70%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          <div className="flex items-center justify-between h-14 w-full">
            {/* ── LEFT: Logo & Brand Identity ── */}
            <div className="flex items-center shrink-0 mr-1 xl:mr-2">
              <Logo
                variant="horizontal"
                height={28}
                asLink
                to="/"
                showDescriptor
                descriptorText="Financial Intelligence"
              />
            </div>

            {/* ── CENTER: Navigation Links ── */}
            <nav
              className="flex items-center justify-center gap-0.5 xl:gap-1.5 shrink-0"
              aria-label="Main Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePath === item.path;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="relative flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-xl text-[11px] xl:text-xs font-semibold transition-colors duration-150 select-none whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:outline-none group"
                    style={{
                      color: isActive ? 'var(--text-1)' : 'var(--text-2)',
                    }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {/* Active Sliding Frosted Pill & Lime Dot */}
                    {isActive && (
                      <NavigationIndicator layoutId="desktop-liquid-nav-active" showDot={true} />
                    )}

                    {/* Non-active Hover Highlight */}
                    {!isActive && (
                      <span className="absolute inset-0 rounded-xl hover:bg-[var(--surface-2)]/60 transition-colors pointer-events-none" />
                    )}

                    {/* Content */}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon
                        className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110"
                        style={{
                          color: isActive ? 'var(--brand)' : 'var(--text-3)',
                        }}
                      />
                      <span>{item.label}</span>
                    </span>
                  </NavLink>
                );
              })}
            </nav>

            {/* ── RIGHT: Launch Terminal CTA, Search, Theme Toggle, Profile ── */}
            <div className="flex items-center gap-1.5 xl:gap-2.5 shrink-0 ml-1 xl:ml-2">
              {/* If on Landing Page, show Launch Terminal CTA */}
              {isLandingPage ? (
                <Link to="/overview">
                  <button
                    type="button"
                    className="btn-brand px-3.5 py-1.5 text-xs flex items-center gap-1.5 shadow-md font-bold cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Launch Terminal</span>
                  </button>
                </Link>
              ) : null}

              {/* Search Trigger */}
              <button
                onClick={onSearchOpen}
                className="flex items-center gap-2 px-2.5 xl:px-3 py-1.5 rounded-xl text-xs transition-all duration-150 group hover:border-[var(--border-brand)] focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:outline-none cursor-pointer"
                style={{
                  background: 'var(--surface-2)',
                  color: 'var(--text-3)',
                  border: '1px solid var(--border)',
                }}
                aria-label="Search Indian Equities (⌘K)"
                title="Search Indian Equities (⌘K)"
              >
                <Search className="w-3.5 h-3.5 transition-colors group-hover:text-[var(--brand)]" />
                <span className="hidden xl:inline group-hover:text-[var(--text-2)] font-medium">Search</span>
                <kbd
                  className="hidden 2xl:inline-block text-[10px] px-1.5 py-0.5 rounded font-mono transition-colors"
                  style={{
                    background: 'var(--surface-3)',
                    color: 'var(--text-4)',
                    border: '1px solid var(--border)',
                  }}
                >
                  ⌘K
                </kbd>
              </button>

              {/* Theme Toggle */}
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={toggleTheme}
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-2)] focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:outline-none cursor-pointer"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -45, opacity: 0, scale: 0.8 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 45, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Sun className="w-4 h-4 text-amber-400" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 45, opacity: 0, scale: 0.8 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -45, opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center"
                    >
                      <Moon className="w-4 h-4 text-[var(--brand)]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Notifications Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="relative w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-[var(--surface-2)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:outline-none cursor-pointer"
                    aria-label={`View notifications (${unreadNotifications} unread)`}
                    title="Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    {unreadNotifications > 0 && (
                      <span
                        className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full pointer-events-none"
                        style={{ background: 'var(--lime)', boxShadow: '0 0 6px var(--lime)' }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 p-2">
                  <div className="flex items-center justify-between px-2 py-1.5 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-4)]">Market Alerts</span>
                    <span className="badge badge-brand text-[10px]">Live RAG</span>
                  </div>
                  <DropdownMenuItem className="cursor-pointer flex flex-col items-start gap-1 p-2 rounded-lg">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-1)]">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>Reliance Q3 Results Filed</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-3)] line-clamp-1">
                      Jamnagar capex deployment report indexed in pgvector.
                    </p>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer flex flex-col items-start gap-1 p-2 rounded-lg">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-1)]">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span>TCS Dividend Ex-Date Approaching</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-3)] line-clamp-1">
                      Interim dividend ₹28.00 per share announced.
                    </p>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Profile Avatar Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="flex items-center gap-1.5 pl-1 pr-1.5 py-1 rounded-xl hover:bg-[var(--surface-2)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:outline-none cursor-pointer"
                    aria-label="User Profile Menu"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-mono font-black text-xs"
                      style={{
                        background: 'linear-gradient(135deg, var(--brand) 0%, var(--indigo) 100%)',
                        color: '#FFFFFF',
                        boxShadow: '0 2px 8px rgba(37, 99, 235, 0.4)',
                      }}
                    >
                      AN
                    </div>
                    <ChevronDown className="w-3 h-3 text-[var(--text-4)]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 p-1.5">
                  <DropdownMenuLabel className="font-normal p-2">
                    <div className="flex flex-col space-y-1">
                      <p className="text-xs font-bold text-[var(--text-1)] leading-none">Institutional Trader</p>
                      <p className="text-[10px] text-[var(--text-4)] leading-none font-mono">tier: PRO_DESK</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/overview" className="cursor-pointer flex items-center gap-2 text-xs">
                      <LayoutDashboard className="w-3.5 h-3.5 text-blue-400" />
                      <span>Trading Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/documents" className="cursor-pointer flex items-center gap-2 text-xs">
                      <FileText className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Document Ingestion</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings" className="cursor-pointer flex items-center gap-2 text-xs">
                      <Settings className="w-3.5 h-3.5 text-[var(--text-3)]" />
                      <span>Preferences &amp; Keys</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </motion.div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. MOBILE TOP BAR (< 1024px)
          ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full px-3 pt-2 pb-1 lg:hidden">
        <div className="glass-navbar rounded-xl px-3.5 py-2 flex items-center justify-between">
          <Logo
            variant="horizontal"
            height={24}
            asLink
            to="/"
            showDescriptor
            descriptorText="AI"
          />

          <div className="flex items-center gap-2">
            {isLandingPage ? (
              <Link to="/overview">
                <button
                  type="button"
                  className="btn-brand px-2.5 py-1 text-[11px] font-bold"
                >
                  Terminal
                </button>
              </Link>
            ) : null}

            <button
              onClick={onSearchOpen}
              className="p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text-1)]"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text-1)]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded-lg text-[var(--text-3)] hover:text-[var(--text-1)]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
        activePath={activePath}
        onSearchOpen={onSearchOpen}
      />
    </>
  );
};
