const threeSum = require('./three-sum');

describe('3Sum', () => {
  test('finds all unique triplets that sum to zero', () => {
    const result = threeSum([-1, 0, 1, 2, -1, -4]);
    expect(result).toContainEqual([-1, -1, 2]);
    expect(result).toContainEqual([-1, 0, 1]);
    expect(result).toHaveLength(2);
  });

  test('returns empty array when no triplets found', () => {
    expect(threeSum([0, 1, 1])).toEqual([]);
  });

  test('handles all zeros', () => {
    expect(threeSum([0, 0, 0])).toEqual([[0, 0, 0]]);
  });

  test('handles empty array', () => {
    expect(threeSum([])).toEqual([]);
  });
});
