import { TABLE_EMPTY_PLACE_HOLDER } from 'common/constants';

import { joinMultiValues } from './helper';

describe('joinMultiValues', () => {
  it('returns a single string as is', () => {
    expect(joinMultiValues('White')).toBe('White');
  });

  it('returns the only value of a one-item list', () => {
    expect(joinMultiValues(['Acadian'])).toBe('Acadian');
  });

  it('joins every value of a list with a comma', () => {
    expect(joinMultiValues(['White', 'Black', 'Asian'])).toBe('White, Black, Asian');
  });

  it('ignores empty values in a list', () => {
    expect(joinMultiValues(['White', '', 'Black'])).toBe('White, Black');
  });

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['an empty string', ''],
    ['an empty list', []],
    ['a list of empty strings', ['', '']],
  ])('returns the placeholder for %s', (_, values) => {
    expect(joinMultiValues(values)).toBe(TABLE_EMPTY_PLACE_HOLDER);
  });
});
