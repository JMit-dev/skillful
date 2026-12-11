import type { ModuleId, Skill } from '@/shared/constants/card';

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '');

/** Match every word of the query against a skill's number, name, hint and description. */
export function searchSkills(
  skills: readonly Skill[],
  query: string,
  module: ModuleId | 'all' = 'all',
): Skill[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return skills.filter((skill) => {
    if (module !== 'all' && skill.module !== module) return false;
    if (words.length === 0) return true;
    const haystack = normalize(
      `${skill.id} ${skill.name} ${skill.hint ?? ''} ${skill.description}`,
    );
    return words.every((w) =>
      /^\d+$/.test(w) ? String(skill.id) === w : haystack.includes(w),
    );
  });
}
