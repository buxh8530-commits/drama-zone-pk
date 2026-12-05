import articlesData from './articles.json';
import categoriesData from './categories.json';
import celebritiesData from './celebrities.json';
import dramasData from './dramas.json';
import moviesData from './movies.json';
import type {
  ArticleEntry,
  CategoryEntry,
  CelebrityEntry,
  DramaEntry,
  MovieEntry,
} from './schemas';

export const categories = categoriesData as CategoryEntry[];
export const dramas = dramasData as DramaEntry[];
export const movies = moviesData as MovieEntry[];
export const articles = articlesData as ArticleEntry[];
export const celebrities = celebritiesData as CelebrityEntry[];

export function getDramaBySlug(slug: string): DramaEntry | undefined {
  return dramas.find((item) => item.slug === slug);
}

export function getMovieBySlug(slug: string): MovieEntry | undefined {
  return movies.find((item) => item.slug === slug);
}

export function getArticleBySlug(slug: string): ArticleEntry | undefined {
  return articles.find((item) => item.slug === slug);
}

export function getCelebrityBySlug(slug: string): CelebrityEntry | undefined {
  return celebrities.find((item) => item.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryEntry | undefined {
  return categories.find((item) => item.slug === slug);
}
