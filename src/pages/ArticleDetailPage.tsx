import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { articles, getArticleBySlug } from '../content';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/Cards';
import { EditorialVisual } from '../components/EditorialVisual';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './StaticPages';

export const ArticleDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { lang, toggleLang, t, navigate } = useApp();
  const [copied, setCopied] = useState(false);

  const article = getArticleBySlug(slug);
  if (!article) {
    return <NotFoundPage />;
  }

  const relatedArticles = articles
    .filter((a) => article.relatedArticleSlugs.includes(a.slug) && a.slug !== article.slug)
    .slice(0, 2);

  const contentTypeLabels: Record<typeof article.contentType, { en: string; ur: string }> = {
    reporting: { en: 'Verified Reporting', ur: 'تصدیق شدہ رپورٹنگ' },
    opinion: { en: 'Editorial Opinion', ur: 'اداری رائے' },
    review: { en: 'Critical Review', ur: 'تنقیدی تبصرہ' },
    guide: { en: 'Editorial Guide', ur: 'اداری رہنمائی' },
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = article.title[lang];

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <SeoHead
        title={article.seo.title[lang]}
        description={article.seo.description[lang]}
        type="article"
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: article.title[lang], path: `/articles/${article.slug}` },
        ]}
        structuredData={{
          '@type': 'Article',
          headline: article.title[lang],
          description: article.excerpt[lang],
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          author: {
            '@type': 'Person',
            name: article.author.name,
          },
          publisher: {
            '@type': 'Organization',
            name: 'DramaZone PK',
          },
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
          href={`/${article.category}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/${article.category}`);
          }}
          className="hover:text-[#D4AF37]"
        >
          {article.category}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#D4AF37] line-clamp-1">{article.title[lang]}</span>
      </nav>

      <header className="mt-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A8A29E]">
          <span className="text-[#D4AF37] font-medium">{article.demoLabel[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{contentTypeLabels[article.contentType][lang]}</span>
          <span aria-hidden="true">·</span>
          <span>
            <span className="font-mono-tabular">{article.readingTimeMinutes}</span> {t.cards.minRead}
          </span>
        </div>

        <h1 className="mt-3 font-display text-3xl sm:text-5xl text-[#F5F3EE] leading-tight">
          {article.title[lang]}
        </h1>

        <p className="mt-4 text-lg text-[#A8A29E] leading-relaxed">{article.excerpt[lang]}</p>

        <div className="mt-6 py-4 border-y border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              {t.detail.author}: <strong className="text-[#F5F3EE]">{article.author.name}</strong> (
              {article.author.role[lang]})
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.detail.published}:{' '}
              <time dateTime={article.publishedAt} className="font-mono-tabular text-[#F5F3EE]">
                {article.publishedAt}
              </time>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.detail.updated}:{' '}
              <time dateTime={article.updatedAt} className="font-mono-tabular text-[#F5F3EE]">
                {article.updatedAt}
              </time>
            </span>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="text-xs text-[#D4AF37] hover:text-[#E5C158] underline underline-offset-4"
          >
            {lang === 'en' ? 'Read in اردو' : 'انگریزی میں پڑھیں'}
          </button>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <figure>
            <EditorialVisual
              media={article.image}
              title={article.title[lang]}
              subtitle={article.author.name}
              aspectClass="aspect-[16/9]"
              priority
            />
            <figcaption className="mt-2 text-xs text-[#A8A29E]">
              {article.image.usageRights[lang]}
            </figcaption>
          </figure>

          {/* Table of Contents */}
          {article.sections.length > 1 && (
            <nav
              aria-label={t.detail.tableOfContents}
              className="mt-8 p-5 bg-[#12141A] border border-white/10"
            >
              <h2 className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                {t.detail.tableOfContents}
              </h2>
              <ol className="mt-3 space-y-2 text-sm">
                {article.sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#F5F3EE]/90 hover:text-[#D4AF37] transition-colors flex items-center gap-2"
                    >
                      <span className="font-mono-tabular text-xs text-[#A8A29E]">
                        0{idx + 1}.
                      </span>
                      <span>{sec.heading[lang]}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Article Body */}
          <div className="mt-8 space-y-10 max-w-prose">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl sm:text-3xl text-[#F5F3EE]">
                  {sec.heading[lang]}
                </h2>
                <p className="mt-3 text-base text-[#F5F3EE]/90 leading-relaxed">
                  {sec.body[lang]}
                </p>
              </section>
            ))}
          </div>

          {/* Internal Links */}
          {article.internalLinks.length > 0 && (
            <div className="mt-10 p-5 bg-[#12141A] border border-white/10">
              <h3 className="text-xs uppercase tracking-widest text-[#A8A29E] mb-3">
                {t.sections.relatedContent}
              </h3>
              <ul className="flex flex-wrap gap-4 text-sm">
                {article.internalLinks.map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(link.path);
                      }}
                      className="text-[#D4AF37] hover:text-[#E5C158] underline underline-offset-4"
                    >
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Social Sharing */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[#F5F3EE] inline-flex items-center gap-2">
              <Share2 className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
              {t.detail.shareArticle}
            </span>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-4 py-2 border border-white/15 bg-[#12141A] text-[#F5F3EE] hover:border-[#D4AF37] inline-flex items-center gap-1.5"
              >
                {copied && <Check className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />}
                <span>{copied ? t.detail.linkCopied : t.detail.copyLink}</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-white/15 bg-[#12141A] text-[#F5F3EE] hover:border-[#D4AF37]"
              >
                WhatsApp
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-white/15 bg-[#12141A] text-[#F5F3EE] hover:border-[#D4AF37]"
              >
                X / Twitter
              </a>
            </div>
          </div>

          {/* AdSense Placement 5: Below Article Content */}
          <AdSlot placement="belowArticle" />
        </div>

        <aside className="lg:col-span-4 space-y-8">
          <AdSlot placement="desktopSidebar" />
        </aside>
      </div>

      {relatedArticles.length > 0 && (
        <section className="mt-10 pt-10 border-t border-white/10">
          <h2 className="font-display text-2xl text-[#F5F3EE] mb-6">{t.detail.relatedArticles}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <ArticleCard key={rel.id} article={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
