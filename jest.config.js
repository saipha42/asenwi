const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: './',
});

/** @type {import('jest').Config} */
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleDirectories: ['node_modules', '<rootDir>'],
  collectCoverageFrom: [
    'components/**/*.js',
    'lib/**/*.js',
    'pages/**/*.js',
    '!components/boot/**',
    '!pages/_app.js',
  ],
};

module.exports = createJestConfig(customJestConfig);
