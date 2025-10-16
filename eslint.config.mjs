import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';

const reactRecommended =
  react.configs?.flat?.recommended ?? react.configs.recommended;
const reactHooksRecommended =
  reactHooks.configs?.flat?.recommended ??
  reactHooks.configs.recommended ??
  reactHooks.configs['recommended-latest'];
const reactRefreshRecommended = reactRefresh.configs.recommended;
const reactVersionSettings = {
  settings: {
    react: {
      version: 'detect',
    },
  },
};

export default defineConfig([
  {
    ignores: ['dist/**', 'node_modules/**'],
  },
  reactVersionSettings,
  js.configs.recommended,
  reactRecommended,
  reactHooksRecommended,
  reactRefreshRecommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react/react-in-jsx-scope': 'off',
    },
  },
  eslintConfigPrettier,
]);
