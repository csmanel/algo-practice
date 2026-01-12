const topKFrequent = require('./top-k-frequent-elements');

describe('Top K Frequent Elements', () => {
  test('finds top 2 frequent elements', () => {
    const result = topKFrequent([1, 1, 1, 2, 2, 3], 2);
    expect(result.sort()).toEqual([1, 2]);
  });

  test('handles single element', () => {
    expect(topKFrequent([1], 1)).toEqual([1]);
  });

  test('finds top 3 frequent elements', () => {
    const result = topKFrequent([4, 1, -1, 2, -1, 2, 3], 2);
    expect(result.length).toBe(2);
    expect(result).toContain(-1);
    expect(result).toContain(2);
  });
});
