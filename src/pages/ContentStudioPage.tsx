import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AdSlot } from '../components/AdSlot';
import { SeoHead } from '../components/SeoHead';

type ContentKind = 'article' | 'drama' | 'movie';

export const ContentStudioPage: React.FC = () => {
  const { lang, t } = useApp();
  const [kind, setKind] = useState<ContentKind>('article');
  const [titleEn, setTitleEn] = useState('New Pakistani Drama Editorial Feature');
  const [titleUr, setTitleUr] = useState('نیا پاکستانی ڈرامہ اداری مضمون');
  const [slug, setSlug] = useState('new-pakistani-drama-feature');
  const [authorOrChannel, setAuthorOrChannel] = useState('Amina Siddiqui');
  const [year, setYear] = useState('2026');
  const [summaryEn, setSummaryEn] = useState(
    'Original editorial analysis written in clear prose without copied press releases.'
  );
  const [summaryUr, setSummaryUr] = useState(
    'اصل اداری تجزیہ جو قارئین کے لیے بامقصد اور مستند معلومات فراہم کرتا ہے۔'
  );
  const [copied, setCopied] = useState(false);
  const [inspectAds, setInspectAds] = useState(false);

  const generatedJson = useMemo(() => {
    if (kind === 'article') {
      return JSON.stringify(
        {
          id: `article-${Date.now()}`,
          slug: slug || 'untitled-article',
          isDemo: false,
          demoLabel: { en: 'Original Editorial', ur: 'اصل اداری مضمون' },
          contentType: 'review',
          category: 'pakistani-dramas',
          title: { en: titleEn, ur: titleUr },
          excerpt: { en: summaryEn, ur: summaryUr },
          author: {
            name: authorOrChannel,
            role: { en: 'Editorial Contributor', ur: 'اداری مصنف' },
          },
          publishedAt: `${year}-03-15`,
          updatedAt: `${year}-03-15`,
          readingTimeMinutes: 5,
          isPopular: false,
          image: {
            alt: { en: titleEn, ur: titleUr },
            usageRights: {
              en: 'Original DramaZone PK Graphic or Verified Licensed Asset',
              ur: 'ڈرامہ زون پی کے کا اصل یا لائسنس یافتہ بصری مواد',
            },
            motif: 'stage',
          },
          sections: [
            {
              id: 'overview',
              heading: { en: 'Editorial Overview', ur: 'اداری جائزہ' },
              body: { en: summaryEn, ur: summaryUr },
            },
          ],
          internalLinks: [],
          relatedArticleSlugs: [],
          seo: {
            title: { en: `${titleEn} | DramaZone PK`, ur: `${titleUr} | ڈرامہ زون پی کے` },
            description: { en: summaryEn, ur: summaryUr },
          },
        },
        null,
        2
      );
    }

    if (kind === 'drama') {
      return JSON.stringify(
        {
          id: `drama-${Date.now()}`,
          slug: slug || 'untitled-drama',
          isDemo: false,
          demoLabel: { en: 'Verified Drama Guide', ur: 'مستند ڈرامہ گائیڈ' },
          title: { en: titleEn, ur: titleUr },
          genre: { en: 'Social Drama', ur: 'سماجی ڈرامہ' },
          channel: { en: authorOrChannel, ur: authorOrChannel },
          productionHouse: 'Official Studio Name',
          releaseYear: Number(year) || 2026,
          status: 'airing',
          totalEpisodes: 24,
          schedule: { en: 'Verified Weekly Schedule', ur: 'تصدیق شدہ ہفتہ وار اوقات' },
          rating: 4.5,
          image: {
            alt: { en: titleEn, ur: titleUr },
            usageRights: { en: 'Original Editorial Card', ur: 'اصل اداری کارڈ' },
            motif: 'drama',
          },
          synopsis: { en: summaryEn, ur: summaryUr },
          reviewVerdict: { en: summaryEn, ur: summaryUr },
          cast: [],
          crew: { director: 'Director Name', writer: 'Writer Name' },
          episodes: [],
          trailer: {
            youtubeId: '',
            title: { en: `${titleEn} Official Trailer`, ur: `${titleUr} آفیشل ٹریلر` },
            officialChannelUrl: 'https://www.youtube.com/',
            availabilityNote: {
              en: 'Add verified YouTube ID only when embedding is enabled.',
              ur: 'صرف تصدیق شدہ یوٹیوب آئی ڈی شامل کریں۔',
            },
          },
          officialLinks: [],
          relatedDramaSlugs: [],
          seo: {
            title: { en: `${titleEn} — Cast & Episodes | DramaZone PK`, ur: `${titleUr} | ڈرامہ زون پی کے` },
            description: { en: summaryEn, ur: summaryUr },
          },
        },
        null,
        2
      );
    }

    return JSON.stringify(
      {
        id: `movie-${Date.now()}`,
        slug: slug || 'untitled-movie',
        isDemo: false,
        demoLabel: { en: 'Film Review', ur: 'فلمی تبصرہ' },
        industry: 'pakistani-movies',
        title: { en: titleEn, ur: titleUr },
        releaseDateLabel: { en: year, ur: year },
        releaseYear: Number(year) || 2026,
        country: { en: 'Pakistan', ur: 'پاکستان' },
        genre: { en: 'Drama', ur: 'ڈرامہ' },
        runtimeMinutes: 130,
        rating: 4.4,
        image: {
          alt: { en: titleEn, ur: titleUr },
          usageRights: { en: 'Original Editorial Card', ur: 'اصل اداری کارڈ' },
          motif: 'cinema',
        },
        director: authorOrChannel,
        cast: [],
        synopsis: { en: summaryEn, ur: summaryUr },
        review: { en: summaryEn, ur: summaryUr },
        trailer: {
          youtubeId: '',
          title: { en: `${titleEn} Official Trailer`, ur: `${titleUr} آفیشل ٹریلر` },
          officialChannelUrl: 'https://www.youtube.com/',
          availabilityNote: {
            en: 'Official verified trailer only.',
            ur: 'صرف تصدیق شدہ آفیشل ٹریلر۔',
          },
        },
        officialViewingLinks: [],
        relatedMovieSlugs: [],
        seo: {
          title: { en: `${titleEn} — Review | DramaZone PK`, ur: `${titleUr} | ڈرامہ زون پی کے` },
          description: { en: summaryEn, ur: summaryUr },
        },
      },
      null,
      2
    );
  }, [kind, titleEn, titleUr, slug, authorOrChannel, year, summaryEn, summaryUr]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedJson);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug || 'entry'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SeoHead
        title={`${t.nav.studio} | ${t.brandName}`}
        description="Local JSON content generator, GitHub redeploy workflow, AdSense placement inspector, and original content strategy for DramaZone PK."
      />

      <header className="pb-8 border-b border-white/10">
        <p className="text-xs uppercase tracking-widest text-[#D4AF37]">
          Static Git-Based Workflow · No Server Database
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl text-[#F5F3EE]">
          {t.nav.studio}
        </h1>
        <p className="mt-3 text-base text-[#A8A29E] max-w-3xl leading-relaxed">
          {lang === 'en'
            ? 'Draft bilingual content entries locally and export valid JSON ready to paste into src/content/articles.json, dramas.json, or movies.json before committing to GitHub and redeploying on Cloudflare Pages.'
            : 'مقامی طور پر انگریزی اور اردو مواد تیار کریں اور src/content/ کی فائلوں میں شامل کر کے گٹ ہب کے ذریعے کلاؤڈ فلیئر پیجز پر شائع کریں۔'}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Local JSON Draft Form */}
        <section className="lg:col-span-6 bg-[#12141A] border border-white/10 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <h2 className="font-display text-xl text-[#F5F3EE]">Draft Content Entry</h2>
            <div className="flex gap-1 bg-[#0B0C10] p-1 border border-white/10">
              {(['article', 'drama', 'movie'] as ContentKind[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setKind(item)}
                  className={`px-3 py-1 text-xs capitalize ${
                    kind === item ? 'bg-[#D4AF37] text-[#0B0C10] font-semibold' : 'text-[#A8A29E]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-[#A8A29E] mb-1.5">English Title</label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm text-[#F5F3EE]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A8A29E] mb-1.5">Urdu Title (اردو عنوان)</label>
              <input
                dir="rtl"
                type="text"
                value={titleUr}
                onChange={(e) => setTitleUr(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm text-[#F5F3EE]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-[#A8A29E] mb-1.5">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm font-mono-tabular text-[#F5F3EE]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A8A29E] mb-1.5">
                {kind === 'article' ? 'Author' : kind === 'drama' ? 'Channel' : 'Director'}
              </label>
              <input
                type="text"
                value={authorOrChannel}
                onChange={(e) => setAuthorOrChannel(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm text-[#F5F3EE]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#A8A29E] mb-1.5">Release Year</label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm font-mono-tabular text-[#F5F3EE]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#A8A29E] mb-1.5">English Summary / Excerpt</label>
            <textarea
              rows={3}
              value={summaryEn}
              onChange={(e) => setSummaryEn(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm text-[#F5F3EE]"
            />
          </div>

          <div>
            <label className="block text-xs text-[#A8A29E] mb-1.5">Urdu Summary (اردو خلاصہ)</label>
            <textarea
              dir="rtl"
              rows={3}
              value={summaryUr}
              onChange={(e) => setSummaryUr(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 px-3 py-2 text-sm text-[#F5F3EE]"
            />
          </div>
        </section>

        {/* Exported JSON Output */}
        <section className="lg:col-span-6 bg-[#12141A] border border-white/10 p-6 flex flex-col">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
            <h2 className="font-display text-xl text-[#F5F3EE]">
              Ready-to-Commit JSON ({kind === 'article' ? 'articles.json' : kind === 'drama' ? 'dramas.json' : 'movies.json'})
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 bg-[#0B0C10] border border-white/15 text-xs text-[#F5F3EE] hover:border-[#D4AF37] inline-flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="px-3 py-1.5 bg-[#D4AF37] text-[#0B0C10] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <pre className="mt-4 flex-1 bg-[#0B0C10] border border-white/10 p-4 text-xs font-mono-tabular text-[#A8A29E] overflow-auto max-h-[380px]">
            {generatedJson}
          </pre>
        </section>
      </div>

      {/* AdSense 5-Placement Layout Inspector */}
      <section className="mt-12 bg-[#12141A] border border-white/10 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-2xl text-[#F5F3EE]">
              Google AdSense Slot Inspector
            </h2>
            <p className="mt-1 text-sm text-[#A8A29E]">
              All 5 slots remain inactive in production until real IDs are added in{' '}
              <code className="text-[#D4AF37]">src/config/adsense.ts</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setInspectAds((v) => !v)}
            className="px-4 py-2 border border-[#D4AF37]/50 text-xs text-[#F5F3EE] hover:border-[#D4AF37] inline-flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-[#D4AF37]" />
            <span>{inspectAds ? 'Hide Slot Wireframes' : 'Inspect All 5 Placements'}</span>
          </button>
        </div>

        {inspectAds && (
          <div className="mt-4 space-y-2">
            <AdSlot placement="belowHero" inspectLayout />
            <AdSlot placement="betweenSections" inspectLayout />
            <AdSlot placement="desktopSidebar" inspectLayout />
            <AdSlot placement="betweenCards" inspectLayout />
            <AdSlot placement="belowArticle" inspectLayout />
          </div>
        )}
      </section>

      {/* Editorial Strategy for Original Content & AdSense Readiness */}
      <section className="mt-12 bg-[#12141A] border border-white/10 p-6 space-y-4">
        <h2 className="font-display text-2xl text-[#F5F3EE]">
          Editorial Strategy for Original Content
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#A8A29E] leading-relaxed">
          <div>
            <h3 className="text-[#F5F3EE] font-semibold mb-2">1. Replace Demo Entries First</h3>
            <p>
              Before applying to AdSense, replace the 12 clearly labeled demonstration entries in{' '}
              <code className="text-[#D4AF37]">src/content/</code> with 25–30 original, in-depth
              Pakistani drama reviews, episode recaps, and film essays.
            </p>
          </div>
          <div>
            <h3 className="text-[#F5F3EE] font-semibold mb-2">2. Bilingual Originality</h3>
            <p>
              Provide genuine 600+ word commentary in both English and natural Urdu script. Never
              copy plot synopses word-for-word from Wikipedia, IMDb, or broadcaster descriptions.
            </p>
          </div>
          <div>
            <h3 className="text-[#F5F3EE] font-semibold mb-2">3. Legal Media & Compliance</h3>
            <p>
              Use custom editorial graphics or properly licensed photography with attribution, link
              exclusively to official YouTube channels/cinemas, and keep ad density moderate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
