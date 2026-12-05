import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { articles, categories, celebrities, dramas, movies } from '../content';
import { useApp } from '../context/AppContext';
import { ArticleCard, CelebrityCard, DramaCard, MovieCard } from '../components/Cards';
import { SeoHead } from '../components/SeoHead';

export const SearchPage: React.FC = () => {
  const { lang, t } = useApp();
  const initialQuery =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('q') || ''
      : '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const years = ['all', '2026', '2025', '2024'];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedDramas = dramas.filter((d) => {
      if (selectedCategory !== 'all' && selectedCategory !== 'pakistani-dramas') return false;
      if (selectedYear !== 'all' && String(d.releaseYear) !== selectedYear) return false;
      if (!q) return true;
      const haystack = [
        d.title.en,
        d.title.ur,
        d.synopsis.en,
        d.synopsis.ur,
        d.genre.en,
        d.genre.ur,
        ...d.cast.map((c) => `${c.name} ${c.nameUr}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const matchedMovies = movies.filter((m) => {
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== m.industry &&
        selectedCategory !== 'reviews'
      ) {
        return false;
      }
      if (selectedYear !== 'all' && String(m.releaseYear) !== selectedYear) return false;
      if (!q) return true;
      const haystack = [
        m.title.en,
        m.title.ur,
        m.synopsis.en,
        m.synopsis.ur,
        m.director,
        m.genre.en,
        ...m.cast.map((c) => `${c.name} ${c.nameUr}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const matchedArticles = articles.filter((a) => {
      if (selectedCategory !== 'all' && selectedCategory !== a.category) return false;
      if (selectedYear !== 'all' && !a.publishedAt.startsWith(selectedYear)) return false;
      if (!q) return true;
      const haystack = [
        a.title.en,
        a.title.ur,
        a.excerpt.en,
        a.excerpt.ur,
        a.author.name,
        ...a.sections.map((s) => `${s.heading.en} ${s.heading.ur} ${s.body.en} ${s.body.ur}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const matchedCelebrities = celebrities.filter((c) => {
      if (selectedCategory !== 'all' && selectedCategory !== 'celebrity-news') return false;
      if (selectedYear !== 'all') {
        const hasYearWork = c.knownWorks.some((w) => String(w.year) === selectedYear);
        if (!hasYearWork) return false;
      }
      if (!q) return true;
      const haystack = [
        c.name.en,
        c.name.ur,
        c.biography.en,
        c.biography.ur,
        c.careerOverview.en,
        ...c.knownWorks.map((w) => w.title),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return {
      dramas: matchedDramas,
      movies: matchedMovies,
      articles: matchedArticles,
      celebrities: matchedCelebrities,
      total:
        matchedDramas.length +
        matchedMovies.length +
        matchedArticles.length +
        matchedCelebrities.length,
    };
  }, [query, selectedCategory, selectedYear]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <SeoHead
        title={`${t.search.title} | ${t.brandName}`}
        description={t.search.subtitle}
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: t.nav.search, path: '/search' },
        ]}
      />

      <header className="pb-8 border-b border-white/10">
        <h1 className="font-display text-3xl sm:text-5xl text-[#F5F3EE]">{t.search.title}</h1>
        <p className="mt-3 text-base text-[#A8A29E] max-w-2xl">{t.search.subtitle}</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 flex items-center border border-white/15 bg-[#12141A] px-4 focus-within:border-[#D4AF37]">
            <Search className="w-4 h-4 text-[#A8A29E] shrink-0" aria-hidden="true" />
            <label htmlFor="archive-search" className="sr-only">
              {t.search.placeholder}
            </label>
            <input
              id="archive-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search.placeholder}
              className="w-full bg-transparent px-3 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A8A29E]/70 focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="category-filter" className="sr-only">
              {t.search.filterAllCategories}
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-[#12141A] border border-white/15 px-4 py-3 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="all">{t.search.filterAllCategories}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="year-filter" className="sr-only">
              {t.search.filterAllYears}
            </label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full bg-[#12141A] border border-white/15 px-4 py-3 text-sm text-[#F5F3EE] font-mono-tabular focus:outline-none focus:border-[#D4AF37]"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === 'all' ? t.search.filterAllYears : yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#A8A29E]">
          <span className="font-mono-tabular text-[#D4AF37] font-semibold">{results.total}</span>{' '}
          {t.search.resultsCount}
        </p>
      </header>

      {results.total === 0 ? (
        <div className="mt-10 p-12 bg-[#12141A] border border-white/10 text-center">
          <h2 className="font-display text-2xl text-[#F5F3EE]">{t.search.noResultsTitle}</h2>
          <p className="mt-2 text-sm text-[#A8A29E] max-w-md mx-auto">
            {t.search.noResultsBody}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setSelectedYear('all');
            }}
            className="mt-5 px-5 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#0B0C10]"
          >
            {t.search.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {results.dramas.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10 mb-6">
                {t.nav.pakistaniDramas}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.dramas.map((d) => (
                  <DramaCard key={d.id} drama={d} />
                ))}
              </div>
            </section>
          )}

          {results.movies.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10 mb-6">
                {t.nav.pakistaniMovies} / {t.nav.bollywood} / {t.nav.hollywood}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.movies.map((m) => (
                  <MovieCard key={m.id} movie={m} />
                ))}
              </div>
            </section>
          )}

          {results.articles.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10 mb-6">
                {t.sections.popularArticles}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.articles.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
          )}

          {results.celebrities.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10 mb-6">
                {t.sections.celebritySpotlight}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {results.celebrities.map((c) => (
                  <CelebrityCard key={c.id} celebrity={c} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
