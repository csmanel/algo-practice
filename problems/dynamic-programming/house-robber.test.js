const rob = require('./house-robber');

describe('House Robber', () => {
  test('finds max money for small array', () => {
    expect(rob([1, 2, 3, 1])).toBe(4);
  });

  test('finds max money for larger array', () => {
    expect(rob([2, 7, 9, 3, 1])).toBe(12);
  });

  test('handles single house', () => {
    expect(rob([5])).toBe(5);
  });

  test('handles two houses', () => {
    expect(rob([2, 1])).toBe(2);
  });
});
