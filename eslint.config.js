import js from '@eslint/js';
import hooks from 'eslint-plugin-react-hooks';
export default [
  { ignores: ['dist/**', '.tools/**', 'node_modules/**', 'test-results/**'] },
  js.configs.recommended,
  { languageOptions: { globals: { URL: 'readonly' } } },
  { files: ['src/**/*.{js,jsx}'], languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } }, globals: Object.fromEntries(['window','document','navigator','setTimeout','clearTimeout','setInterval','clearInterval','requestAnimationFrame','cancelAnimationFrame','IntersectionObserver','innerHeight','scrollY'].map(name => [name, 'readonly'])) }, plugins: { 'react-hooks': hooks }, rules: { ...hooks.configs.recommended.rules, 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }] } },
  { files: ['scripts/**', 'tests/**', '*.config.js'], languageOptions: { globals: { console: 'readonly', process: 'readonly', Buffer: 'readonly' } } },
  { files: ['tests/**'], languageOptions: { globals: { document: 'readonly', innerWidth: 'readonly', getComputedStyle: 'readonly' } } },
];
