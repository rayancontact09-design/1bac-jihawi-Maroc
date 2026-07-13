import type { Favorite } from '@/models/Favorite';
import { FavoriteRepository } from '@/repositories/FavoriteRepository';

export const FavoriteService = {
  async getFavorites(): Promise<Favorite[]> {
    return FavoriteRepository.getFavorites();
  },

  async addFavorite(favorite: Favorite): Promise<void> {
    return FavoriteRepository.addFavorite(favorite);
  },

  async removeFavorite(favoriteId: string): Promise<void> {
    return FavoriteRepository.removeFavorite(favoriteId);
  },
};
