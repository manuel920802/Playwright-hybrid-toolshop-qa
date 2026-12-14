import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  // 1. Ignore build artifacts and dependencies
  {
    ignores: ['node_modules/**', 'playwright-report/**', 'test-results/**'],
  },

  // 2. Base JavaScript & TypeScript recommended rules
  eslint.configs.recommended,
  ...tseslint.configs.recommended,

  // 3. Playwright-specific anti-flakiness guardrails for tests, pages, & fixtures
  {
    files: ['tests/**/*.ts', 'pages/**/*.ts', 'fixtures/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'warn',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-element-handle': 'error',
      'playwright/prefer-web-first-assertions': 'error',
      // Recognize custom Page Object assertion helpers
      'playwright/expect-expect': [
        'warn',
        {
          assertFunctionNames: [
            'verifyPageLoaded',
            'verifyUserLoggedIn',
            'verifyProductInCart',
            'verifyPaymentSuccess',
            'verifyInvoiceListed',
          ],
        },
      ],
    },
  }
);
