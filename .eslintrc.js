module.exports = {
  // parser: '@typescript-eslint/parser', // Specifies the ESLint parser
  parserOptions: {
    ecmaVersion: 2020, // Allows for the parsing of modern ECMAScript features
    sourceType: 'module', // Allows for the use of imports
    ecmaFeatures: {
      jsx: true, // Allows for the parsing of JSX
    },
  },
  settings: {
    react: {
      version: 'detect', // Tells eslint-plugin-react to automatically detect the version of React to use
    },
  },
  extends: [
    'plugin:react/recommended', // Uses the recommended rules from @eslint-plugin-react
    'plugin:prettier/recommended', // Enables eslint-plugin-prettier and eslint-config-prettier. This will display prettier errors as ESLint errors. Make sure this is always the last configuration in the extends array.
    'eslint:recommended',

    'plugin:react-hooks/recommended',
  ],
  plugins: ['react', 'react-hooks', 'import'],
  globals: {
    module: 'readonly',
  },
  env: {
    browser: true, // Make ESLint aware that 'window' is a global in the browser environment
    node: true, // Add support for Node.js if needed
  },
  rules: {
    'react/prop-types': 'off',

    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error',

    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'no-undef': 'error',

    'import/no-unresolved': 'off', // Catch unresolved imports
    'import/named': 'error', // Verify named imports match exports
    'import/default': 'error', // Ensure default import exists if needed
    'import/no-extraneous-dependencies': 'off', // Avoid using undeclared dependencies
    'import/order': [
      'off',
      {
        groups: ['builtin', 'external', 'internal'],
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
      },
    ],

    'no-unused-vars': [
      'error',
      {
        vars: 'all',
        varsIgnorePattern: '^(useState|useEffect|useReducer|useContext)',
      },
    ],
    // Place to specify ESLint rules. Can be used to overwrite rules specified from the extended configs
    // e.g. "@typescript-eslint/explicit-function-return-type": "off",
  },
}
