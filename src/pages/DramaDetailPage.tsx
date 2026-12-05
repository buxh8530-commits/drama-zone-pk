import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { dramas, getDramaBySlug } from '../content';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { DramaCard } from '../components/Cards';
import { EditorialVisual } from '../components/EditorialVisual';
import { SeoHead } from '../components/SeoHead';
import { TrailerPlayer } from '../components/TrailerPlayer';
import { NotFoundPage } from './StaticPages';

export const DramaDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, t, navigate } = useApp();
  const drama = getDramaBySlug(slug);

  if (!drama) {
    return <NotFoundPage />;
  }

  const relatedDramas = dramas.filter(
    (d) => drama.relatedDramaSlugs.includes(d.slug) || (d.slug !== drama.slug && d.status === drama.status)
  ).slice(0, 2);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <SeoHead
        title={drama.seo.title[lang]}
        description={drama.seo.description[lang]}
        type="article"
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: t.nav.pakistaniDramas, path: '/pakistani-dramas' },
          { name: drama.title[lang], path: `/dramas/${drama.slug}` },
        ]}
        structuredData={{
          '@type': 'TVSeries',
          name: drama.title[lang],
          description: drama.synopsis[lang],
          genre: drama.genre[lang],
          numberOfEpisodes: drama.totalEpisodes,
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
          href="/pakistani-dramas"
          onClick={(e) => {
            e.preventDefault();
            navigate('/pakistani-dramas');
          }}
          className="hover:text-[#D4AF37]"
        >
          {t.nav.pakistaniDramas}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#D4AF37]">{drama.title[lang]}</span>
      </nav>

      <header className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
        <div className="lg:col-span-5">
          <EditorialVisual
            media={drama.image}
            title={drama.title[lang]}
            subtitle={drama.channel[lang]}
            priority
          />
          <p className="mt-2 text-xs text-[#A8A29E]">{drama.image.usageRights[lang]}</p>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A29E]">
            <span className="text-[#D4AF37] font-medium">{drama.demoLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{drama.genre[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{drama.releaseYear}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl text-[#F5F3EE]">
            {drama.title[lang]}
          </h1>

          <p className="mt-4 text-base text-[#A8A29E] leading-relaxed">
            {drama.synopsis[lang]}
          </p>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-sm">
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.channelInfo}</dt>
              <dd className="mt-1 text-[#F5F3EE] font-medium">{drama.channel[lang]}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.cards.episodes}</dt>
              <dd className="mt-1 text-[#F5F3EE] font-mono-tabular">{drama.totalEpisodes}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.editorialReview}</dt>
              <dd className="mt-1 text-[#F5F3EE] font-mono-tabular inline-flex items-center gap-1">
                <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" aria-hidden="true" />
                {drama.rating.toFixed(1)} {t.cards.ratingOutOf5}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#A8A29E]">{t.detail.schedule}</dt>
              <dd className="mt-1 text-[#F5F3EE] text-xs">{drama.schedule[lang]}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10">
        <div className="lg:col-span-8 space-y-12">
          {/* Editorial Review */}
          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.editorialReview}
            </h2>
            <p className="mt-4 text-base text-[#F5F3EE]/90 leading-relaxed max-w-prose">
              {drama.reviewVerdict[lang]}
            </p>
          </section>

          {/* Episode Summaries */}
          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.episodeSummaries}
            </h2>
            <div className="mt-6 space-y-5">
              {drama.episodes.map((ep) => (
                <div key={ep.episodeNumber} className="p-5 bg-[#12141A] border border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D4AF37]">
                    <span className="font-mono-tabular">{ep.airLabel[lang]}</span>
                    <span className="text-[#A8A29E]">{drama.productionHouse}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl text-[#F5F3EE]">
                    {ep.episodeNumber}. {ep.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-[#A8A29E] leading-relaxed">{ep.summary[lang]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Official Trailer */}
          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10 mb-5">
              {t.detail.officialTrailer}
            </h2>
            <TrailerPlayer
              youtubeId={drama.trailer.youtubeId}
              title={drama.trailer.title[lang]}
              officialChannelUrl={drama.trailer.officialChannelUrl}
              availabilityNote={drama.trailer.availabilityNote[lang]}
            />
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-[#12141A] border border-white/10 p-6">
            <h2 className="font-display text-xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.castAndCrew}
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#A8A29E]">{t.detail.director}</span>
                <span className="text-[#F5F3EE] text-end">{drama.crew.director}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#A8A29E]">{t.detail.writer}</span>
                <span className="text-[#F5F3EE] text-end">{drama.crew.writer}</span>
              </div>
            </div>
            <ul className="mt-5 pt-4 border-t border-white/10 space-y-3">
              {drama.cast.map((member) => (
                <li key={member.name} className="text-sm">
                  {member.celebritySlug ? (
                    <a
                      href={`/celebrities/${member.celebritySlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/celebrities/${member.celebritySlug}`);
                      }}
                      className="text-[#D4AF37] hover:text-[#E5C158] font-medium"
                    >
                      {lang === 'ur' ? member.nameUr : member.name}
                    </a>
                  ) : (
                    <span className="text-[#F5F3EE] font-medium">
                      {lang === 'ur' ? member.nameUr : member.name}
                    </span>
                  )}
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
              {drama.officialLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-[#D4AF37] hover:text-[#E5C158] py-1"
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

      {relatedDramas.length > 0 && (
        <section className="pt-10 border-t border-white/10">
          <h2 className="font-display text-2xl text-[#F5F3EE] mb-6">{t.detail.relatedDramas}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedDramas.map((rel) => (
              <DramaCard key={rel.id} drama={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
