const canFinish = require('./course-schedule');

describe('Course Schedule', () => {
  test('returns true when courses can be completed', () => {
    expect(canFinish(2, [[1, 0]])).toBe(true);
  });

  test('returns false when there is a cycle', () => {
    expect(canFinish(2, [[1, 0], [0, 1]])).toBe(false);
  });

  test('handles no prerequisites', () => {
    expect(canFinish(3, [])).toBe(true);
  });

  test('handles complex valid course structure', () => {
    expect(canFinish(4, [[1, 0], [2, 0], [3, 1], [3, 2]])).toBe(true);
  });
});
