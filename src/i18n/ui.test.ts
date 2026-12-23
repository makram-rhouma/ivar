import { expect, test } from 'vitest';
import { UI, pick, pickList } from './ui';

test('Arabic dictionary covers every English key', () => {
  expect(Object.keys(UI.ar).sort()).toEqual(Object.keys(UI.en).sort());
  for (const v of Object.values(UI.ar)) expect(v.trim()).not.toBe('');
});

test('pick falls back to English when a translation is missing or blank', () => {
  expect(pick({ en: 'Hi', ar: 'مرحبا' }, 'ar')).toBe('مرحبا');
  expect(pick({ en: 'Hi', ar: ' ' }, 'ar')).toBe('Hi');
  expect(pick(undefined, 'ar')).toBe('');
  expect(pickList({ en: ['a'], ar: [] }, 'ar')).toEqual(['a']);
});
