import type { IconName } from '@/components/ui/Icon';

/**
 * Icon shown in a category's section header. Keyed by `Category.id`.
 * Categories without an explicit entry fall back to `defaultCategoryIcon`.
 */
const categoryIcons: Record<string, IconName> = {
  'francais-cat-oeuvres': 'book',
  'francais-cat-linguistique': 'languages',
  'francais-cat-production-ecrite': 'file-text',

  'arabe-cat-nusus': 'book',
  'arabe-cat-durus-lughawiya': 'book-open',
  'arabe-cat-taabir': 'file-text',

  'islamique-cat-wahda-1': 'book-open',
  'islamique-cat-wahda-2': 'book-open',
  'islamique-cat-wahda-3': 'book-open',
  'islamique-cat-wahda-4': 'book-open',

  'social-cat-histoire': 'book',
  'social-cat-geographie': 'globe',
};

export const defaultCategoryIcon: IconName = 'book-open';

export function getCategoryIcon(categoryId: string): IconName {
  return categoryIcons[categoryId] ?? defaultCategoryIcon;
}
