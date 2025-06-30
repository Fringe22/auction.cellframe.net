// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  files: ['**/*.ts', '**/*.tsx', '**/*.vue', '**/*.js', '**/*.jsx'],
  ignores: ['node_modules/**', 'dist/**', '.nuxt/**', '.output/**', '.vscode/**', '.idea/**'],
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'warn',

    'vue/no-multiple-template-root': 'off',
    'vue/singleline-html-element-content-newline': ['error', {
      ignoreWhenNoAttributes: true,
      ignoreWhenEmpty: true,
      ignores: ['pre', 'textarea'],
      externalIgnores: [],
    }],
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        varsIgnorePattern: '^_',
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      },
    ],

    '@typescript-eslint/ban-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',

    '@stylistic/space-in-parens': ['error', 'always'],
    '@stylistic/array-bracket-spacing': ['error', 'always'],
    '@stylistic/object-curly-spacing': ['error', 'always'],
    '@stylistic/computed-property-spacing': ['error', 'always'],
    '@stylistic/template-curly-spacing': ['error', 'always'],

    '@stylistic/semi': ['error', 'never'],
    '@stylistic/quotes': ['error', 'single'],
    '@stylistic/comma-dangle': ['error', 'only-multiline'],
    '@stylistic/arrow-parens': 'off',
    '@stylistic/space-before-function-paren': 'off',
    '@stylistic/func-call-spacing': 'off',
    '@stylistic/keyword-spacing': ['error', {
      before: true,
      after: true,
      overrides: {
        if: { after: false },
        for: { after: false },
      },
    }],
    '@stylistic/no-tabs': 'off',
    '@stylistic/indent': ['error', 2, {
      SwitchCase: 1,
      VariableDeclarator: 1,
      outerIIFEBody: 1,
      MemberExpression: 1,
      FunctionDeclaration: { parameters: 1, body: 1 },
      FunctionExpression: { parameters: 1, body: 1 },
      CallExpression: { arguments: 1 },
      ArrayExpression: 1,
      ObjectExpression: 1,
      ImportDeclaration: 1,
      flatTernaryExpressions: false,
      ignoreComments: false,
    }],
    'camelcase': 'off',
    'no-useless-escape': 'off',

    'vue/html-indent': ['error', 2, {
      attribute: 1,
      baseIndent: 1,
      closeBracket: 0,
      alignAttributesVertically: true,
      ignores: [],
    }],
    'vue/script-indent': ['error', 2, {
      baseIndent: 0,
      switchCase: 1,
      ignores: [],
    }],
    'vue/space-in-parens': 'off',
    'vue/max-attributes-per-line': ['error', {
      singleline: {
        max: 2,
      },
      multiline: {
        max: 1,
      },
    }],
    'vue/first-attribute-linebreak': ['error', {
      singleline: 'ignore',
      multiline: 'below',
    }],
    'vue/block-tag-newline': 'off',

    '@stylistic/brace-style': 'off',
    '@stylistic/member-delimiter-style': 'off',
    '@stylistic/no-trailing-spaces': 'off',
    '@stylistic/operator-linebreak': 'off',
    '@stylistic/quote-props': 'off',
  },
})
