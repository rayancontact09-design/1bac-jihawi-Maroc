import type { Section } from '@/models/Section';
import type { SubjectId } from '@/models/Subject';
import { SectionRepository } from '@/repositories/SectionRepository';

export const SectionService = {
  async getSections(subjectId: SubjectId): Promise<Section[]> {
    return SectionRepository.getSections(subjectId);
  },
};
