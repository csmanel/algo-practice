const isValid = require('./valid-parentheses');

describe('Valid Parentheses', () => {
  test('returns true for single pair', () => {
    expect(isValid('()')).toBe(true);
  });

  test('returns true for multiple pairs', () => {
    expect(isValid('()[]{}')).toBe(true);
  });

  test('returns false for mismatched pairs', () => {
    expect(isValid('(]')).toBe(false);
  });

  test('returns false for wrong order', () => {
    expect(isValid('([)]')).toBe(false);
  });

  test('returns true for nested pairs', () => {
    expect(isValid('{[]}')).toBe(true);
  });
});
