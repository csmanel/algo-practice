const coinChange = require('./coin-change');

describe('Coin Change', () => {
  test('finds minimum coins needed', () => {
    expect(coinChange([1, 2, 5], 11)).toBe(3);
  });

  test('returns -1 when amount cannot be made', () => {
    expect(coinChange([2], 3)).toBe(-1);
  });

  test('handles zero amount', () => {
    expect(coinChange([1], 0)).toBe(0);
  });

  test('handles large amount', () => {
    expect(coinChange([1, 2, 5], 100)).toBe(20);
  });
});
