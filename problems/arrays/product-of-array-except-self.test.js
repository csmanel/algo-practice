const productExceptSelf = require('./product-of-array-except-self');

describe('Product of Array Except Self', () => {
  test('calculates product except self', () => {
    expect(productExceptSelf([1, 2, 3, 4])).toEqual([24, 12, 8, 6]);
  });

  test('handles arrays with zeros', () => {
    expect(productExceptSelf([-1, 1, 0, -3, 3])).toEqual([0, 0, 9, 0, 0]);
  });

  test('handles negative numbers', () => {
    expect(productExceptSelf([-1, -2, -3])).toEqual([6, 3, 2]);
  });
});
