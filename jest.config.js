module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/*.test.js'],
  collectCoverageFrom: [
    'WorkoutLogger/web-app.js',
    '!node_modules/**',
  ],
  coveragePathIgnorePatterns: [
    '/node_modules/',
  ],
};
