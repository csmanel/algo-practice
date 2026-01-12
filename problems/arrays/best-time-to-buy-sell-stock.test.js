const maxProfit = require('./best-time-to-buy-sell-stock');

describe('Best Time to Buy and Sell Stock', () => {
  test('returns max profit when profit is possible', () => {
    expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
  });

  test('returns 0 when prices only decrease', () => {
    expect(maxProfit([7, 6, 4, 3, 1])).toBe(0);
  });

  test('handles single price', () => {
    expect(maxProfit([5])).toBe(0);
  });

  test('handles two prices', () => {
    expect(maxProfit([1, 2])).toBe(1);
  });
});
