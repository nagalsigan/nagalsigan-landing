import js from '@eslint/js';
import type { Linter } from 'eslint';
import prettierConfig from 'eslint-config-prettier';
import astro from 'eslint-plugin-astro';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// ESLint 11에서 코어에서 빠지는 규칙이다. 올릴 때 @stylistic/padding-line-between-statements로 옮긴다
const BLANK_LINE_AFTER_BLOCK: Linter.RuleEntry = ['error', { blankLine: 'always', prev: 'block-like', next: '*' }];

const config: Linter.Config[] = [
  {
    ignores: ['dist', '.astro']
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig,
  {
    languageOptions: {
      parserOptions: { tsconfigRootDir: import.meta.dirname }
    }
  },
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,astro}'],
    plugins: {
      'simple-import-sort': simpleImportSort
    },
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.node
      }
    },
    rules: {
      curly: ['error', 'all'],
      'padding-line-between-statements': BLANK_LINE_AFTER_BLOCK,
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_'
        }
      ],
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'no-case-declarations': 'off'
    }
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: { projectService: true }
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/only-throw-error': 'error'
    }
  },
  ...astro.configs.recommended
];

export default config;
