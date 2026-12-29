import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Star, X } from 'lucide-react';
import { githubRepos, languageColors, profile } from '../data/portfolio';

const languages = ['All', 'TypeScript', 'JavaScript', 'Python', 'C', 'HTML'];

export default function RepoDirectory() {
  const [query, setQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return githubRepos.filter((repo) => {
      const matchesLang = selectedLang === 'All' || repo.language === selectedLang;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description || '').toLowerCase().includes(q) ||
        (repo.language || '').toLowerCase().includes(q);
      return matchesLang && matchesQuery;
    });
  }, [query, selectedLang]);

  const isFiltered = query.trim().length > 0 || selectedLang !== 'All';
  const visibleRepos = showAll || isFiltered ? filtered : filtered.slice(0, 10);

  return (
    <div>
      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {/* Search Input */}
        <div className="relative w-full md:max-w-xs">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7b8394] pointer-events-none"
          />
          <input
            type="text"
            id="repo-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter repositories..."
            aria-label="Filter GitHub repositories"
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-[#e4e2da] text-[13.5px] text-[#14171f] placeholder:text-[#868e9e] focus:outline-none focus:border-[#1b2a4a]/50 focus:ring-2 focus:ring-[#1b2a4a]/10 transition-all"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear repository search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-[#7b8394] hover:text-[#14171f]"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Language Filters */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by language">
          {languages.map((lang) => {
            const active = selectedLang === lang;
            return (
              <button
                key={lang}
                type="button"
                id={`repo-lang-${lang.toLowerCase()}`}
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1b2a4a] text-white'
                    : 'bg-white text-[#4e5666] border border-[#e4e2da] hover:bg-[#f3f2ed] hover:text-[#14171f]'
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabular Archive */}
      <div className="surface-card rounded-xl overflow-hidden">
        <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 bg-[#f6f5f1] border-b border-[#e4e2da] font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#666e7e]">
          <div className="col-span-5">Repository</div>
          <div className="col-span-5">Summary</div>
          <div className="col-span-2 text-right">Language</div>
        </div>

        {visibleRepos.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-[#666e7e]">
            No repositories match your current filter.
          </div>
        ) : (
          <ul className="divide-y divide-[#eceae3]">
            {visibleRepos.map((repo) => {
              const dotColor = languageColors[repo.language] || '#9aa3b2';
              return (
                <li key={repo.name}>
                  <a
                    href={`${profile.github}/${repo.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-5 py-3.5 items-center hover:bg-[#f8f7f3] transition-colors"
                  >
                    <div className="sm:col-span-5 flex items-center gap-2 min-w-0">
                      <span className="font-mono-label text-[13px] font-medium text-[#14171f] group-hover:text-[#1b2a4a] truncate">
                        {repo.name}
                      </span>
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono-label text-[#5b6373] bg-[#f3f2ed] border border-[#e4e2da] px-1.5 py-0.5 rounded shrink-0">
                          <Star size={10} className="text-[#b8860b]" fill="currentColor" />
                          {repo.stars}
                        </span>
                      )}
                      <ArrowUpRight
                        size={13}
                        className="text-[#9aa3b2] opacity-0 group-hover:opacity-100 -translate-x-0.5 group-hover:translate-x-0 transition-all shrink-0"
                      />
                    </div>

                    <div className="sm:col-span-5 text-[13px] text-[#666e7e] truncate">
                      {repo.description || 'Source repository on GitHub'}
                    </div>

                    <div className="sm:col-span-2 flex items-center sm:justify-end gap-2">
                      {repo.language ? (
                        <span className="inline-flex items-center gap-1.5 font-mono-label text-[11.5px] text-[#4e5666]">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: dotColor }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      ) : (
                        <span className="font-mono-label text-[11.5px] text-[#9aa3b2]">—</span>
                      )}
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Footer toggle / count */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#666e7e]">
        <span className="font-mono-label text-[11.5px] tabular-nums">
          Showing {visibleRepos.length} of {filtered.length} repositories
        </span>

        <div className="flex items-center gap-4">
          {!isFiltered && filtered.length > 10 && (
            <button
              type="button"
              id="repo-toggle-all"
              onClick={() => setShowAll((prev) => !prev)}
              className="text-[13px] font-medium text-[#1b2a4a] hover:underline underline-offset-4 cursor-pointer"
            >
              {showAll ? 'Show fewer' : `Show all ${filtered.length} repositories`}
            </button>
          )}
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#424957] hover:text-[#14171f] transition-colors"
          >
            View on GitHub
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
