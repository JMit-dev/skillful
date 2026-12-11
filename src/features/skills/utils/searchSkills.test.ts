import { SKILLS } from '@/shared/constants/card';
import { searchSkills } from './searchSkills';

describe('searchSkills', () => {
  it('returns everything for an empty query', () => {
    expect(searchSkills(SKILLS, '')).toHaveLength(31);
  });

  it('finds skills by name, hint, and description', () => {
    expect(searchSkills(SKILLS, 'tipp').map((s) => s.id)).toEqual([13]);
    expect(searchSkills(SKILLS, 'distract').map((s) => s.id)).toContain(9);
    expect(searchSkills(SKILLS, 'dont judge').map((s) => s.id)).toEqual([5]);
  });

  it('finds a skill by its card number', () => {
    expect(searchSkills(SKILLS, '22').map((s) => s.name)).toEqual([
      'PLEASE skills',
    ]);
  });

  it('filters by module', () => {
    const results = searchSkills(SKILLS, '', 'interpersonal');
    expect(results.map((s) => s.id)).toEqual([26, 27, 28, 29, 30, 31]);
  });
});
