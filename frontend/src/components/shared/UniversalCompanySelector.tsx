import React, { useState, useEffect, useRef } from 'react';
import { Search, Building2, Check, ChevronDown, Sparkles, X, Loader2 } from 'lucide-react';
import { useCompanyStore } from '../../stores/companyStore';
import { api } from '../../services/api';
import { Company } from '../../types';

interface UniversalCompanySelectorProps {
  onSelect?: (company: Company) => void;
  className?: string;
  placeholder?: string;
  showDetails?: boolean;
}

export const UniversalCompanySelector: React.FC<UniversalCompanySelectorProps> = ({
  onSelect,
  className = '',
  placeholder = 'Search Indian Equities (e.g. RELIANCE, TCS, HDFCBANK, INFY)...',
  showDetails = true,
}) => {
  const { selectedCompany, setSelectedCompany } = useCompanyStore();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch initial top companies when opening if query is empty
  useEffect(() => {
    if (isOpen && !query.trim()) {
      setIsLoading(true);
      api.getCompanies({ limit: 8 } as any)
        .then((comps) => setResults(comps))
        .catch(() => {})
        .finally(() => setIsLoading(false));
    }
  }, [isOpen]);

  // Debounced multi-tiered search
  useEffect(() => {
    if (!query.trim()) return;
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await api.searchCompanies(query.trim());
        setResults(data);
      } catch (err) {
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 200);

    return () => clearTimeout(timeout);
  }, [query]);

  const handleSelectCompany = async (company: Company) => {
    let resolved = company;
    if (!company.id || company.status === 'Ready to Discover') {
      try {
        setIsLoading(true);
        resolved = await api.discoverCompany(company.symbol);
      } catch (e) {
        // Fallback to existing object
      } finally {
        setIsLoading(false);
      }
    }

    setSelectedCompany(resolved);
    if (onSelect) {
      onSelect(resolved);
    }
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Selector trigger bar (Liquid Glass Pill) */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setTimeout(() => inputRef.current?.focus(), 50);
        }}
        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all group glass-card hover:border-[var(--brand)] focus:outline-none focus:ring-1 focus:ring-[var(--brand)]"
      >
        <div className="flex items-center gap-2.5 truncate">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 font-mono"
            style={{
              background: 'var(--brand-muted)',
              color: 'var(--brand)',
              border: '1px solid var(--border)',
            }}
          >
            {selectedCompany ? selectedCompany.symbol.slice(0, 3) : <Building2 className="w-3.5 h-3.5" />}
          </div>
          <div className="truncate">
            {selectedCompany ? (
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs sm:text-sm font-mono" style={{ color: 'var(--text-1)' }}>
                  {selectedCompany.symbol}
                </span>
                <span className="text-[11px] truncate hidden sm:inline" style={{ color: 'var(--text-3)' }}>
                  {selectedCompany.name}
                </span>
                <span className="badge badge-muted text-[10px]">
                  {selectedCompany.exchange || 'NSE'}
                </span>
              </div>
            ) : (
              <span className="text-xs font-normal truncate" style={{ color: 'var(--text-4)' }}>
                {placeholder}
              </span>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          style={{ color: 'var(--text-4)' }}
        />
      </button>

      {/* Dropdown panel (Liquid Glass Popover) */}
      {isOpen && (
        <div
          className="absolute top-full left-0 right-0 mt-2 z-50 glass-popover rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150"
          style={{ border: '1px solid var(--border)' }}
        >
          {/* Search Input bar */}
          <div
            className="p-3 flex items-center gap-2.5"
            style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface-1)' }}
          >
            <Search className="w-4 h-4 shrink-0 ml-1" style={{ color: 'var(--text-4)' }} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ticker, name, ISIN, or sector..."
              className="w-full bg-transparent text-xs sm:text-sm placeholder-[var(--text-4)] focus:outline-none py-1"
              style={{ color: 'var(--text-1)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded hover:bg-[var(--surface-2)]"
                style={{ color: 'var(--text-4)' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Results List */}
          <div className="max-h-64 overflow-y-auto p-1.5 space-y-1">
            {isLoading ? (
              <div className="py-7 flex flex-col items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-4)' }}>
                <Loader2 className="w-4 h-4 animate-spin" style={{ color: 'var(--brand)' }} />
                <span>Searching universal equities registry...</span>
              </div>
            ) : results.length > 0 ? (
              results.map((comp) => {
                const isSelected = selectedCompany?.symbol === comp.symbol;
                return (
                  <button
                    key={comp.symbol}
                    type="button"
                    onClick={() => handleSelectCompany(comp)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors"
                    style={{
                      background: isSelected ? 'var(--brand-muted)' : 'transparent',
                      border: isSelected ? '1px solid var(--brand)' : '1px solid transparent',
                    }}
                  >
                    <div className="flex items-center gap-3 truncate">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs font-mono shrink-0"
                        style={{ background: 'var(--surface-2)', color: 'var(--brand)' }}
                      >
                        {comp.symbol.slice(0, 3)}
                      </div>
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs sm:text-sm font-mono" style={{ color: 'var(--text-1)' }}>
                            {comp.symbol}
                          </span>
                          <span className="badge badge-muted text-[10px]">
                            {comp.exchange || 'NSE'}
                          </span>
                          {comp.status === 'Ready to Discover' && (
                            <span className="badge badge-brand text-[10px] flex items-center gap-0.5">
                              <Sparkles className="w-2.5 h-2.5" /> Auto-Discover
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--text-3)' }}>
                          {comp.name} {comp.sector ? `· ${comp.sector}` : ''}
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 shrink-0 ml-2" style={{ color: 'var(--brand)' }} />}
                  </button>
                );
              })
            ) : (
              <div className="py-7 text-center text-xs px-4" style={{ color: 'var(--text-4)' }}>
                No matching Indian equities found. Try searching by NSE ticker, BSE code, or ISIN.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
