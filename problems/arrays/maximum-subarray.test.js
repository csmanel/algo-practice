const maxSubArray = require('./maximum-subarray');

describe('Maximum Subarray', () => {
  test('finds max subarray sum with mixed positive and negative', () => {
    expect(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6);
  });

  test('handles single element', () => {
    expect(maxSubArray([1])).toBe(1);
  });

  test('handles all positive numbers', () => {
    expect(maxSubArray([5, 4, -1, 7, 8])).toBe(23);
  });

  test('handles all negative numbers', () => {
    expect(maxSubArray([-3, -2, -5, -1])).toBe(-1);
  });
});
