const lengthOfLIS = require('./longest-increasing-subsequence');

describe('Longest Increasing Subsequence', () => {
  test('finds LIS length in mixed array', () => {
    expect(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])).toBe(4);
  });

  test('handles array with multiple LIS', () => {
    expect(lengthOfLIS([0, 1, 0, 3, 2, 3])).toBe(4);
  });

  test('handles all same values', () => {
    expect(lengthOfLIS([7, 7, 7, 7, 7, 7, 7])).toBe(1);
  });

  test('handles single element', () => {
    expect(lengthOfLIS([1])).toBe(1);
  });
});
