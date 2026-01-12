const longestPalindrome = require('./longest-palindromic-substring');

describe('Longest Palindromic Substring', () => {
  test('finds longest palindrome', () => {
    const result = longestPalindrome('babad');
    expect(['bab', 'aba']).toContain(result);
  });

  test('handles even-length palindrome', () => {
    expect(longestPalindrome('cbbd')).toBe('bb');
  });

  test('handles single character', () => {
    expect(longestPalindrome('a')).toBe('a');
  });

  test('handles entire string as palindrome', () => {
    expect(longestPalindrome('racecar')).toBe('racecar');
  });
});
