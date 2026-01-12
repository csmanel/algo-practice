const wordBreak = require('./word-break');

describe('Word Break', () => {
  test('returns true when word can be segmented', () => {
    expect(wordBreak('leetcode', ['leet', 'code'])).toBe(true);
  });

  test('returns true with repeated words', () => {
    expect(wordBreak('applepenapple', ['apple', 'pen'])).toBe(true);
  });

  test('returns false when word cannot be segmented', () => {
    expect(wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat'])).toBe(false);
  });

  test('handles empty string', () => {
    expect(wordBreak('', ['a'])).toBe(true);
  });
});
