import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/data/queryKeys';
import type { Favorite } from '@/models/Favorite';
import { FavoriteService } from '@/services/FavoriteService';

/** The current user's favorites, plus mutations that keep the cache in sync. */
export function useFavorites() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: queryKeys.favorites,
    queryFn: () => FavoriteService.getFavorites(),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: queryKeys.favorites });

  const addFavorite = useMutation({
    mutationFn: (favorite: Favorite) => FavoriteService.addFavorite(favorite),
    onSuccess: invalidate,
  });

  const removeFavorite = useMutation({
    mutationFn: (favoriteId: string) => FavoriteService.removeFavorite(favoriteId),
    onSuccess: invalidate,
  });

  return { ...query, addFavorite, removeFavorite };
}
