import playwright from 'eslint-plugin-playwright';

export default [
  {
    plugins: {
      playwright,
    },
    rules: {
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'warn',
      'no-console': 'warn',
    },
  },
];
