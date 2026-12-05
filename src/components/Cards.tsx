import React from 'react';
import { Star } from 'lucide-react';
import type { ArticleEntry, CelebrityEntry, DramaEntry, MovieEntry } from '../content/schemas';
import { useApp } from '../context/AppContext';
import { EditorialVisual } from './EditorialVisual';

export const DramaCard: React.FC<{ drama: DramaEntry }> = ({ drama }) => {
  const { lang, t, navigate } = useApp();

  return (
    <article className="group bg-[#12141A] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col">
      <a
        href={`/dramas/${drama.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/dramas/${drama.slug}`);
        }}
        className="block flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <EditorialVisual
          media={drama.image}
          title={drama.title[lang]}
          subtitle={drama.channel[lang]}
        />
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A8A29E]">
            <span className="text-[#D4AF37]">{drama.demoLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{drama.genre[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{drama.releaseYear}</span>
          </div>
          <h3 className="mt-2.5 font-display text-xl text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors leading-snug">
            {drama.title[lang]}
          </h3>
          <p className="mt-2 text-sm text-[#A8A29E] line-clamp-2 leading-relaxed">
            {drama.synopsis[lang]}
          </p>
          <div className="mt-auto pt-4 flex items-center justify-between text-xs text-[#A8A29E] border-t border-white/10">
            <span>
              <span className="font-mono-tabular">{drama.totalEpisodes}</span> {t.cards.episodes}
            </span>
            <span className="inline-flex items-center gap-1 text-[#F5F3EE] font-mono-tabular">
              <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" aria-hidden="true" />
              {drama.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </a>
    </article>
  );
};

export const MovieCard: React.FC<{ movie: MovieEntry }> = ({ movie }) => {
  const { lang, t, navigate } = useApp();

  return (
    <article className="group bg-[#12141A] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col">
      <a
        href={`/movies/${movie.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/movies/${movie.slug}`);
        }}
        className="block flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <EditorialVisual
          media={movie.image}
          title={movie.title[lang]}
          subtitle={movie.country[lang]}
        />
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A8A29E]">
            <span className="text-[#D4AF37]">{movie.demoLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{movie.country[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{movie.releaseYear}</span>
          </div>
          <h3 className="mt-2.5 font-display text-xl text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors leading-snug">
            {movie.title[lang]}
          </h3>
          <p className="mt-2 text-sm text-[#A8A29E] line-clamp-2 leading-relaxed">
            {movie.synopsis[lang]}
          </p>
          <div className="mt-auto pt-4 flex items-center justify-between text-xs text-[#A8A29E] border-t border-white/10">
            <span>{movie.genre[lang]}</span>
            <span className="inline-flex items-center gap-1 text-[#F5F3EE] font-mono-tabular">
              <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" aria-hidden="true" />
              {movie.rating.toFixed(1)} {t.cards.ratingOutOf5}
            </span>
          </div>
        </div>
      </a>
    </article>
  );
};

export const ArticleCard: React.FC<{ article: ArticleEntry }> = ({ article }) => {
  const { lang, t, navigate } = useApp();

  return (
    <article className="group bg-[#12141A] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col">
      <a
        href={`/articles/${article.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/articles/${article.slug}`);
        }}
        className="block flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <EditorialVisual
          media={article.image}
          title={article.title[lang]}
          subtitle={article.author.name}
        />
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A8A29E]">
            <span className="text-[#D4AF37]">{article.demoLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-mono-tabular">{article.readingTimeMinutes}</span>{' '}
              {t.cards.minRead}
            </span>
          </div>
          <h3 className="mt-2.5 font-display text-xl text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors leading-snug">
            {article.title[lang]}
          </h3>
          <p className="mt-2 text-sm text-[#A8A29E] line-clamp-3 leading-relaxed">
            {article.excerpt[lang]}
          </p>
          <div className="mt-auto pt-4 flex items-center justify-between text-xs text-[#A8A29E] border-t border-white/10">
            <span>{article.author.name}</span>
            <span className="text-[#D4AF37]">{t.cards.readMore}</span>
          </div>
        </div>
      </a>
    </article>
  );
};

export const CelebrityCard: React.FC<{ celebrity: CelebrityEntry }> = ({ celebrity }) => {
  const { lang, t, navigate } = useApp();

  return (
    <article className="group bg-[#12141A] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col">
      <a
        href={`/celebrities/${celebrity.slug}`}
        onClick={(e) => {
          e.preventDefault();
          navigate(`/celebrities/${celebrity.slug}`);
        }}
        className="block flex-1 flex flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <div className="text-xs text-[#D4AF37]">{celebrity.verifiedNotice[lang]}</div>
        <h3 className="mt-2 font-display text-2xl text-[#F5F3EE] group-hover:text-[#E5C158] transition-colors">
          {celebrity.name[lang]}
        </h3>
        <div className="mt-1 text-xs text-[#A8A29E] flex items-center gap-2">
          <span>{celebrity.profession[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{celebrity.hometown[lang]}</span>
        </div>
        <p className="mt-3 text-sm text-[#A8A29E] line-clamp-3 leading-relaxed">
          {celebrity.biography[lang]}
        </p>
        <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#A8A29E]">
          <span>
            {celebrity.knownWorks.slice(0, 2).map((w) => w.title).join(' · ')}
          </span>
          <span className="text-[#D4AF37] whitespace-nowrap">{t.cards.viewProfile}</span>
        </div>
      </a>
    </article>
  );
};
