import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SeoHead } from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const { lang, t, navigate } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <SeoHead
        title={`${t.nav.about} | ${t.brandName}`}
        description={t.footer.mission}
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: t.nav.about, path: '/about' },
        ]}
      />

      <h1 className="font-display text-3xl sm:text-5xl text-[#F5F3EE]">{t.nav.about}</h1>
      <p className="mt-4 text-lg text-[#D4AF37]">{t.tagline}</p>

      <div className="mt-8 space-y-6 text-base text-[#F5F3EE]/90 leading-relaxed">
        {lang === 'en' ? (
          <>
            <p>
              DramaZone PK is an independent Pakistani entertainment publication dedicated to
              original television criticism, domestic and international film reviews, verified
              artist profiles, episode guides, and official trailer curation.
            </p>
            <h2 className="font-display text-2xl text-[#F5F3EE] pt-4">
              Our Editorial Commitments
            </h2>
            <ul className="list-disc ps-6 space-y-2 text-[#A8A29E]">
              <li>
                <strong className="text-[#F5F3EE]">Original Analysis First:</strong> Every episode
                summary, review, and feature essay is written in original editorial prose rather
                than syndicated press releases.
              </li>
              <li>
                <strong className="text-[#F5F3EE]">Zero Piracy Policy:</strong> DramaZone PK never
                hosts, links to, or promotes unauthorized downloads or pirated streams. We link
                strictly to official broadcasters, cinema chains, and verified YouTube channels.
              </li>
              <li>
                <strong className="text-[#F5F3EE]">Verified Reporting vs. Opinion:</strong> Reviews
                and commentary are clearly distinguished from factual cast and release records. We
                do not publish speculative gossip or fabricated release dates.
              </li>
            </ul>
          </>
        ) : (
          <>
            <p>
              ڈرامہ زون پی کے ایک آزاد پاکستانی تفریحی جریدہ ہے جو معیاری ٹی وی تبصروں، ملکی و
              عالمی فلمی جائزوں، تصدیق شدہ فنکار پروفائلز، اقساط کے اصل خلاصوں اور آفیشل ٹریلرز کے
              لیے وقف ہے۔
            </p>
            <h2 className="font-display text-2xl text-[#F5F3EE] pt-4">ہمارے اداری اصول</h2>
            <ul className="list-disc ps-6 space-y-2 text-[#A8A29E]">
              <li>
                <strong className="text-[#F5F3EE]">اصل تحریری مواد:</strong> تمام اقساط کے خلاصے
                اور مضامین اصل زبان میں تحریر کیے جاتے ہیں۔
              </li>
              <li>
                <strong className="text-[#F5F3EE]">پائریسی سے مکمل گریز:</strong> ہم کبھی غیر
                قانونی ڈاؤن لوڈز یا پائریٹڈ اسٹریمنگ فراہم نہیں کرتے، بلکہ صرف آفیشل چینلز اور
                سنیما گھروں کے لنکس دیتے ہیں۔
              </li>
              <li>
                <strong className="text-[#F5F3EE]">مستند معلومات:</strong> ہم افواہوں اور غیر
                تصدیق شدہ اعلانات سے پرہیز کرتے ہیں۔
              </li>
            </ul>
          </>
        )}
      </div>

      <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => navigate('/editorial-studio')}
          className="px-5 py-2.5 bg-[#D4AF37] text-[#0B0C10] text-sm font-semibold hover:bg-[#E5C158] transition-colors"
        >
          {t.nav.studio}
        </button>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="px-5 py-2.5 border border-white/15 text-[#F5F3EE] text-sm hover:border-[#D4AF37]"
        >
          {t.nav.contact}
        </button>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { lang, t } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Editorial Tip / Correction');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <SeoHead
        title={`${t.nav.contact} | ${t.brandName}`}
        description={
          lang === 'en'
            ? 'Contact DramaZone PK for editorial corrections, official press releases, or partnership inquiries.'
            : 'تصحیح، آفیشل پریس ریلیز یا رابطے کے لیے ڈرامہ زون پی کے کی اداری ٹیم کو پیغام بھیجیں۔'
        }
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: t.nav.contact, path: '/contact' },
        ]}
      />

      <h1 className="font-display text-3xl sm:text-5xl text-[#F5F3EE]">{t.nav.contact}</h1>
      <p className="mt-4 text-base text-[#A8A29E] leading-relaxed">
        {lang === 'en'
          ? 'Reach our editorial desk for factual corrections, official broadcaster press kits, or copyright inquiries.'
          : 'معلومات کی تصحیح، آفیشل پریس ریلیز یا کاپی رائٹ سے متعلق سوالات کے لیے ہماری اداری ٹیم سے رابطہ کریں۔'}
      </p>

      <div className="mt-6 p-4 bg-[#12141A] border border-white/10 flex items-center gap-3 text-sm text-[#F5F3EE]">
        <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
        <span>editorial@dramazonepk.example</span>
      </div>

      {submitted ? (
        <div className="mt-8 p-8 bg-[#12141A] border border-[#D4AF37]/40 space-y-3">
          <div className="flex items-center gap-2 text-[#D4AF37] font-semibold">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Message Prepared (Static Site Notice)'
                : 'پیغام تیار کر لیا گیا (اسٹیٹک ویب سائٹ وضاحت)'}
            </span>
          </div>
          <p className="text-sm text-[#A8A29E] leading-relaxed">
            {lang === 'en'
              ? 'Because DramaZone PK runs as a static-first site on Cloudflare Pages without a paid backend server, you can send this draft directly via your email client or connect a free form endpoint such as Formspree or Cloudflare Workers.'
              : 'چونکہ ڈرامہ زون پی کے بغیر کسی پیڈ بیک اینڈ سرور کے کلاؤڈ فلیئر پیجز پر چلتی ہے، آپ یہ پیغام براہِ راست ای میل یا مفت فارم سروس کے ذریعے ارسال کر سکتے ہیں۔'}
          </p>
          <a
            href={`mailto:editorial@dramazonepk.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
            className="inline-block mt-2 px-5 py-2.5 bg-[#D4AF37] text-[#0B0C10] text-sm font-semibold"
          >
            {lang === 'en' ? 'Open in Email App' : 'ای میل ایپ میں کھولیں'}
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5 bg-[#12141A] border border-white/10 p-6 sm:p-8">
          <div>
            <label htmlFor="contact-name" className="block text-xs text-[#A8A29E] mb-2">
              {lang === 'en' ? 'Your Name' : 'آپ کا نام'}
            </label>
            <input
              id="contact-name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 px-4 py-2.5 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs text-[#A8A29E] mb-2">
              {lang === 'en' ? 'Email Address' : 'ای میل ایڈریس'}
            </label>
            <input
              id="contact-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 px-4 py-2.5 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-xs text-[#A8A29E] mb-2">
              {lang === 'en' ? 'Topic' : 'موضوع'}
            </label>
            <select
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 px-4 py-2.5 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="Editorial Tip / Correction">Editorial Correction</option>
              <option value="Official Press Kit">Official Broadcaster Press Kit</option>
              <option value="Copyright Inquiry">Copyright & Permissions</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-xs text-[#A8A29E] mb-2">
              {lang === 'en' ? 'Message' : 'پیغام'}
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-[#0B0C10] border border-white/15 px-4 py-2.5 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#D4AF37] text-[#0B0C10] text-sm font-semibold hover:bg-[#E5C158] transition-colors"
          >
            {lang === 'en' ? 'Prepare Message' : 'پیغام تیار کریں'}
          </button>
        </form>
      )}
    </div>
  );
};

export const LegalPage: React.FC<{ docType: 'privacy' | 'disclaimer' | 'terms' }> = ({
  docType,
}) => {
  const { lang, t } = useApp();

  const titles = {
    privacy: t.footer.privacyPolicy,
    disclaimer: t.footer.disclaimer,
    terms: t.footer.terms,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <SeoHead
        title={`${titles[docType]} | ${t.brandName}`}
        description={`${titles[docType]} for DramaZone PK entertainment publication.`}
        breadcrumbs={[
          { name: t.nav.home, path: '/' },
          { name: titles[docType], path: `/${docType}` },
        ]}
      />

      <h1 className="font-display text-3xl sm:text-5xl text-[#F5F3EE]">{titles[docType]}</h1>
      <div className="mt-8 space-y-6 text-base text-[#A8A29E] leading-relaxed">
        {docType === 'privacy' && (
          <>
            <p className="text-[#F5F3EE]/90">
              {lang === 'en'
                ? 'DramaZone PK respects reader privacy. This static publication stores only your preferred display language (English or Urdu) locally in your browser via localStorage.'
                : 'ڈرامہ زون پی کے قارئین کی پرائیویسی کا احترام کرتا ہے۔ یہ ویب سائٹ صرف آپ کی منتخب کردہ زبان (انگریزی یا اردو) کو آپ کے براؤزر میں محفوظ رکھتی ہے۔'}
            </p>
            <h2 className="font-display text-2xl text-[#F5F3EE]">Google AdSense & Cookies</h2>
            <p>
              When Google AdSense is enabled by the site publisher after formal approval, third-party
              vendors including Google may use cookies to serve ads based on prior visits. Users may
              manage personalized advertising settings via Google Ads Settings. Currently, ad slots
              remain disabled until configured by the site owner.
            </p>
          </>
        )}

        {docType === 'disclaimer' && (
          <>
            <p className="text-[#F5F3EE]/90">
              DramaZone PK is an editorial review, news, and informational publication. We do not host
              video files, full episodes, copyrighted movie downloads, or pirated streams.
            </p>
            <h2 className="font-display text-2xl text-[#F5F3EE]">
              Demonstration Content & Verification Notice
            </h2>
            <p>
              Entries marked as Demonstration Sample are structural showcase entries intended to
              illustrate editorial layouts. Reviews express critical opinions of the named authors,
              while celebrity profiles rely on verified public career records.
            </p>
            <h2 className="font-display text-2xl text-[#F5F3EE]">Advertising & Monetization</h2>
            <p>
              Preparation of responsive AdSense placements does not guarantee AdSense program
              approval or advertising revenue. Editorial independence is maintained across all reviews.
            </p>
          </>
        )}

        {docType === 'terms' && (
          <>
            <p className="text-[#F5F3EE]/90">
              By accessing DramaZone PK, you agree to use its original articles, episode summaries,
              and guides for personal, non-commercial reading.
            </p>
            <h2 className="font-display text-2xl text-[#F5F3EE]">Intellectual Property</h2>
            <p>
              All original prose, Urdu translations, and generated editorial graphics belong to
              DramaZone PK. Official YouTube trailers and external platform links remain the property
              of their respective broadcasters and studios.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC = () => {
  const { t, navigate } = useApp();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <SeoHead title={`404 — ${t.notFound.title} | ${t.brandName}`} description={t.notFound.description} />
      <p className="font-mono-tabular text-sm text-[#D4AF37]">404</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F5F3EE]">{t.notFound.title}</h1>
      <p className="mt-4 text-base text-[#A8A29E] max-w-lg mx-auto leading-relaxed">
        {t.notFound.description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-[#D4AF37] text-[#0B0C10] text-sm font-semibold hover:bg-[#E5C158] transition-colors"
        >
          {t.notFound.backHome}
        </button>
        <button
          type="button"
          onClick={() => navigate('/search')}
          className="px-6 py-3 border border-white/15 text-[#F5F3EE] text-sm hover:border-[#D4AF37]"
        >
          {t.notFound.openSearch}
        </button>
      </div>
    </div>
  );
};
