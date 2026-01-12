const numIslands = require('./number-of-islands');

describe('Number of Islands', () => {
  test('finds single island', () => {
    const grid = [
      ['1', '1', '1', '1', '0'],
      ['1', '1', '0', '1', '0'],
      ['1', '1', '0', '0', '0'],
      ['0', '0', '0', '0', '0']
    ];
    expect(numIslands(grid)).toBe(1);
  });

  test('finds multiple islands', () => {
    const grid = [
      ['1', '1', '0', '0', '0'],
      ['1', '1', '0', '0', '0'],
      ['0', '0', '1', '0', '0'],
      ['0', '0', '0', '1', '1']
    ];
    expect(numIslands(grid)).toBe(3);
  });

  test('handles all water', () => {
    const grid = [
      ['0', '0'],
      ['0', '0']
    ];
    expect(numIslands(grid)).toBe(0);
  });

  test('handles all land', () => {
    const grid = [
      ['1', '1'],
      ['1', '1']
    ];
    expect(numIslands(grid)).toBe(1);
  });
});
