import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Search, Sparkles, X } from 'lucide-react';
import {
  searchSaCareerCatalog,
  type SaSearchKind,
} from '../data/saCareerSearchDb';
import type { CollegeCourseFilterContext } from '../data/saInstitutionsCourses';
import { safeTryParseJson } from '../utils/safeFetchJson';

export interface TypeToSearchInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onSelect: (selected: string) => void;
  kind: SaSearchKind;
  placeholder?: string;
  ariaLabel?: string;
  name?: string;
  autoComplete?: string;
  minChars?: number;
  limit?: number;
  exclude?: string[];
  /** When true, selecting a chip filters out only that chip and keeps remaining suggestions visible. */
  keepTrayOnSelect?: boolean;
  /** Optional college filter context (narrows course/qualification search). */
  collegeContext?: CollegeCourseFilterContext;
  /** Optional university level filter context (narrows university qualification search). */
  universityLevel?: string;
  /** If true, pressing Enter submits/selects the current input text (for chip-adding fields). */
  onEnterSubmit?: () => void;
  inputClassName?: string;
  showPrefixPlus?: boolean;
  emptyHint?: string;
  contextBadge?: string;
}

export const TypeToSearchInput: React.FC<TypeToSearchInputProps> = ({
  id,
  value,
  onChange,
  onSelect,
  kind,
  placeholder,
  ariaLabel,
  name,
  autoComplete = 'off',
  minChars = 2,
  limit = 8,
  exclude = [],
  keepTrayOnSelect = false,
  collegeContext,
  universityLevel,
  onEnterSubmit,
  inputClassName,
  showPrefixPlus = false,
  emptyHint,
  contextBadge,
}) => {
  const [suggestions, setSuggestions] = useState<Array<{ label: string; value: string; isAi?: boolean; hint?: string }>>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');
  const [searchSettled, setSearchSettled] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const debounceRef = useRef<number | undefined>(undefined);
  const reqSeqRef = useRef<number>(0);

  const excludeKey = exclude.join('||').toLowerCase();
  const contextKey = [
    collegeContext?.institution || '',
    collegeContext?.tertiaryType || '',
    collegeContext?.level || '',
    universityLevel || '',
  ].join('||');

  useEffect(() => {
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, []);

  const runSearch = (rawQuery: string, forceRemote = true) => {
    const trimmed = rawQuery.trim();
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    setAiError('');
    setIsAiLoading(false);

    if (trimmed.length < minChars) {
      if (!keepTrayOnSelect || trimmed.length === 0) {
        setSuggestions([]);
      }
      setIsLoading(false);
      setSearchSettled(false);
      return;
    }

    const excludeSet = new Set(exclude.map((e) => e.toLowerCase().trim()));
    const localHits = searchSaCareerCatalog(kind, trimmed, {
      exclude,
      limit,
      collegeContext,
      universityLevel,
    })
      .map((item) => ({
        label: item.name,
        value: item.selectValue || item.name,
      }))
      .filter(
        (item) =>
          !excludeSet.has(item.value.toLowerCase().trim()) &&
          !excludeSet.has(item.label.toLowerCase().trim()) &&
          (keepTrayOnSelect || item.value.toLowerCase() !== trimmed.toLowerCase())
      );

    setSuggestions(localHits);
    setSearchSettled(false);

    if (!forceRemote) {
      setSearchSettled(true);
      return;
    }

    const mySeq = ++reqSeqRef.current;
    debounceRef.current = window.setTimeout(async () => {
      setIsLoading(true);
      try {
        const qs = new URLSearchParams({
          kind,
          q: trimmed,
          limit: String(limit),
        });
        if (exclude.length > 0) qs.set('exclude', exclude.join(','));
        if (collegeContext?.institution) qs.set('institution', collegeContext.institution);
        if (collegeContext?.tertiaryType) qs.set('qualType', collegeContext.tertiaryType);
        if (collegeContext?.level) qs.set('level', collegeContext.level);
        if (universityLevel) qs.set('universityLevel', universityLevel);

        const res = await fetch(`/api/sa-search/autocomplete?${qs.toString()}`);
        if (mySeq !== reqSeqRef.current) return;
        if (res.ok) {
          const data = await safeTryParseJson<{
            results?: Array<{ name?: string; selectValue?: string }>;
          }>(res);
          const remote = Array.isArray(data?.results)
            ? data.results
                .map((r) => {
                  const label = String(r?.name || '').trim();
                  const val = String(r?.selectValue || label).trim();
                  return label ? { label, value: val } : null;
                })
                .filter((x): x is { label: string; value: string } => Boolean(x))
            : [];
          const seenValues = new Set<string>();
          const merged = [...localHits, ...remote].filter((item) => {
            const vLower = item.value.toLowerCase().trim();
            const lLower = item.label.toLowerCase().trim();
            if (seenValues.has(vLower)) return false;
            if (excludeSet.has(vLower) || excludeSet.has(lLower)) return false;
            if (!keepTrayOnSelect && vLower === trimmed.toLowerCase()) return false;
            seenValues.add(vLower);
            return true;
          });
          setSuggestions(merged.slice(0, limit));
        }
      } catch {
        // retain instant local results on network error
      } finally {
        if (mySeq === reqSeqRef.current) {
          setIsLoading(false);
          setSearchSettled(true);
        }
      }
    }, 200);
  };

  const runAiTitleLookup = async () => {
    const trimmed = value.trim();
    if (trimmed.length < 3 || isAiLoading) return;
    const mySeq = reqSeqRef.current;
    setIsAiLoading(true);
    setAiError('');
    try {
      const res = await fetch('/api/sa-search/ai-title-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });
      if (mySeq !== reqSeqRef.current) return;
      const data = await safeTryParseJson<{
        suggestions?: Array<{ title?: string; sector?: string; typicalQualification?: string; minNqf?: number }>;
        error?: string;
      }>(res);
      if (!res.ok) {
        setAiError(data?.error || 'Could not look up that title right now.');
        return;
      }
      const aiItems = (Array.isArray(data?.suggestions) ? data!.suggestions : [])
        .map((s) => {
          const t = String(s?.title || '').trim();
          if (!t) return null;
          const nqf = s?.minNqf ? `NQF ${s.minNqf}` : '';
          const hint = [s?.sector, nqf].filter(Boolean).join(' · ');
          return { label: t, value: t, isAi: true, hint };
        })
        .filter((x): x is { label: string; value: string; isAi: true; hint: string } => Boolean(x));
      if (aiItems.length === 0) {
        setAiError('No matching South African job titles suggested.');
        return;
      }
      setSuggestions(aiItems);
    } catch {
      if (mySeq === reqSeqRef.current) {
        setAiError('Could not reach AI title lookup.');
      }
    } finally {
      if (mySeq === reqSeqRef.current) {
        setIsAiLoading(false);
      }
    }
  };

  // Re-narrow suggestions when filter context changes while focused
  useEffect(() => {
    if (isFocused && value.trim().length >= minChars) {
      runSearch(value, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contextKey, excludeKey]);

  const excludeLowerSet = new Set(exclude.map((e) => e.toLowerCase().trim()));
  const visibleSuggestions = suggestions.filter(
    (s) =>
      !excludeLowerSet.has(s.value.toLowerCase().trim()) &&
      !excludeLowerSet.has(s.label.toLowerCase().trim())
  );
  const trimmedLen = value.trim().length;
  const isTitleKind = kind === 'job_title' || kind === 'professional_title';
  const canOfferAiLookup =
    isTitleKind && trimmedLen >= 3 && searchSettled && !isLoading && visibleSuggestions.length === 0;
  const shouldShowTray =
    isFocused && (isLoading || isAiLoading || visibleSuggestions.length > 0 || canOfferAiLookup || Boolean(aiError));

  return (
    <div className="space-y-1">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2" />
        <input
          id={id}
          name={name}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          data-mirror-mode="search"
          aria-label={ariaLabel}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onFocus={() => {
            setIsFocused(true);
            if (trimmedLen >= minChars) {
              runSearch(value, false);
            }
          }}
          onBlur={() => {
            window.setTimeout(() => setIsFocused(false), 140);
          }}
          onChange={(e) => {
            const next = e.target.value;
            onChange(next);
            runSearch(next, true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onEnterSubmit) {
              e.preventDefault();
              onEnterSubmit();
            }
          }}
          className={
            inputClassName ||
            'w-full text-xs pl-8 pr-7 py-[5px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-slate-900 dark:focus:ring-white [&::-webkit-search-cancel-button]:hidden'
          }
        />
        {value && (
          <button
            type="button"
            aria-label={`Clear ${ariaLabel || 'search'}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              onChange('');
              setSuggestions([]);
              setIsLoading(false);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isFocused && trimmedLen > 0 && trimmedLen < minChars && (
        <p className="text-[10.5px] text-slate-400 dark:text-slate-500">
          {emptyHint ||
            `Type ${minChars - trimmedLen} more character${minChars - trimmedLen === 1 ? '' : 's'} to search...`}
        </p>
      )}

      {shouldShowTray && (
        <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-900/70 space-y-1.5">
          {(contextBadge || isLoading || isAiLoading) && (
            <div className="flex items-center justify-between gap-2 text-[10px] font-medium text-slate-400">
              <span>{contextBadge || 'Suggestions (tap to select):'}</span>
              {(isLoading || isAiLoading) && (
                <span className="inline-flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>{isAiLoading ? 'Looking up with AI...' : 'Searching...'}</span>
                </span>
              )}
            </div>
          )}
          {visibleSuggestions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleSuggestions.map((sug) => (
                <button
                  key={sug.label}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onSelect(sug.value);
                    if (keepTrayOnSelect) {
                      setSuggestions((prev) =>
                        prev.filter(
                          (item) =>
                            item.value.toLowerCase() !== sug.value.toLowerCase() &&
                            item.label.toLowerCase() !== sug.label.toLowerCase()
                        )
                      );
                    } else {
                      setSuggestions([]);
                      setIsFocused(false);
                    }
                  }}
                  title={sug.hint || undefined}
                  className={
                    sug.isAi
                      ? 'px-2 sm:px-3 py-1.5 rounded-md border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-[11px] font-bold cursor-pointer transition-colors text-left inline-flex items-center gap-1'
                      : 'px-2 sm:px-3 py-1.5 rounded-md border border-blue-200 dark:border-blue-800/80 bg-blue-50/70 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-[11px] font-bold cursor-pointer transition-colors text-left'
                  }
                >
                  {sug.isAi && <Sparkles className="w-3 h-3 shrink-0" />}
                  <span>{showPrefixPlus ? `+ ${sug.label}` : sug.label}</span>
                </button>
              ))}
            </div>
          )}
          {canOfferAiLookup && !isAiLoading && (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Title not found in database.
              </span>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={runAiTitleLookup}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-[11px] font-semibold cursor-pointer transition-colors"
              >
                <Sparkles className="w-3 h-3" />
                <span>Find with AI</span>
              </button>
            </div>
          )}
          {aiError && (
            <p className="text-[10.5px] text-amber-600 dark:text-amber-400">{aiError}</p>
          )}
        </div>
      )}
    </div>
  );
};
