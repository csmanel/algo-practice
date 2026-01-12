const isAnagram = require('./valid-anagram');

describe('Valid Anagram', () => {
  test('returns true for valid anagrams', () => {
    expect(isAnagram('anagram', 'nagaram')).toBe(true);
  });

  test('returns false for non-anagrams', () => {
    expect(isAnagram('rat', 'car')).toBe(false);
  });

  test('returns false for different lengths', () => {
    expect(isAnagram('a', 'ab')).toBe(false);
  });

  test('handles empty strings', () => {
    expect(isAnagram('', '')).toBe(true);
  });
});
