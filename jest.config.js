module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['problems/**/*.js', '!problems/**/*.test.js'],
  testMatch: ['**/*.test.js'],
};
