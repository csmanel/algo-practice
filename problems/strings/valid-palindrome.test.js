const isPalindrome = require('./valid-palindrome');

describe('Valid Palindrome', () => {
  test('returns true for valid palindrome with spaces and punctuation', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
  });

  test('returns false for non-palindrome', () => {
    expect(isPalindrome('race a car')).toBe(false);
  });

  test('handles empty string', () => {
    expect(isPalindrome(' ')).toBe(true);
  });

  test('handles single character', () => {
    expect(isPalindrome('a')).toBe(true);
  });
});
