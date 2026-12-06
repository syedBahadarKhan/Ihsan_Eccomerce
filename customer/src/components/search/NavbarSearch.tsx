import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, X, Loader2, Layers, ArrowRight } from 'lucide-react';
import {
  searchService,
  SearchSuggestionsResult,
} from '../../features/search/services/searchService';

interface NavbarSearchProps {
  variant?: 'desktop' | 'mobile';
}

export function NavbarSearch({ variant = 'desktop' }: NavbarSearchProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const navigate = useNavigate();
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestionsResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Sync input with ?q= when navigating on /search
  useEffect(() => {
    if (location.pathname === '/search') {
      const params = new URLSearchParams(location.search);
      const qParam = params.get('q') || '';
      setQuery(qParam);
    }
  }, [location.pathname, location.search]);

  // Debounce input by 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Fetch suggestions when debounced query changes
  useEffect(() => {
    let cancelled = false;
    if (debouncedQuery.length < 2) {
      setSuggestions(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    searchService
      .getSuggestions(debouncedQuery)
      .then((res) => {
        if (!cancelled) {
          setSuggestions(res);
          setActiveIndex(-1);
        }
      })
      .catch(() => {
        if (!cancelled) setSuggestions(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = useMemo(() => {
    if (!suggestions) return [];
    const cats = suggestions.categories.map((c) => ({
      type: 'category' as const,
      id: c.id,
      url: `/shop?category=${encodeURIComponent(c.slug)}`,
    }));
    const prods = suggestions.products.map((p) => ({
      type: 'product' as const,
      id: p.id,
      url: `/product/${encodeURIComponent(p.slug || p.id)}`,
    }));
    return [...cats, ...prods];
  }, [suggestions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && navItems[activeIndex]) {
      setIsOpen(false);
      navigate(navItems[activeIndex].url);
      return;
    }
    const trimmed = query.trim();
    if (trimmed) {
      setIsOpen(false);
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < navItems.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : navItems.length - 1));
    }
  };

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    setSuggestions(null);
    setActiveIndex(-1);
  };

  const isMobile = variant === 'mobile';
  const showDropdown = isOpen && query.trim().length >= 2;

  return (
    <div
      ref={containerRef}
      className={
        isMobile
          ? 'md:hidden pb-3 relative'
          : 'hidden md:flex flex-1 max-w-xl relative items-center'
      }
    >
      <form onSubmit={handleSubmit} className="w-full relative flex items-center">
        <input
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t('nav.searchPlaceholder')}
          aria-label={t('nav.searchPlaceholder')}
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          className={
            isMobile
              ? 'w-full h-10 pl-4 pr-16 rtl:pr-4 rtl:pl-16 bg-brand-gray-100 rounded-full text-xs text-brand-black placeholder:text-brand-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all'
              : 'w-full h-11 pl-4 pr-20 rtl:pr-4 rtl:pl-20 bg-brand-gray-100 rounded-full text-sm text-brand-black placeholder:text-brand-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all border border-transparent focus:border-brand-red'
          }
        />

        {/* Clear Button */}
        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label={t('search.clearSearch')}
            className={
              isMobile
                ? 'absolute right-9 rtl:right-auto rtl:left-9 p-1 text-brand-gray-400 hover:text-brand-black'
                : 'absolute right-11 rtl:right-auto rtl:left-11 p-1 text-brand-gray-400 hover:text-brand-black'
            }
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Submit / Loading Button */}
        <button
          type="submit"
          aria-label="Search"
          className={
            isMobile
              ? 'absolute right-1.5 rtl:right-auto rtl:left-1.5 w-7 h-7 rounded-full bg-brand-black hover:bg-brand-red text-white flex items-center justify-center transition-colors'
              : 'absolute right-1.5 rtl:right-auto rtl:left-1.5 w-8 h-8 rounded-full bg-brand-black hover:bg-brand-red text-white flex items-center justify-center transition-colors'
          }
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Search className={isMobile ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          )}
        </button>
      </form>

      {/* Autocomplete Suggestions Dropdown */}
      {showDropdown && (
        <div
          role="listbox"
          className="absolute top-full left-0 right-0 mt-2 bg-white border border-brand-gray-200 rounded-2xl shadow-card-hover z-50 overflow-hidden max-h-[75vh] overflow-y-auto"
        >
          {isLoading && !suggestions ? (
            <div className="p-4 flex items-center justify-center gap-2 text-xs text-brand-gray-500">
              <Loader2 className="w-4 h-4 animate-spin text-brand-red" />
              <span>{t('following.submitting')}</span>
            </div>
          ) : suggestions &&
            (suggestions.categories.length > 0 || suggestions.products.length > 0) ? (
            <div className="divide-y divide-brand-gray-100">
              {/* Matching Categories */}
              {suggestions.categories.length > 0 && (
                <div className="p-2.5">
                  <div className="px-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-gray-400">
                    {t('search.suggestionsCategories')}
                  </div>
                  <div className="space-y-1">
                    {suggestions.categories.map((cat, idx) => {
                      const name = (isRtl ? cat.name.ar : cat.name.en) || cat.name.en;
                      const isHighlighted = activeIndex === idx;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            navigate(`/shop?category=${encodeURIComponent(cat.slug)}`);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-start transition-colors ${
                            isHighlighted
                              ? 'bg-brand-red-light text-brand-red'
                              : 'hover:bg-brand-gray-50 text-brand-black'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Layers className="w-4 h-4 text-brand-red flex-shrink-0" />
                            <span className="text-xs font-bold truncate">{name}</span>
                          </div>
                          <span className="text-[11px] text-brand-gray-400 font-medium">
                            {cat.productCount} {t('today.productsCount')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Matching Products */}
              {suggestions.products.length > 0 && (
                <div className="p-2.5">
                  <div className="px-2 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-gray-400">
                    {t('search.suggestionsProducts')}
                  </div>
                  <div className="space-y-1">
                    {suggestions.products.map((prod, idx) => {
                      const title = (isRtl ? prod.title.ar : prod.title.en) || prod.title.en;
                      const itemIndex = suggestions.categories.length + idx;
                      const isHighlighted = activeIndex === itemIndex;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            navigate(`/product/${encodeURIComponent(prod.slug || prod.id)}`);
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl text-start transition-colors ${
                            isHighlighted ? 'bg-brand-red-light' : 'hover:bg-brand-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={prod.image}
                              alt={title}
                              className="w-10 h-10 rounded-lg object-contain bg-brand-gray-50 border border-brand-gray-100 p-1 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-brand-black truncate">
                                {title}
                              </div>
                              <div className="text-[11px] text-brand-gray-500 truncate">
                                {(isRtl ? prod.category.name.ar : prod.category.name.en) ||
                                  prod.category.name.en}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold text-brand-red whitespace-nowrap">
                            SAR {prod.sellingPrice.toFixed(2)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* View All Results Footer */}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate(`/search?q=${encodeURIComponent(query.trim())}`);
                }}
                className="w-full px-4 py-2.5 bg-brand-gray-50 hover:bg-brand-gray-100 text-xs font-bold text-brand-red flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{t('search.viewAllResults', { query: query.trim() })}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate(`/search?q=${encodeURIComponent(query.trim())}`);
              }}
              className="w-full p-4 text-center text-xs text-brand-gray-600 hover:bg-brand-gray-50 transition-colors"
            >
              {t('search.noSuggestions')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
