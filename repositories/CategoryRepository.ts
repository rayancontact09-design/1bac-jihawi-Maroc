import { loadCategories } from '@/data/loaders/categoriesLoader';
import type { Category } from '@/models/Category';
import type { SubjectId } from '@/models/Subject';

export const CategoryRepository = {
  async getCategories(subjectId: SubjectId, sectionId: string): Promise<Category[]> {
    return loadCategories(subjectId).filter((category) => category.sectionId === sectionId);
  },
};
