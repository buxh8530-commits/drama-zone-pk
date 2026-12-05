/**
 * Google AdSense Configuration for DramaZone PK
 *
 * POLICY & ACTIVATION GUIDE:
 * 1. Keep `enabled` set to `false` until your site has sufficient original
 *    editorial content and receives official Google AdSense approval.
 * 2. Replace `publisherId` with your real `ca-pub-XXXXXXXXXXXXXXXX` ID.
 * 3. Replace each `slotId` below with the corresponding numeric Ad Unit ID
 *    generated inside your Google AdSense dashboard.
 * 4. Never simulate ad clicks, encourage users to click advertisements, or
 *    place ads in a way that overlaps navigation or editorial content.
 */

export type AdPlacementKey =
  | 'belowHero'
  | 'betweenSections'
  | 'desktopSidebar'
  | 'betweenCards'
  | 'belowArticle';

export interface AdSlotConfig {
  id: AdPlacementKey;
  label: string;
  slotId: string;
  format: 'horizontal' | 'rectangle' | 'auto' | 'fluid';
  minHeightClass: string;
}

export interface AdSenseConfig {
  enabled: boolean;
  publisherId: string;
  slots: Record<AdPlacementKey, AdSlotConfig>;
}

export const adsenseConfig: AdSenseConfig = {
  // Disabled by default until real Publisher ID and Ad Slot IDs are configured.
  enabled: false,
  publisherId: '',
  slots: {
    belowHero: {
      id: 'belowHero',
      label: 'Below Homepage Hero (Responsive Leaderboard)',
      slotId: '',
      format: 'horizontal',
      minHeightClass: 'min-h-[90px]',
    },
    betweenSections: {
      id: 'betweenSections',
      label: 'Between Editorial Sections (Responsive In-Feed)',
      slotId: '',
      format: 'auto',
      minHeightClass: 'min-h-[120px]',
    },
    desktopSidebar: {
      id: 'desktopSidebar',
      label: 'Desktop Reading Sidebar (300x250 / 300x600)',
      slotId: '',
      format: 'rectangle',
      minHeightClass: 'min-h-[250px]',
    },
    betweenCards: {
      id: 'betweenCards',
      label: 'Between Archive Cards (Responsive In-Feed)',
      slotId: '',
      format: 'fluid',
      minHeightClass: 'min-h-[100px]',
    },
    belowArticle: {
      id: 'belowArticle',
      label: 'Below Article & Detail Content (Responsive Multiplex)',
      slotId: '',
      format: 'auto',
      minHeightClass: 'min-h-[120px]',
    },
  },
};

export function isAdPlacementActive(placement: AdPlacementKey): boolean {
  if (!adsenseConfig.enabled) return false;
  if (!adsenseConfig.publisherId.startsWith('ca-pub-')) return false;
  return Boolean(adsenseConfig.slots[placement]?.slotId.trim());
}
