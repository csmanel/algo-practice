const search = require('./binary-search');

describe('Binary Search', () => {
  test('finds target in middle', () => {
    expect(search([-1, 0, 3, 5, 9, 12], 9)).toBe(4);
  });

  test('returns -1 when target not found', () => {
    expect(search([-1, 0, 3, 5, 9, 12], 2)).toBe(-1);
  });

  test('finds target at start', () => {
    expect(search([1, 2, 3, 4, 5], 1)).toBe(0);
  });

  test('finds target at end', () => {
    expect(search([1, 2, 3, 4, 5], 5)).toBe(4);
  });

  test('handles single element found', () => {
    expect(search([5], 5)).toBe(0);
  });
});
