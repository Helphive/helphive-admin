import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
    globalIgnores(['dist', 'node_modules']),
    {
        extends: [js.configs.recommended, tseslint.configs.recommended],
        files: ['**/*.{ts,tsx}'],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
        plugins: {
            '@eslint-react': eslintReact,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
        },
        rules: {
            // The two Hooks rules. The plugin's recommended set also turns on the React Compiler
            // rules, which this app has not adopted.
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            // React and DOM mistakes (eslint-plugin-react does not support ESLint 10).
            '@eslint-react/no-missing-key': 'error',
            '@eslint-react/no-duplicate-key': 'error',
            '@eslint-react/no-direct-mutation-state': 'error',
            '@eslint-react/no-missing-component-display-name': 'error',
            '@eslint-react/jsx-no-children-prop': 'error',
            '@eslint-react/jsx-no-comment-textnodes': 'error',
            '@eslint-react/dom-no-dangerously-set-innerhtml-with-children': 'error',
            '@eslint-react/dom-no-find-dom-node': 'error',
            '@eslint-react/dom-no-render': 'error',
            '@eslint-react/dom-no-render-return-value': 'error',
            '@eslint-react/dom-no-unknown-property': 'error',
            '@eslint-react/dom-no-unsafe-target-blank': 'error',
            'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
            '@typescript-eslint/no-unused-vars': [
                'error',
                { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
            ],
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',
            'no-console': ['warn', { allow: ['warn', 'error'] }],
            'prefer-const': 'error',
            'no-var': 'error',
        },
    },
    {
        // Route tables export routes, not components; their lazy() pages are not edited here.
        files: ['src/app/router.tsx', 'src/features/risk/routes.tsx'],
        rules: { 'react-refresh/only-export-components': 'off' },
    }
);
