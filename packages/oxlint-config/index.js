// @ts-check

import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['import', 'oxc', 'typescript', 'unicorn'],

  options: {
    reportUnusedDisableDirectives: 'error',
  },

  rules: {
    'import/no-duplicates': ['error', { preferInline: true }],
  },
});
