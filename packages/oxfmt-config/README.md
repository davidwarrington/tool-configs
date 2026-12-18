# @davidwarrington/oxfmt-config

## Installation

Install with a package manager such as pnpm, yarn or npm.

```bash
pnpm add --save-dev oxfmt @davidwarrington/oxfmt-config
# or with yarn
yarn add --dev oxfmt @davidwarrington/oxfmt-config
# or with npm
npm install --save-dev oxfmt @davidwarrington/oxfmt-config
```

Then create your oxfmt config.

```ts
// oxfmt.config.ts

import config from '@davidwarrington/oxfmt-config';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...config,
});
```
