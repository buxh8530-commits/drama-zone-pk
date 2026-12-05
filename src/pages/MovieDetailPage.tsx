import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { getMovieBySlug, movies } from '../content';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { MovieCard } from '../components/Cards';
import { EditorialVisual } from '../components/EditorialVisual';
import { SeoHead } from '../components/SeoHead';
import { TrailerPlayer } from '../components/TrailerPlayer';
import { NotFoundPage } from './StaticPages';

export const MovieDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, t, navigate } = useApp();
  const movie = getMovieBySlug(slug);

  if (!movie) {
    return <NotFoundPage />;
  }

  const industryPath = `/${movie.industry}`;
  const industryLabel =
    movie.industry === 'pakistani-movies'
      ? t.nav.pakistaniMovies
      : movie.industry === 'bollywood'
      ? t.nav.bollywood
      : t.nav.hollywood;

  const relatedMovies = movies
    .filter((m) => movie.relatedMovieSlugs.includes(m.slug) && m.slug !== movie.slug)
    .slice(0, 2);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <SeoHead
        title={movie.seo.title[lang]}
        description={movie.seo.description[lang]}
        type="article"
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: industryLabel, path: industryPath },
          { name: movie.title[lang], path: `/movies/${movie.slug}` },
        ]}
        structuredData={{
          '@type': 'Movie',
          name: movie.title[lang],
          description: movie.synopsis[lang],
          director: {
            '@type': 'Person',
            name: movie.director,
          },
          genre: movie.genre[lang],
        }}
      />

      <nav aria-label="Breadcrumb" className="text-xs text-[#A8A29E] flex flex-wrap items-center gap-2">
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
        <a
          href={industryPath}
          onClick={(e) => {
            e.preventDefault();
            navigate(industryPath);
          }}
          className="hover:text-[#D4AF37]"
        >
          {industryLabel}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#D4AF37]">{movie.title[lang]}</span>
      </nav>

      <header className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
        <div className="lg:col-span-5">
          <EditorialVisual
            media={movie.image}
            title={movie.title[lang]}
            subtitle={movie.country[lang]}
            priority
          />
          <p className="mt-2 text-xs text-[#A8A29E]">{movie.image.usageRights[lang]}</p>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A29E]">
            <span className="text-[#D4AF37] font-medium">{movie.demoLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{movie.genre[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{movie.country[lang]}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl text-[#F5F3EE]">
            {movie.title[lang]}
          </h1>

          <p className="mt-4 text-base text-[#A8A29E] leading-relaxed">
            {movie.synopsis[lang]}
          </p>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-sm">
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.releaseDate}</dt>
              <dd className="mt-1 text-[#F5F3EE] font-medium">{movie.releaseDateLabel[lang]}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.country}</dt>
              <dd className="mt-1 text-[#F5F3EE]">{movie.country[lang]}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.runtime}</dt>
              <dd className="mt-1 text-[#F5F3EE] font-mono-tabular">
                {movie.runtimeMinutes} {t.detail.minutes}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.editorialReview}</dt>
              <dd className="mt-1 text-[#F5F3EE] font-mono-tabular inline-flex items-center gap-1">
                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" aria-hidden="true" />
                {movie.rating.toFixed(1)} {t.cards.ratingOutOf5}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10">
        <div className="lg:col-span-8 space-y-12">
          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.editorialReview}
            </h2>
            <p className="mt-4 text-base text-[#F5F3EE]/90 leading-relaxed max-w-prose">
              {movie.review[lang]}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10 mb-5">
              {t.detail.officialTrailer}
            </h2>
            <TrailerPlayer
              youtubeId={movie.trailer.youtubeId}
              title={movie.trailer.title[lang]}
              officialChannelUrl={movie.trailer.officialChannelUrl}
              availabilityNote={movie.trailer.availabilityNote[lang]}
            />
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-[#12141A] border border-white/10 p-6">
            <h2 className="font-display text-xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.castAndCrew}
            </h2>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-[#A8A29E]">{t.detail.director}</span>
              <span className="text-[#F5F3EE] font-medium">{movie.director}</span>
            </div>
            <ul className="mt-5 pt-4 border-t border-white/10 space-y-3">
              {movie.cast.map((member) => (
                <li key={member.name} className="text-sm">
                  <span className="text-[#F5F3EE] font-medium">
                    {lang === 'ur' ? member.nameUr : member.name}
                  </span>
                  <p className="text-xs text-[#A8A29E]">{member.role[lang]}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#12141A] border border-white/10 p-6">
            <h2 className="font-display text-xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.officialPlatforms}
            </h2>
            <ul className="mt-4 space-y-3">
              {movie.officialViewingLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-[#D4AF37] hover:text-[#E5C158]"
                  >
                    <span>{link.label[lang]}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <AdSlot placement="desktopSidebar" />
        </aside>
      </div>

      <AdSlot placement="belowArticle" />

      {relatedMovies.length > 0 && (
        <section className="pt-10 border-t border-white/10">
          <h2 className="font-display text-2xl text-[#F5F3EE] mb-6">{t.detail.relatedMovies}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedMovies.map((rel) => (
              <MovieCard key={rel.id} movie={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
