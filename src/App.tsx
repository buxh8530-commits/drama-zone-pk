import React from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AppProvider, useApp } from './context/AppContext';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { CelebrityDetailPage } from './pages/CelebrityDetailPage';
import { ContentStudioPage } from './pages/ContentStudioPage';
import { DramaDetailPage } from './pages/DramaDetailPage';
import { HomePage } from './pages/HomePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { SearchPage } from './pages/SearchPage';
import { AboutPage, ContactPage, LegalPage, NotFoundPage } from './pages/StaticPages';

const RouteView: React.FC = () => {
  const { currentPath } = useApp();

  if (currentPath === '/') {
    return <HomePage />;
  }

  if (
    currentPath === '/pakistani-dramas' ||
    currentPath === '/pakistani-movies' ||
    currentPath === '/bollywood' ||
    currentPath === '/hollywood' ||
    currentPath === '/celebrity-news' ||
    currentPath === '/reviews' ||
    currentPath === '/upcoming-releases' ||
    currentPath === '/trailers'
  ) {
    return <CategoryPage section={currentPath.slice(1) as Parameters<typeof CategoryPage>[0]['section']} />;
  }

  if (currentPath.startsWith('/dramas/')) {
    return <DramaDetailPage slug={currentPath.replace('/dramas/', '')} />;
  }

  if (currentPath.startsWith('/movies/')) {
    return <MovieDetailPage slug={currentPath.replace('/movies/', '')} />;
  }

  if (currentPath.startsWith('/celebrities/')) {
    return <CelebrityDetailPage slug={currentPath.replace('/celebrities/', '')} />;
  }

  if (currentPath.startsWith('/articles/')) {
    return <ArticleDetailPage slug={currentPath.replace('/articles/', '')} />;
  }

  if (currentPath === '/search') {
    return <SearchPage />;
  }

  if (currentPath === '/about') {
    return <AboutPage />;
  }

  if (currentPath === '/contact') {
    return <ContactPage />;
  }

  if (currentPath === '/privacy-policy') {
    return <LegalPage docType="privacy" />;
  }

  if (currentPath === '/disclaimer') {
    return <LegalPage docType="disclaimer" />;
  }

  if (currentPath === '/terms') {
    return <LegalPage docType="terms" />;
  }

  if (currentPath === '/editorial-studio') {
    return <ContentStudioPage />;
  }

  return <NotFoundPage />;
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-[#0B0C10] text-[#F5F3EE]">
        <Header />
        <main className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}
