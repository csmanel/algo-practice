const pacificAtlantic = require('./pacific-atlantic-water-flow');

describe('Pacific Atlantic Water Flow', () => {
  test('finds cells that can reach both oceans', () => {
    const heights = [
      [1, 2, 2, 3, 5],
      [3, 2, 3, 4, 4],
      [2, 4, 5, 3, 1],
      [6, 7, 1, 4, 5],
      [5, 1, 1, 2, 4]
    ];
    const result = pacificAtlantic(heights);
    expect(result).toHaveLength(7);
    expect(result).toContainEqual([0, 4]);
    expect(result).toContainEqual([1, 3]);
    expect(result).toContainEqual([1, 4]);
  });

  test('handles small grid', () => {
    const heights = [[1]];
    expect(pacificAtlantic(heights)).toEqual([[0, 0]]);
  });

  test('handles uniform heights', () => {
    const heights = [
      [1, 1],
      [1, 1]
    ];
    expect(pacificAtlantic(heights)).toHaveLength(4);
  });
});
