const maxArea = require('./container-with-most-water');

describe('Container With Most Water', () => {
  test('finds max area', () => {
    expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
  });

  test('handles two elements', () => {
    expect(maxArea([1, 1])).toBe(1);
  });

  test('handles increasing heights', () => {
    expect(maxArea([1, 2, 3, 4, 5])).toBe(6);
  });
});
