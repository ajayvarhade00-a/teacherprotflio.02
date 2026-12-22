import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';
import {
  facultyProfile,
  Publication,
  publications,
} from '../data/facultyData';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHeader } from '../components/PageHeader';

type TypeFilter = 'All' | 'Journal' | 'Conference' | 'Books & Chapters';
type SortOrder = 'newest' | 'oldest' | 'citations';

function formatApaCitation(pub: Publication): string {
  const volPart = pub.volume ? `, ${pub.volume}` : '';
  return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}${volPart}. https://doi.org/${pub.doi}`;
}

export function PublicationsPage() {
  usePageMeta(
    `Publications — ${facultyProfile.fullName} | Faculty Portfolio`,
    `Searchable bibliographic catalog of journal articles, conference papers, books, and book chapters by ${facultyProfile.fullName}.`
  );

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOrder>('newest');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(publications.map((p) => p.year)));
    return years.sort((a, b) => b - a);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = publications.filter((pub) => {
      const matchesType =
        typeFilter === 'All'
          ? true
          : typeFilter === 'Books & Chapters'
            ? pub.type === 'Book' || pub.type === 'Book Chapter'
            : pub.type === typeFilter;

      const matchesYear =
        yearFilter === 'All' ? true : String(pub.year) === yearFilter;

      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.doi.toLowerCase().includes(q) ||
        String(pub.year).includes(q) ||
        pub.keywords.some((k) => k.toLowerCase().includes(q));

      return matchesType && matchesYear && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.year - a.year;
      if (sortBy === 'oldest') return a.year - b.year;
      return b.citations - a.citations;
    });
  }, [query, typeFilter, yearFilter, sortBy]);

  const handleCopyCitation = async (pub: Publication) => {
    const text = formatApaCitation(pub);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(pub.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === pub.id ? null : prev));
    }, 2200);
  };

  const resetFilters = () => {
    setQuery('');
    setTypeFilter('All');
    setYearFilter('All');
    setSortBy('newest');
  };

  const hasActiveFilters =
    query.trim() !== '' || typeFilter !== 'All' || yearFilter !== 'All';

  const counts = useMemo(
    () => ({
      journals: publications.filter((p) => p.type === 'Journal').length,
      conferences: publications.filter((p) => p.type === 'Conference').length,
      books: publications.filter(
        (p) => p.type === 'Book' || p.type === 'Book Chapter'
      ).length,
    }),
    []
  );

  return (
    <div>
      <PageHeader
        eyebrow="Scholarly Catalog"
        title="Publications"
        description="A curated listing of representative journal articles, conference proceedings, books, and book chapters. All entries below are editable demo placeholders with non-production DOIs."
      />

      {/* Quiet count strip */}
      <section className="bg-[#F7F8FA] border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13.5px] text-[#525C6D]">
          <span>
            <strong className="font-mono text-[#172B4D] tabular-nums">
              {publications.length}
            </strong>{' '}
            Total Demo Entries
          </span>
          <span>
            <strong className="font-mono text-[#172B4D] tabular-nums">
              {counts.journals}
            </strong>{' '}
            Journal Articles
          </span>
          <span>
            <strong className="font-mono text-[#172B4D] tabular-nums">
              {counts.conferences}
            </strong>{' '}
            Conference Papers
          </span>
          <span>
            <strong className="font-mono text-[#172B4D] tabular-nums">
              {counts.books}
            </strong>{' '}
            Books & Chapters
          </span>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="bg-white border-b border-[#E3E6EC]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#525C6D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, author, venue, keyword, or year..."
                aria-label="Search publications"
                className="w-full h-11 pl-10 pr-10 text-[14px] text-[#252B36] bg-[#F7F8FA] border border-[#E3E6EC] rounded-md placeholder:text-[#525C6D]/75 focus:bg-white focus:border-[#172B4D] focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#525C6D] hover:text-[#172B4D] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              <label className="sr-only" htmlFor="year-filter">
                Filter by publication year
              </label>
              <select
                id="year-filter"
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="h-11 px-3.5 text-[13.5px] text-[#252B36] bg-[#F7F8FA] border border-[#E3E6EC] rounded-md focus:bg-white focus:border-[#172B4D] focus:outline-none cursor-pointer"
              >
                <option value="All">All Years</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    {yr}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="sort-order">
                Sort publications
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOrder)}
                className="h-11 px-3.5 text-[13.5px] text-[#252B36] bg-[#F7F8FA] border border-[#E3E6EC] rounded-md focus:bg-white focus:border-[#172B4D] focus:outline-none cursor-pointer"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
                <option value="citations">Sort: Demo Citations</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter publications by type"
              className="inline-flex flex-wrap items-center p-1 bg-[#F7F8FA] border border-[#E3E6EC] rounded-md"
            >
              {(
                ['All', 'Journal', 'Conference', 'Books & Chapters'] as TypeFilter[]
              ).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={typeFilter === tab}
                  onClick={() => setTypeFilter(tab)}
                  className={`px-3.5 py-1.5 text-[13px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    typeFilter === tab
                      ? 'bg-[#172B4D] text-white'
                      : 'text-[#525C6D] hover:text-[#172B4D]'
                  }`}
                >
                  {tab === 'All'
                    ? 'All Types'
                    : tab === 'Journal'
                      ? 'Journal Articles'
                      : tab === 'Conference'
                        ? 'Conference Papers'
                        : 'Books & Chapters'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 text-[13px] text-[#525C6D]">
              <span className="tabular-nums">
                Showing <strong className="text-[#172B4D]">{filtered.length}</strong> of{' '}
                {publications.length}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[#8C6A28] font-medium hover:text-[#172B4D] transition-colors cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Listing */}
      <section className="bg-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-16">
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#E3E6EC] p-12 text-center">
              <p className="font-serif text-[26px] font-semibold text-[#172B4D]">
                No matching publications found
              </p>
              <p className="mt-2 text-[14.5px] text-[#525C6D]">
                Try adjusting your search keywords, publication type, or selected year.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-5 py-2.5 text-[13.5px] font-medium text-white bg-[#172B4D] rounded-md hover:bg-[#10203B] transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="bg-white border border-[#E3E6EC] divide-y divide-[#E3E6EC]">
              {filtered.map((pub) => {
                const isExpanded = expandedId === pub.id;
                const isCopied = copiedId === pub.id;

                return (
                  <article key={pub.id} className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#525C6D]">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-semibold text-[#8C6A28]">
                          {pub.type}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#172B4D] tabular-nums">
                          {pub.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{pub.venue}</span>
                      </div>
                      <span className="font-mono text-[12px] text-[#525C6D] tabular-nums">
                        {pub.citations} Demo Citations
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-serif text-[24px] md:text-[26px] leading-[1.25] font-semibold text-[#172B4D]">
                      {pub.title}
                    </h2>

                    <p className="mt-2 text-[14.5px] text-[#252B36]">
                      {pub.authors}
                      {pub.volume && (
                        <span className="text-[#525C6D]"> · {pub.volume}</span>
                      )}
                    </p>

                    <p className="mt-2 text-[12.5px] text-[#525C6D]">
                      Keywords: {pub.keywords.join(' · ')}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-[#E3E6EC]/70">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === pub.id ? null : pub.id))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#172B4D] hover:text-[#8C6A28] transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                        <span>{isExpanded ? 'Hide abstract' : 'Read abstract'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(pub)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#172B4D] hover:text-[#8C6A28] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-4 h-4 text-[#8C6A28]" />
                            <span className="text-[#8C6A28]">Citation copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy APA citation</span>
                          </>
                        )}
                      </button>

                      <a
                        href={pub.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-mono text-[#525C6D] hover:text-[#172B4D] transition-colors"
                      >
                        <span>DOI: {pub.doi}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 p-5 bg-[#F7F8FA] border border-[#E3E6EC] text-[14.5px] leading-[1.72] text-[#252B36]">
                        <p className="font-semibold text-[12.5px] text-[#172B4D] mb-1.5">
                          Abstract (Placeholder)
                        </p>
                        <p>{pub.abstract}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
