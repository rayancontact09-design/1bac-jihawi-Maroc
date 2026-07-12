import { Header } from '@/components/layout/Header';
import { EmptyState } from '@/components/ui/EmptyState';
import { Screen } from '@/components/ui/Screen';
import { usePlaceholderAction } from '@/hooks/usePlaceholderAction';

/** Favorites tab. No saved items yet — shows a premium empty state. */
export function FavoritesScreen() {
  const triggerPlaceholder = usePlaceholderAction();

  return (
    <Screen>
      <Header title="Favorites" />
      <EmptyState
        icon="star"
        title="No favorites yet"
        description="Your saved lessons and exams will appear here."
        actionLabel="Explore Subjects"
        onActionPress={() => triggerPlaceholder('Explore Subjects')}
      />
    </Screen>
  );
}
