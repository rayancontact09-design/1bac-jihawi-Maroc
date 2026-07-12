/** Subject ids whose content should render right-to-left. */
const RTL_SUBJECTS = new Set(['arabe', 'islamique', 'social']);

export function isRtlSubject(subjectId: string): boolean {
  return RTL_SUBJECTS.has(subjectId);
}
