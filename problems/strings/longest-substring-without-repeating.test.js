const lengthOfLongestSubstring = require('./longest-substring-without-repeating');

describe('Longest Substring Without Repeating Characters', () => {
  test('finds longest substring in mixed string', () => {
    expect(lengthOfLongestSubstring('abcabcbb')).toBe(3);
  });

  test('handles all same characters', () => {
    expect(lengthOfLongestSubstring('bbbbb')).toBe(1);
  });

  test('handles string with spaces', () => {
    expect(lengthOfLongestSubstring('pwwkew')).toBe(3);
  });

  test('handles empty string', () => {
    expect(lengthOfLongestSubstring('')).toBe(0);
  });
});
