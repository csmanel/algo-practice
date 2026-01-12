const searchRange = require('./find-first-and-last-position');

describe('Find First and Last Position', () => {
  test('finds range of target', () => {
    expect(searchRange([5, 7, 7, 8, 8, 10], 8)).toEqual([3, 4]);
  });

  test('returns [-1,-1] when target not found', () => {
    expect(searchRange([5, 7, 7, 8, 8, 10], 6)).toEqual([-1, -1]);
  });

  test('handles empty array', () => {
    expect(searchRange([], 0)).toEqual([-1, -1]);
  });

  test('handles single element found', () => {
    expect(searchRange([1], 1)).toEqual([0, 0]);
  });

  test('finds range when entire array is target', () => {
    expect(searchRange([2, 2, 2, 2], 2)).toEqual([0, 3]);
  });
});
