module.exports = {
  // Configuration for ESLint
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    '@docusaurus',
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  rules: {
    // Custom rules for readability compliance
    'max-len': ['warn', { 'code': 120 }],
    'complexity': ['warn', { 'max': 10 }],
  },
};