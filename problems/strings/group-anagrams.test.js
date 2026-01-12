const groupAnagrams = require('./group-anagrams');

describe('Group Anagrams', () => {
  test('groups anagrams together', () => {
    const result = groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']);
    expect(result).toHaveLength(3);
    expect(result.some(group => group.sort().join(',') === 'ate,eat,tea')).toBe(true);
  });

  test('handles empty string', () => {
    expect(groupAnagrams([''])).toEqual([['']]);
  });

  test('handles single string', () => {
    expect(groupAnagrams(['a'])).toEqual([['a']]);
  });
});
