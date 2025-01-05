// eslint-disable-next-line
module.exports = {
  root: true,
  // parser: 'vue-eslint-parser',
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module', // specify code in ECMAScript modules (E.g. import/export)
    // parser: '@typescript-eslint/parser',
  },

  env: {
    browser: true,
  },

  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    // 'plugin:vue/recommended',
    'plugin:prettier/recommended',
    'prettier',
    'plugin:@stylistic/disable-legacy',
  ],

  // required to lint *.vue files
  // plugins: ['json-format', 'markdown', 'import', 'eslint-plugin-prettier'],
  plugins: ['json-format', 'markdown', 'import', '@stylistic', 'prettier'],

  globals: {
    ga: true, // Google Analytics
    cordova: true,
    __statics: true,
    process: true,
  },

  // add your custom rules here
  rules: {
    // allow async-await
    'generator-star-spacing': 'off',
    // allow paren-less arrow functions
    // 'arrow-parens': 'off',
    'one-var': 'off',

    'prettier/prettier': [
      'error',
      {
        endOfLine: 'lf',
        printWidth: 100,
        semi: false,
        singleQuote: true,
        quoteProps: 'as-needed',
        trailingComma: 'es5',
        arrowParens: 'avoid',
        tabWidth: 2,
        vueIndentScriptAndStyle: true,
      },
    ],

    // '@stylistic/array-bracket-newline': ['error', { multiline: true, minItems: 4 }],
    '@stylistic/array-bracket-spacing': ['error', 'never'],
    '@stylistic/arrow-parens': ['error', 'as-needed'],
    '@stylistic/brace-style': ['error', '1tbs'],
    '@stylistic/comma-dangle': ['error', 'only-multiline'],
    '@stylistic/dot-location': ['error', 'property'],
    '@stylistic/max-len': ['error', 100],

    'import/first': 'off',
    'import/named': 'error',
    'import/namespace': 'error',
    'import/default': 'error',
    'import/export': 'error',
    'import/extensions': 'off',
    'import/no-unresolved': 'off',
    'import/no-extraneous-dependencies': 'off',
    'import/newline-after-import': 'off',
    'import/no-unused-modules': ['error', { unusedExports: true }],
    'prefer-promise-reject-errors': 'off',

    // 'brace-style': [2, '1tbs', { allowSingleLine: true }],
    // 'vue/script-indent': ['error', 2, { baseIndent: 1 }],
    // 'template-curly-spacing': ['error', 'always'],

    // allow console.log during development only
    // 'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    'no-console': 'off',
    // allow debugger during development only
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',

    'sort-imports': [
      'warn',
      {
        ignoreCase: true,
        ignoreDeclarationSort: true,
      },
    ],
    'import/order': [
      1,
      {
        groups: [['external', 'builtin'], 'internal', ['sibling', 'parent'], 'index'],
        pathGroups: [
          {
            pattern: '@(react|react-native)',
            group: 'external',
            position: 'before',
          },
          {
            pattern: '@stormseed/**',
            group: 'internal',
          },
        ],
        pathGroupsExcludedImportTypes: ['internal', 'react'],
        // 'newlines-between': 'always',
        alphabetize: {
          order: 'asc',
          caseInsensitive: true,
        },
      },
    ],
    '@typescript-eslint/no-unused-vars': 'warn',
    '@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true }],
  },

  overrides: [],

  // settings: {
  //   'import/ignore': ['react-native'],
  // },
}
