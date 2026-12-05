import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const { lang, toggleLang, t, currentPath, navigate } = useApp();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const primaryLinks = [
    { path: '/', label: t.nav.home },
    { path: '/pakistani-dramas', label: t.nav.pakistaniDramas },
    { path: '/pakistani-movies', label: t.nav.pakistaniMovies },
    { path: '/reviews', label: t.nav.reviews },
  ];

  const allNavLinks = [
    { path: '/', label: t.nav.home },
    { path: '/pakistani-dramas', label: t.nav.pakistaniDramas },
    { path: '/pakistani-movies', label: t.nav.pakistaniMovies },
    { path: '/bollywood', label: t.nav.bollywood },
    { path: '/hollywood', label: t.nav.hollywood },
    { path: '/celebrity-news', label: t.nav.celebrityNews },
    { path: '/reviews', label: t.nav.reviews },
    { path: '/upcoming-releases', label: t.nav.upcomingReleases },
    { path: '/trailers', label: t.nav.trailers },
    { path: '/about', label: t.nav.about },
    { path: '/contact', label: t.nav.contact },
  ];

  const moreLinks = allNavLinks.slice(4);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (path: string) => {
    setMoreOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0C10]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F3EE] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          {lang === 'en' ? (
            <>
              DramaZone <span className="text-[#D4AF37]">PK</span>
            </>
          ) : (
            <span className="text-[#F5F3EE]">
              ڈرامہ زون <span className="text-[#D4AF37]">پی کے</span>
            </span>
          )}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm text-[#A8A29E]"
        >
          {primaryLinks.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'text-[#F5F3EE] border-[#D4AF37]'
                    : 'border-transparent hover:text-[#F5F3EE] hover:border-white/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-[#A8A29E] hover:text-[#F5F3EE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>{t.nav.more}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div className="absolute end-0 mt-3 w-56 bg-[#12141A] border border-white/10 shadow-2xl py-2 z-50">
                {moreLinks.map((item) => (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.path);
                    }}
                    className={`block px-4 py-2 text-sm text-start transition-colors ${
                      currentPath === item.path
                        ? 'text-[#D4AF37] bg-white/5'
                        : 'text-[#F5F3EE]/90 hover:bg-white/5 hover:text-[#D4AF37]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="my-1.5 border-t border-white/10" />
                <a
                  href="/search"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/search');
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-[#A8A29E] hover:bg-white/5 hover:text-[#F5F3EE]"
                >
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.nav.search}</span>
                </a>
                <a
                  href="/editorial-studio"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/editorial-studio');
                  }}
                  className="block px-4 py-2 text-sm text-[#A8A29E] hover:bg-white/5 hover:text-[#F5F3EE]"
                >
                  {t.nav.studio}
                </a>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language Toggle (Primary Action) + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide bg-[#181B22] border border-[#D4AF37]/40 text-[#F5F3EE] hover:border-[#D4AF37] hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>{lang === 'en' ? 'اردو' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 text-[#F5F3EE] border border-white/10 hover:border-[#D4AF37]/50 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-white/10 bg-[#12141A] max-h-[75vh] overflow-y-auto px-4 py-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {allNavLinks.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`px-3 py-2.5 text-sm text-start transition-colors ${
                    isActive
                      ? 'text-[#D4AF37] bg-white/5 font-medium'
                      : 'text-[#F5F3EE]/90 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/search"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/search');
              }}
              className="px-3 py-2.5 text-sm text-[#A8A29E] hover:text-[#F5F3EE] hover:bg-white/5 flex items-center gap-2"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.search}</span>
            </a>
            <a
              href="/editorial-studio"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/editorial-studio');
              }}
              className="px-3 py-2.5 text-sm text-[#A8A29E] hover:text-[#F5F3EE] hover:bg-white/5"
            >
              {t.nav.studio}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
