const uniquePaths = require('./unique-paths');

describe('Unique Paths', () => {
  test('finds unique paths in 3x7 grid', () => {
    expect(uniquePaths(3, 7)).toBe(28);
  });

  test('finds unique paths in 3x2 grid', () => {
    expect(uniquePaths(3, 2)).toBe(3);
  });

  test('handles 1x1 grid', () => {
    expect(uniquePaths(1, 1)).toBe(1);
  });

  test('handles 2x2 grid', () => {
    expect(uniquePaths(2, 2)).toBe(2);
  });
});
