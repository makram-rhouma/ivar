import { describe, expect, it } from 'vitest';
import { translate } from './i18n';
import { NAV, SETTINGS, TABLES } from './schema';

describe('admin translate', () => {
  it('keeps English, maps Arabic, fills placeholders and falls back', () => {
    expect(translate('en', 'Save')).toBe('Save');
    expect(translate('ar', 'Save')).toBe('حفظ');
    expect(translate('ar', '{n} draft', { n: 2 })).toBe('2 مسودة');
    expect(translate('ar', 'not in dictionary')).toBe('not in dictionary');
  });
  it('has Arabic for every schema label, option and nav item', () => {
    const fields = [...TABLES.flatMap((t) => t.fields), ...SETTINGS.flatMap((s) => s.blocks.flatMap((b) => b.fields))];
    const strings = [
      ...NAV.map((n) => n.label), ...TABLES.map((t) => t.label), ...fields.map((f) => f.label),
      ...fields.flatMap((f) => (f.key === 'icon' || f.key === 'platform' ? [] : f.options ?? [])),
      ...SETTINGS.flatMap((s) => s.blocks.map((b) => b.title).filter((x): x is string => !!x)),
    ];
    expect(strings.filter((s) => translate('ar', s) === s)).toEqual([]);
  });
});
