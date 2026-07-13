import type { Favorite } from '@/models/Favorite';
import { getItem, setItem, StorageKey } from '@/storage/asyncStorage';

/**
 * Unlike every other repository in this folder, favorites aren't
 * authored CMS content loaded from bundled JSON — they're per-device
 * user state, so this reads/writes AsyncStorage directly instead of
 * going through `data/loaders`.
 */
export const FavoriteRepository = {
  async getFavorites(): Promise<Favorite[]> {
    const favorites = await getItem<Favorite[]>(StorageKey.favorites);
    return favorites ?? [];
  },

  async addFavorite(favorite: Favorite): Promise<void> {
    const favorites = await FavoriteRepository.getFavorites();
    if (favorites.some((entry) => entry.id === favorite.id)) return;
    await setItem(StorageKey.favorites, [...favorites, favorite]);
  },

  async removeFavorite(favoriteId: string): Promise<void> {
    const favorites = await FavoriteRepository.getFavorites();
    await setItem(
      StorageKey.favorites,
      favorites.filter((entry) => entry.id !== favoriteId),
    );
  },
};
