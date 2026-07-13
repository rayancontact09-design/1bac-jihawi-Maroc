import type { Category } from '@/models/Category';
import type { SubjectId } from '@/models/Subject';
import { CategoryRepository } from '@/repositories/CategoryRepository';

export const CategoryService = {
  async getCategories(subjectId: SubjectId, sectionId: string): Promise<Category[]> {
    return CategoryRepository.getCategories(subjectId, sectionId);
  },
};
