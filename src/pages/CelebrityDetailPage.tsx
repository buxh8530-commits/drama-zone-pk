import React from 'react';
import { articles, getCelebrityBySlug } from '../content';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/Cards';
import { EditorialVisual } from '../components/EditorialVisual';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './StaticPages';

export const CelebrityDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, t, navigate } = useApp();
  const celebrity = getCelebrityBySlug(slug);

  if (!celebrity) {
    return <NotFoundPage />;
  }

  const relatedArticles = articles.filter((a) =>
    celebrity.relatedArticleSlugs.includes(a.slug)
  );

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <SeoHead
        title={celebrity.seo.title[lang]}
        description={celebrity.seo.description[lang]}
        type="article"
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: t.nav.celebrityNews, path: '/celebrity-news' },
          { name: celebrity.name[lang], path: `/celebrities/${celebrity.slug}` },
        ]}
        structuredData={{
          '@type': 'Person',
          name: celebrity.name[lang],
          description: celebrity.biography[lang],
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
          href="/celebrity-news"
          onClick={(e) => {
            e.preventDefault();
            navigate('/celebrity-news');
          }}
          className="hover:text-[#D4AF37]"
        >
          {t.nav.celebrityNews}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#D4AF37]">{celebrity.name[lang]}</span>
      </nav>

      <header className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
        <div className="lg:col-span-4">
          <EditorialVisual
            media={celebrity.image}
            title={celebrity.name[lang]}
            subtitle={celebrity.profession[lang]}
            aspectClass="aspect-square"
            priority
          />
          <p className="mt-2 text-xs text-[#A8A29E]">{celebrity.image.usageRights[lang]}</p>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-center">
          <span className="text-xs text-[#D4AF37] font-medium">
            {celebrity.verifiedNotice[lang]}
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl text-[#F5F3EE]">
            {celebrity.name[lang]}
          </h1>
          <div className="mt-2 text-sm text-[#A8A29E] flex flex-wrap items-center gap-2">
            <span>{celebrity.profession[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{celebrity.hometown[lang]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{celebrity.birthYear}</span>
          </div>

          <p className="mt-5 text-base text-[#F5F3EE]/90 leading-relaxed max-w-2xl">
            {celebrity.biography[lang]}
          </p>
          <p className="mt-4 text-xs text-[#A8A29E] border-t border-white/10 pt-4">
            {t.detail.privacyNote}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10">
        <div className="lg:col-span-8 space-y-10">
          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.careerOverview}
            </h2>
            <p className="mt-4 text-base text-[#A8A29E] leading-relaxed max-w-prose">
              {celebrity.careerOverview[lang]}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl text-[#F5F3EE] pb-3 border-b border-white/10">
              {t.detail.knownWorks}
            </h2>
            <div className="mt-5 overflow-x-auto border border-white/10">
              <table className="w-full text-sm text-start">
                <thead className="bg-[#12141A] text-xs text-[#A8A29E] border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3 text-start font-medium">{t.cards.year}</th>
                    <th className="px-4 py-3 text-start font-medium">Title</th>
                    <th className="px-4 py-3 text-start font-medium">Role & Medium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {celebrity.knownWorks.map((work) => (
                    <tr key={`${work.title}-${work.year}`} className="bg-[#0B0C10]">
                      <td className="px-4 py-3 font-mono-tabular text-[#D4AF37]">{work.year}</td>
                      <td className="px-4 py-3 font-medium text-[#F5F3EE]">{work.title}</td>
                      <td className="px-4 py-3 text-[#A8A29E]">{work.roleNote[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-8">
          <AdSlot placement="desktopSidebar" />
        </aside>
      </div>

      {relatedArticles.length > 0 && (
        <section className="pt-10 border-t border-white/10">
          <h2 className="font-display text-2xl text-[#F5F3EE] mb-6">{t.detail.relatedArticles}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((art) => (
              <ArticleCard key={art.id} article={art} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
