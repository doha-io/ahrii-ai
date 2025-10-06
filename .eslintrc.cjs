module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
    ecmaFeatures: { jsx: true },
  },
  env: { browser: true, es2021: true },
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'import', 'prettier', 'react-refresh'],
  extends: [
    'eslint:recommended', // 기본 ESLint 규칙
    'plugin:@typescript-eslint/recommended-type-checked', // TypeScript 기본 규칙
    //'plugin:@typescript-eslint/strict-type-checked',  // 필요 시 엄격 타입 규칙
    //'plugin:@typescript-eslint/stylistic-type-checked', // 스타일 규칙 선택
    'plugin:react/recommended', // React 기본 규칙
    'plugin:react-hooks/recommended', // React Hooks 규칙
    'plugin:react/jsx-runtime', // React 18+ JSX runtime 설정
    'plugin:prettier/recommended', // Prettier 규칙 적용 (마지막에 위치)
  ],
  settings: {
    react: {
      version: 'detect', // React 버전 자동 감지
    },
  },
  ignorePatterns: ['dist', 'node_modules', '.eslintrc.cjs'],
  rules: {
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    '@typescript-eslint/consistent-type-definitions': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
};
