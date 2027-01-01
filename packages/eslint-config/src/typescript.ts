import type { ConfigObject as Config } from '@eslint/core';
import * as tsParser from '@typescript-eslint/parser';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import { base } from './base';

export const typescript: Config[] = defineConfig(
  base,
  tseslint.configs.recommended,
  importX.flatConfigs.typescript,

  {
    name: 'import-x-settings',
    languageOptions: {
      ecmaVersion: 'latest',
      parser: tsParser,
      sourceType: 'module',
    },
    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: ['tsconfig.json'],
        }),
      ],
    },
  },
);
