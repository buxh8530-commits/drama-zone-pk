import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { lang, toggleLang, t, navigate } = useApp();

  const publicationLinks = [
    { path: '/pakistani-dramas', label: t.nav.pakistaniDramas },
    { path: '/pakistani-movies', label: t.nav.pakistaniMovies },
    { path: '/bollywood', label: t.nav.bollywood },
    { path: '/hollywood', label: t.nav.hollywood },
    { path: '/celebrity-news', label: t.nav.celebrityNews },
    { path: '/reviews', label: t.nav.reviews },
    { path: '/upcoming-releases', label: t.nav.upcomingReleases },
    { path: '/trailers', label: t.nav.trailers },
  ];

  const legalLinks = [
    { path: '/about', label: t.nav.about },
    { path: '/contact', label: t.nav.contact },
    { path: '/privacy-policy', label: t.footer.privacyPolicy },
    { path: '/disclaimer', label: t.footer.disclaimer },
    { path: '/terms', label: t.footer.terms },
    { path: '/editorial-studio', label: t.footer.editorialStudio },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#08090C] text-[#A8A29E] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-display text-2xl font-semibold text-[#F5F3EE]"
            >
              {t.brandName}
            </a>
            <p className="mt-2 text-sm text-[#D4AF37]">{t.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed max-w-md">{t.footer.mission}</p>
            <button
              type="button"
              onClick={toggleLang}
              className="mt-5 px-4 py-2 text-xs font-medium border border-white/15 text-[#F5F3EE] hover:border-[#D4AF37] hover:text-[#E5C158] transition-colors"
            >
              {lang === 'en' ? 'اردو ورژن پڑھیں' : 'Switch to English'}
            </button>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#F5F3EE] mb-4">
              {t.footer.sectionsTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {publicationLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#F5F3EE] mb-4">
              {t.footer.legalTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {legalLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 space-y-3 text-xs text-[#A8A29E]/90">
          <p>{t.footer.demoBanner}</p>
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
