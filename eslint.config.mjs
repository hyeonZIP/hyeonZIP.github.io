import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    // next-env.d.ts 는 next build 가 생성하는 파일이라 lint 대상에서 제외한다.
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'scripts/**',
      'next-env.d.ts',
    ],
  },
];

export default eslintConfig;
