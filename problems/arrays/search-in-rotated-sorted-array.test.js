const search = require('./search-in-rotated-sorted-array');

describe('Search in Rotated Sorted Array', () => {
  test('finds target in rotated array', () => {
    expect(search([4, 5, 6, 7, 0, 1, 2], 0)).toBe(4);
  });

  test('returns -1 when target not found', () => {
    expect(search([4, 5, 6, 7, 0, 1, 2], 3)).toBe(-1);
  });

  test('finds target at start', () => {
    expect(search([4, 5, 6, 7, 0, 1, 2], 4)).toBe(0);
  });

  test('handles single element found', () => {
    expect(search([1], 1)).toBe(0);
  });
});
