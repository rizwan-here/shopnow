import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'public/**', 'shopnow/**'] },
  ...compat.extends('next/core-web-vitals'),
  {
    rules: {
      // Apostrophes in JSX text are fine in React; this rule is pure style noise.
      'react/no-unescaped-entities': 'off',
      // Full-page <a href="/"> links work; flag them, but don't block merges.
      '@next/next/no-html-link-for-pages': 'warn',
      // The app uses plain <img> on purpose (seller-supplied image URLs).
      '@next/next/no-img-element': 'off'
    }
  }
];

export default config;
