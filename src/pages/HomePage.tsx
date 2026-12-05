import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, Film, Search, Tv } from 'lucide-react';
import { articles, categories, celebrities, dramas, movies } from '../content';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard, CelebrityCard, DramaCard, MovieCard } from '../components/Cards';
import { EditorialVisual } from '../components/EditorialVisual';
import { SeoHead } from '../components/SeoHead';

export const HomePage: React.FC = () => {
  const { lang, t, navigate, isRtl } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const leadArticle = articles[0];
  const trendingDramas = useMemo(
    () => dramas.filter((d) => d.trendingRank).sort((a, b) => (a.trendingRank || 99) - (b.trendingRank || 99)),
    []
  );
  const pakistaniMovies = useMemo(
    () => movies.filter((m) => m.industry === 'pakistani-movies'),
    []
  );
  const internationalMovies = useMemo(
    () => movies.filter((m) => m.industry === 'bollywood' || m.industry === 'hollywood'),
    []
  );
  const popularArticles = useMemo(() => articles.filter((a) => a.isPopular), []);

  // Unified Filterable Catalog for Homepage Archive Strip + Pagination
  const catalogItems = useMemo(() => {
    const items = [
      ...dramas.map((d) => ({
        kind: 'drama' as const,
        category: 'pakistani-dramas',
        title: d.title[lang],
        summary: d.synopsis[lang],
        year: d.releaseYear,
        item: d,
      })),
      ...movies.map((m) => ({
        kind: 'movie' as const,
        category: m.industry,
        title: m.title[lang],
        summary: m.synopsis[lang],
        year: m.releaseYear,
        item: m,
      })),
      ...articles.map((a) => ({
        kind: 'article' as const,
        category: a.category,
        title: a.title[lang],
        summary: a.excerpt[lang],
        year: Number(a.publishedAt.slice(0, 4)),
        item: a,
      })),
    ];

    const q = searchTerm.trim().toLowerCase();
    return items.filter((entry) => {
      const matchesCat =
        selectedFilter === 'all' ||
        entry.category === selectedFilter ||
        (selectedFilter === 'reviews' && (entry.kind === 'movie' || entry.kind === 'drama'));
      const matchesQuery =
        !q ||
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [lang, searchTerm, selectedFilter]);

  const totalPages = Math.max(1, Math.ceil(catalogItems.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedItems = catalogItems.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div>
      <SeoHead
        title={`${t.brandName} — ${t.tagline}`}
        description={t.hero.lead}
        breadcrumbs={[{ name: t.nav.home, path: '/' }]}
        structuredData={{
          '@type': 'WebSite',
          name: 'DramaZone PK',
          description: t.hero.lead,
        }}
      />

      {/* Cinematic Split Hero */}
      <section className="border-b border-white/10 bg-[#0B0C10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-widest uppercase text-[#D4AF37]">
                {t.hero.kicker}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#F5F3EE] leading-tight">
                {t.hero.headline}
              </h1>
              <p className="mt-4 text-base text-[#A8A29E] leading-relaxed max-w-xl">
                {t.hero.lead}
              </p>

              {/* Inline Search Bar */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="mt-7 flex items-stretch border border-white/15 bg-[#12141A] focus-within:border-[#D4AF37]"
              >
                <label htmlFor="hero-search" className="sr-only">
                  {t.search.placeholder}
                </label>
                <input
                  id="hero-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t.search.placeholder}
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A8A29E]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#D4AF37] text-[#0B0C10] text-sm font-semibold hover:bg-[#E5C158] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>{t.search.button}</span>
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/pakistani-dramas')}
                  className="px-5 py-2.5 bg-[#181B22] border border-[#D4AF37]/50 text-[#F5F3EE] text-sm font-medium hover:border-[#D4AF37] hover:text-[#E5C158] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/reviews')}
                  className="px-4 py-2.5 text-sm text-[#A8A29E] hover:text-[#F5F3EE] transition-colors whitespace-nowrap"
                >
                  {t.hero.secondaryCta}
                </button>
              </div>
            </div>

            {/* Lead Editorial Feature Frame */}
            <div className="lg:col-span-6 flex">
              <a
                href={`/articles/${leadArticle.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/articles/${leadArticle.slug}`);
                }}
                className="group relative w-full flex flex-col justify-end overflow-hidden border border-white/10 min-h-[340px] lg:min-h-[420px]"
              >
                <img
                  src={leadArticle.image.src}
                  alt={leadArticle.image.alt[lang]}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/65 to-transparent" />
                <div className="relative p-6 sm:p-8">
                  <div className="text-xs text-[#D4AF37] flex items-center gap-2">
                    <span>{leadArticle.demoLabel[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.author.name}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors leading-snug">
                    {leadArticle.title[lang]}
                  </h2>
                  <p className="mt-2 text-sm text-[#F5F3EE]/80 line-clamp-2 max-w-xl">
                    {leadArticle.excerpt[lang]}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Category Shelf covering all 8 editorial verticals */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="text-xs uppercase tracking-widest text-[#A8A29E]">
              {t.sections.allSections}:
            </span>
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={cat.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(cat.path);
                }}
                className="text-[#F5F3EE]/85 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                {cat.name[lang]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense Placement 1: Below Homepage Hero (Disabled until configured) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSlot placement="belowHero" />
      </div>

      {/* Main Content Grid + Desktop Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-8 space-y-14">
            {/* Interactive Filterable & Paginated Showcase */}
            <section aria-labelledby="catalog-heading">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <h2
                    id="catalog-heading"
                    className="font-display text-2xl sm:text-3xl text-[#F5F3EE]"
                  >
                    {t.sections.latestDramaUpdates}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 bg-[#12141A] p-1 border border-white/10">
                  {[
                    { id: 'all', label: t.search.filterAllCategories },
                    { id: 'pakistani-dramas', label: t.nav.pakistaniDramas },
                    { id: 'pakistani-movies', label: t.nav.pakistaniMovies },
                    { id: 'bollywood', label: t.nav.bollywood },
                    { id: 'hollywood', label: t.nav.hollywood },
                    { id: 'reviews', label: t.nav.reviews },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setSelectedFilter(tab.id);
                        setPage(1);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        selectedFilter === tab.id
                          ? 'bg-[#D4AF37] text-[#0B0C10]'
                          : 'text-[#A8A29E] hover:text-[#F5F3EE]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {paginatedItems.length === 0 ? (
                <div className="mt-6 p-10 bg-[#12141A] border border-white/10 text-center">
                  <p className="font-display text-xl text-[#F5F3EE]">
                    {t.search.noResultsTitle}
                  </p>
                  <p className="mt-2 text-sm text-[#A8A29E]">{t.search.noResultsBody}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedFilter('all');
                      setPage(1);
                    }}
                    className="mt-4 px-4 py-2 text-xs font-semibold bg-[#D4AF37] text-[#0B0C10]"
                  >
                    {t.search.resetFilters}
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {paginatedItems.map((entry, idx) => (
                      <React.Fragment key={`${entry.kind}-${entry.item.id}`}>
                        {entry.kind === 'drama' && <DramaCard drama={entry.item} />}
                        {entry.kind === 'movie' && <MovieCard movie={entry.item} />}
                        {entry.kind === 'article' && <ArticleCard article={entry.item} />}
                        {/* AdSense Placement 4: Between Article Cards */}
                        {idx === 1 && (
                          <div className="md:col-span-2">
                            <AdSlot placement="betweenCards" />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-sm">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="px-4 py-2 border border-white/15 text-[#F5F3EE] disabled:opacity-40 hover:border-[#D4AF37] transition-colors"
                      >
                        {t.pagination.previous}
                      </button>
                      <span className="text-xs text-[#A8A29E] font-mono-tabular">
                        {t.pagination.page} {safePage} {t.pagination.of} {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="px-4 py-2 border border-white/15 text-[#F5F3EE] disabled:opacity-40 hover:border-[#D4AF37] transition-colors"
                      >
                        {t.pagination.next}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* AdSense Placement 2: Between Editorial Sections */}
            <AdSlot placement="betweenSections" />

            {/* Latest Pakistani Movies */}
            <section aria-labelledby="pk-movies-heading">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h2 id="pk-movies-heading" className="font-display text-2xl text-[#F5F3EE]">
                  {t.sections.latestPakistaniMovies}
                </h2>
                <a
                  href="/pakistani-movies"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/pakistani-movies');
                  }}
                  className="text-xs text-[#D4AF37] hover:text-[#E5C158] whitespace-nowrap"
                >
                  {t.sections.viewAll}
                </a>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {pakistaniMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>

            {/* Bollywood & Hollywood Updates */}
            <section aria-labelledby="intl-movies-heading">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h2 id="intl-movies-heading" className="font-display text-2xl text-[#F5F3EE]">
                  {t.sections.bollywoodHollywood}
                </h2>
                <div className="flex items-center gap-4 text-xs">
                  <a
                    href="/bollywood"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/bollywood');
                    }}
                    className="text-[#D4AF37] hover:text-[#E5C158]"
                  >
                    {t.nav.bollywood}
                  </a>
                  <a
                    href="/hollywood"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/hollywood');
                    }}
                    className="text-[#D4AF37] hover:text-[#E5C158]"
                  >
                    {t.nav.hollywood}
                  </a>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {internationalMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>

            {/* Verified Celebrity Spotlight */}
            <section aria-labelledby="celebrities-heading">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h2 id="celebrities-heading" className="font-display text-2xl text-[#F5F3EE]">
                  {t.sections.celebritySpotlight}
                </h2>
                <a
                  href="/celebrity-news"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/celebrity-news');
                  }}
                  className="text-xs text-[#D4AF37] hover:text-[#E5C158] whitespace-nowrap"
                >
                  {t.sections.viewAll}
                </a>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                {celebrities.map((celeb) => (
                  <CelebrityCard key={celeb.id} celebrity={celeb} />
                ))}
              </div>
            </section>

            {/* Latest Reviews */}
            <section aria-labelledby="reviews-heading">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h2 id="reviews-heading" className="font-display text-2xl text-[#F5F3EE]">
                  {t.sections.latestReviews}
                </h2>
                <a
                  href="/reviews"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/reviews');
                  }}
                  className="text-xs text-[#D4AF37] hover:text-[#E5C158]"
                >
                  {t.sections.viewAll}
                </a>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.slice(0, 2).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          </div>

          {/* Desktop Sidebar */}
          <aside className="lg:col-span-4 space-y-10">
            {/* Trending Pakistani Dramas */}
            <div className="bg-[#12141A] border border-white/10 p-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h2 className="font-display text-xl text-[#F5F3EE] flex items-center gap-2">
                  <Tv className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t.sections.trendingDramas}</span>
                </h2>
              </div>
              <ol className="mt-4 divide-y divide-white/10">
                {trendingDramas.map((drama, idx) => (
                  <li key={drama.id} className="py-3.5 first:pt-1 last:pb-1">
                    <a
                      href={`/dramas/${drama.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/dramas/${drama.slug}`);
                      }}
                      className="group flex items-start gap-3"
                    >
                      <span className="font-mono-tabular text-sm text-[#D4AF37] pt-0.5">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors">
                          {drama.title[lang]}
                        </p>
                        <p className="mt-0.5 text-xs text-[#A8A29E]">
                          {drama.genre[lang]} · {drama.totalEpisodes} {t.cards.episodes}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            {/* AdSense Placement 3: Desktop Sidebar */}
            <AdSlot placement="desktopSidebar" />

            {/* Official Trailers Hub Preview */}
            <div className="bg-[#12141A] border border-white/10 p-6">
              <h2 className="font-display text-xl text-[#F5F3EE] flex items-center gap-2 pb-4 border-b border-white/10">
                <Film className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{t.sections.officialTrailers}</span>
              </h2>
              <p className="mt-4 text-sm text-[#A8A29E] leading-relaxed">
                {t.detail.trailerDisclaimer}
              </p>
              <button
                type="button"
                onClick={() => navigate('/trailers')}
                className="mt-5 w-full px-4 py-2.5 bg-[#181B22] border border-[#D4AF37]/40 text-sm text-[#F5F3EE] hover:border-[#D4AF37] hover:text-[#E5C158] transition-colors"
              >
                {t.nav.trailers}
              </button>
            </div>

            {/* Popular Articles */}
            <div className="bg-[#12141A] border border-white/10 p-6">
              <h2 className="font-display text-xl text-[#F5F3EE] pb-4 border-b border-white/10">
                {t.sections.popularArticles}
              </h2>
              <div className="mt-4 space-y-5">
                {popularArticles.map((art) => (
                  <a
                    key={art.id}
                    href={`/articles/${art.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/articles/${art.slug}`);
                    }}
                    className="group block"
                  >
                    <p className="text-xs text-[#D4AF37]">
                      {art.publishedAt} · {art.readingTimeMinutes} {t.cards.minRead}
                    </p>
                    <h3 className="mt-1 text-sm font-medium text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors leading-snug">
                      {art.title[lang]}
                    </h3>
                  </a>
                ))}
              </div>
            </div>

            {/* Small editorial visual feature card */}
            <div className="border border-white/10 bg-[#12141A] p-5">
              <EditorialVisual
                media={dramas[0].image}
                title={t.brandName}
                subtitle={t.tagline}
                aspectClass="aspect-[16/9]"
              />
              <p className="mt-3 text-xs text-[#A8A29E] leading-relaxed">
                {t.footer.mission}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
