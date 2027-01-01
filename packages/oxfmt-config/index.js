// @ts-check

import { defineConfig } from 'oxfmt';

export default defineConfig({
  arrowParens: 'avoid',
  singleQuote: true,

  sortImports: {
    groups: [
      'builtin',
      'external',
      ['internal', 'subpath'],
      'parent',
      'sibling',
      'index',
      'unknown',
    ],
    newlinesBetween: false,
  },
});
