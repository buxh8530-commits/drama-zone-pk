import React, { useMemo, useState } from 'react';
import { articles, categories, celebrities, dramas, movies } from '../content';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard, CelebrityCard, DramaCard, MovieCard } from '../components/Cards';
import { SeoHead } from '../components/SeoHead';
import { TrailerPlayer } from '../components/TrailerPlayer';

interface CategoryPageProps {
  section:
    | 'pakistani-dramas'
    | 'pakistani-movies'
    | 'bollywood'
    | 'hollywood'
    | 'celebrity-news'
    | 'reviews'
    | 'upcoming-releases'
    | 'trailers';
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ section }) => {
  const { lang, t, navigate } = useApp();
  const [yearFilter, setYearFilter] = useState<string>('all');

  const categoryMeta = categories.find((c) => c.slug === section);
  const title = categoryMeta ? categoryMeta.name[lang] : section;
  const description = categoryMeta ? categoryMeta.description[lang] : '';

  const years = useMemo(() => ['all', '2026', '2025', '2024'], []);

  const filteredDramas = useMemo(() => {
    let list = dramas;
    if (section === 'upcoming-releases') {
      list = dramas.filter((d) => d.status === 'upcoming-demo');
    } else if (section !== 'pakistani-dramas' && section !== 'reviews' && section !== 'trailers') {
      list = [];
    }
    if (yearFilter !== 'all') {
      list = list.filter((d) => String(d.releaseYear) === yearFilter);
    }
    return list;
  }, [section, yearFilter]);

  const filteredMovies = useMemo(() => {
    let list = movies;
    if (section === 'pakistani-movies') {
      list = movies.filter((m) => m.industry === 'pakistani-movies');
    } else if (section === 'bollywood') {
      list = movies.filter((m) => m.industry === 'bollywood');
    } else if (section === 'hollywood') {
      list = movies.filter((m) => m.industry === 'hollywood');
    } else if (section === 'upcoming-releases') {
      list = movies.filter((m) => Boolean(m.isUpcoming));
    } else if (section !== 'reviews' && section !== 'trailers') {
      list = [];
    }
    if (yearFilter !== 'all') {
      list = list.filter((m) => String(m.releaseYear) === yearFilter);
    }
    return list;
  }, [section, yearFilter]);

  const filteredArticles = useMemo(() => {
    let list = articles.filter((a) => {
      if (section === 'reviews') return a.contentType === 'review' || a.contentType === 'opinion';
      if (section === 'upcoming-releases') return a.category === 'hollywood';
      return a.category === section;
    });
    if (yearFilter !== 'all') {
      list = list.filter((a) => a.publishedAt.startsWith(yearFilter));
    }
    return list;
  }, [section, yearFilter]);

  const hasAny =
    filteredDramas.length > 0 ||
    filteredMovies.length > 0 ||
    filteredArticles.length > 0 ||
    section === 'celebrity-news' ||
    section === 'trailers';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <SeoHead
        title={`${title} | ${t.brandName}`}
        description={description}
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: title, path: `/${section}` },
        ]}
      />

      <header className="pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-[#A8A29E] flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="hover:text-[#D4AF37]"
            >
              {t.nav.home}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#D4AF37]">{title}</span>
          </nav>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl text-[#F5F3EE]">{title}</h1>
          <p className="mt-3 text-base text-[#A8A29E] max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#12141A] p-1 border border-white/10 self-start">
          {years.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setYearFilter(yr)}
              className={`px-3 py-1.5 text-xs font-mono-tabular transition-colors whitespace-nowrap ${
                yearFilter === yr
                  ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold'
                  : 'text-[#A8A29E] hover:text-[#F5F3EE]'
              }`}
            >
              {yr === 'all' ? t.search.filterAllYears : yr}
            </button>
          ))}
        </div>
      </header>

      <AdSlot placement="betweenSections" />

      {section === 'trailers' ? (
        <section className="mt-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {dramas.slice(0, 2).map((d) => (
              <div key={d.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl text-[#F5F3EE]">{d.title[lang]}</h2>
                  <span className="text-xs text-[#D4AF37]">{d.demoLabel[lang]}</span>
                </div>
                <TrailerPlayer
                  youtubeId={d.trailer.youtubeId}
                  title={d.trailer.title[lang]}
                  officialChannelUrl={d.trailer.officialChannelUrl}
                  availabilityNote={d.trailer.availabilityNote[lang]}
                />
              </div>
            ))}
            {movies.slice(0, 2).map((m) => (
              <div key={m.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl text-[#F5F3EE]">{m.title[lang]}</h2>
                  <span className="text-xs text-[#D4AF37]">{m.demoLabel[lang]}</span>
                </div>
                <TrailerPlayer
                  youtubeId={m.trailer.youtubeId}
                  title={m.trailer.title[lang]}
                  officialChannelUrl={m.trailer.officialChannelUrl}
                  availabilityNote={m.trailer.availabilityNote[lang]}
                />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="mt-10 space-y-14">
          {section === 'celebrity-news' && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-4 border-b border-white/10">
                {t.sections.celebritySpotlight}
              </h2>
              <p className="mt-3 text-sm text-[#A8A29E]">{t.detail.privacyNote}</p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {celebrities.map((c) => (
                  <CelebrityCard key={c.id} celebrity={c} />
                ))}
              </div>
            </section>
          )}

          {filteredDramas.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-4 border-b border-white/10">
                {t.nav.pakistaniDramas}
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDramas.map((d) => (
                  <DramaCard key={d.id} drama={d} />
                ))}
              </div>
            </section>
          )}

          {filteredMovies.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-4 border-b border-white/10">
                {section === 'reviews' ? t.sections.latestReviews : title}
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMovies.map((m) => (
                  <MovieCard key={m.id} movie={m} />
                ))}
              </div>
            </section>
          )}

          {filteredArticles.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-[#F5F3EE] pb-4 border-b border-white/10">
                {t.sections.popularArticles}
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </section>
          )}

          {!hasAny && (
            <div className="p-12 bg-[#12141A] border border-white/10 text-center">
              <p className="font-display text-xl text-[#F5F3EE]">{t.search.noResultsTitle}</p>
              <p className="mt-2 text-sm text-[#A8A29E]">{t.search.noResultsBody}</p>
              <button
                type="button"
                onClick={() => setYearFilter('all')}
                className="mt-4 px-5 py-2 text-xs font-semibold bg-[#D4AF37] text-[#0B0C10]"
              >
                {t.search.resetFilters}
              </button>
            </div>
          )}
        </div>
      )}

      <AdSlot placement="belowArticle" />
    </div>
  );
};
