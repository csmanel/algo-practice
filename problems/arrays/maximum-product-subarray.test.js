const maxProduct = require('./maximum-product-subarray');

describe('Maximum Product Subarray', () => {
  test('finds max product with positive numbers', () => {
    expect(maxProduct([2, 3, -2, 4])).toBe(6);
  });

  test('handles zeros', () => {
    expect(maxProduct([-2, 0, -1])).toBe(0);
  });

  test('handles negative numbers', () => {
    expect(maxProduct([-2, 3, -4])).toBe(24);
  });

  test('handles single element', () => {
    expect(maxProduct([5])).toBe(5);
  });
});
