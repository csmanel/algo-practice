const findMin = require('./find-minimum-in-rotated-sorted-array');

describe('Find Minimum in Rotated Sorted Array', () => {
  test('finds minimum in rotated array', () => {
    expect(findMin([3, 4, 5, 1, 2])).toBe(1);
  });

  test('finds minimum in larger rotated array', () => {
    expect(findMin([4, 5, 6, 7, 0, 1, 2])).toBe(0);
  });

  test('handles non-rotated array', () => {
    expect(findMin([11, 13, 15, 17])).toBe(11);
  });

  test('handles single element', () => {
    expect(findMin([1])).toBe(1);
  });
});
