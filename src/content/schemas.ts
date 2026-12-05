export type Language = 'en' | 'ur';

export interface LocalizedText {
  en: string;
  ur: string;
}

export interface MediaAsset {
  src?: string;
  alt: LocalizedText;
  usageRights: LocalizedText;
  motif: 'drama' | 'cinema' | 'bollywood' | 'hollywood' | 'portrait' | 'stage';
}

export interface OfficialLink {
  label: LocalizedText;
  url: string;
  platformType: 'youtube' | 'broadcaster' | 'streaming' | 'cinema';
}

export interface CastMember {
  name: string;
  nameUr: string;
  role: LocalizedText;
  celebritySlug?: string;
}

export interface EpisodeSummary {
  episodeNumber: number;
  title: LocalizedText;
  airLabel: LocalizedText;
  summary: LocalizedText;
}

export interface SeoMetadata {
  title: LocalizedText;
  description: LocalizedText;
}

export interface DramaEntry {
  id: string;
  slug: string;
  isDemo: boolean;
  demoLabel: LocalizedText;
  title: LocalizedText;
  genre: LocalizedText;
  channel: LocalizedText;
  productionHouse: string;
  releaseYear: number;
  status: 'airing' | 'completed' | 'upcoming-demo';
  totalEpisodes: number;
  schedule: LocalizedText;
  rating: number;
  trendingRank?: number;
  image: MediaAsset;
  synopsis: LocalizedText;
  reviewVerdict: LocalizedText;
  cast: CastMember[];
  crew: {
    director: string;
    writer: string;
  };
  episodes: EpisodeSummary[];
  trailer: {
    youtubeId?: string;
    title: LocalizedText;
    officialChannelUrl: string;
    availabilityNote: LocalizedText;
  };
  officialLinks: OfficialLink[];
  relatedDramaSlugs: string[];
  seo: SeoMetadata;
}

export interface MovieEntry {
  id: string;
  slug: string;
  isDemo: boolean;
  demoLabel: LocalizedText;
  industry: 'pakistani-movies' | 'bollywood' | 'hollywood';
  title: LocalizedText;
  releaseDateLabel: LocalizedText;
  releaseYear: number;
  country: LocalizedText;
  genre: LocalizedText;
  runtimeMinutes: number;
  rating: number;
  isUpcoming?: boolean;
  image: MediaAsset;
  director: string;
  cast: CastMember[];
  synopsis: LocalizedText;
  review: LocalizedText;
  trailer: {
    youtubeId?: string;
    title: LocalizedText;
    officialChannelUrl: string;
    availabilityNote: LocalizedText;
  };
  officialViewingLinks: OfficialLink[];
  relatedMovieSlugs: string[];
  seo: SeoMetadata;
}

export interface ArticleSection {
  id: string;
  heading: LocalizedText;
  body: LocalizedText;
}

export interface ArticleEntry {
  id: string;
  slug: string;
  isDemo: boolean;
  demoLabel: LocalizedText;
  contentType: 'reporting' | 'opinion' | 'review' | 'guide';
  category:
    | 'pakistani-dramas'
    | 'pakistani-movies'
    | 'bollywood'
    | 'hollywood'
    | 'celebrity-news'
    | 'reviews'
    | 'upcoming-releases';
  title: LocalizedText;
  excerpt: LocalizedText;
  author: {
    name: string;
    role: LocalizedText;
  };
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  isPopular?: boolean;
  image: MediaAsset;
  sections: ArticleSection[];
  internalLinks: {
    label: LocalizedText;
    path: string;
  }[];
  relatedArticleSlugs: string[];
  seo: SeoMetadata;
}

export interface CelebrityEntry {
  id: string;
  slug: string;
  verifiedNotice: LocalizedText;
  name: LocalizedText;
  profession: LocalizedText;
  birthYear: number;
  hometown: LocalizedText;
  image: MediaAsset;
  biography: LocalizedText;
  careerOverview: LocalizedText;
  knownWorks: {
    title: string;
    year: number;
    medium: 'drama' | 'film';
    roleNote: LocalizedText;
  }[];
  relatedArticleSlugs: string[];
  seo: SeoMetadata;
}

export interface CategoryEntry {
  id: string;
  slug: string;
  path: string;
  name: LocalizedText;
  description: LocalizedText;
}
