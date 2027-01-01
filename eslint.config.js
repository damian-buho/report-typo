// SPDX-FileCopyrightText: 2026 Damián Búho <damian.buho@proton.me>
//
// SPDX-License-Identifier: MIT

import js from '@eslint/js'
import nPlugin from 'eslint-plugin-n'
import { flatConfigs } from 'eslint-plugin-import-x'
import promisePlugin from 'eslint-plugin-promise'
import unicornPlugin from 'eslint-plugin-unicorn'
import prettierConfig from 'eslint-config-prettier'
import tsdocPlugin from 'eslint-plugin-tsdoc'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['coverage/', 'node_modules/', 'tmp/', 'out/', 'dist/', '.stryker-tmp/', '**/*.tmp.*']
  },
  js.configs.recommended,
  ...tseslint.configs.strict,
  nPlugin.configs['flat/recommended-module'],
  flatConfigs.recommended,
  promisePlugin.configs['flat/recommended'],
  unicornPlugin.configs.recommended,
  prettierConfig,
  {
    files: ['**/*.js', '**/*.ts'],
    ignores: ['eslint.config.js'],
    plugins: {
      tsdoc: tsdocPlugin
    },
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node
      }
    },
    rules: {
      'tsdoc/syntax': 'warn',
      'unicorn/single-line-block-comment-style': 'off',
      'n/no-unpublished-import': 'off',
      'n/no-unsupported-features/node-builtins': [
        'error',
        {
          allowExperimental: true,
          ignores: ['util.styleText']
        }
      ],
      'import-x/no-unresolved': 'off',
      'n/hashbang': 'off',
      'unicorn/throw-new-error': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true
        }
      ]
    }
  },
  {
    files: ['src/types/**/*.d.ts'],
    rules: {
      'n/no-missing-import': 'off'
    }
  },
  {
    files: ['tests/**/*.ts'],
    rules: {
      'n/no-missing-import': 'off',
      'unicorn/no-null': 'off'
    }
  },
  {
    files: ['*.config.{js,ts}'],
    rules: {
      'unicorn/no-top-level-side-effects': 'off'
    }
  },
  {
    // `el` is Greek's ISO 639-1 code, not an abbreviation of "element"
    files: ['src/entries/el.ts'],
    rules: {
      'unicorn/name-replacements': ['error', { checkFilenames: false }]
    }
  }
)
