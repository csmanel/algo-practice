const containsDuplicate = require('./contains-duplicate');

describe('Contains Duplicate', () => {
  test('returns true when duplicates exist', () => {
    expect(containsDuplicate([1, 2, 3, 1])).toBe(true);
  });

  test('returns false when all elements are distinct', () => {
    expect(containsDuplicate([1, 2, 3, 4])).toBe(false);
  });

  test('returns true for multiple duplicates', () => {
    expect(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])).toBe(true);
  });

  test('handles empty array', () => {
    expect(containsDuplicate([])).toBe(false);
  });
});
