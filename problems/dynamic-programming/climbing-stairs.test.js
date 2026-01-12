const climbStairs = require('./climbing-stairs');

describe('Climbing Stairs', () => {
  test('handles 2 steps', () => {
    expect(climbStairs(2)).toBe(2);
  });

  test('handles 3 steps', () => {
    expect(climbStairs(3)).toBe(3);
  });

  test('handles 5 steps', () => {
    expect(climbStairs(5)).toBe(8);
  });

  test('handles 1 step', () => {
    expect(climbStairs(1)).toBe(1);
  });
});
