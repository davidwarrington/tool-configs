# @davidwarrington/oxlint-config

## Installation

Install with a package manager such as pnpm, yarn or npm.

```bash
pnpm add --save-dev oxlint @davidwarrington/oxlint-config
# or with yarn
yarn add --dev oxlint @davidwarrington/oxlint-config
# or with npm
npm install --save-dev oxlint @davidwarrington/oxlint-config
```

Then create your oxlint config.

```ts
// oxlint.config.ts

import config from '@davidwarrington/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [config],
});
```
