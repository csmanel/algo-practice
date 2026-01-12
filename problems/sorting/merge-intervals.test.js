const merge = require('./merge-intervals');

describe('Merge Intervals', () => {
  test('merges overlapping intervals', () => {
    expect(merge([[1, 3], [2, 6], [8, 10], [15, 18]])).toEqual([[1, 6], [8, 10], [15, 18]]);
  });

  test('merges touching intervals', () => {
    expect(merge([[1, 4], [4, 5]])).toEqual([[1, 5]]);
  });

  test('handles non-overlapping intervals', () => {
    expect(merge([[1, 2], [3, 4], [5, 6]])).toEqual([[1, 2], [3, 4], [5, 6]]);
  });

  test('handles single interval', () => {
    expect(merge([[1, 4]])).toEqual([[1, 4]]);
  });
});
