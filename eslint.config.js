import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import eslintPluginTypeScript from '@typescript-eslint/eslint-plugin'
import eslintPluginStylistic from '@stylistic/eslint-plugin'
import eslintPluginJSDoc from 'eslint-plugin-jsdoc'
import eslintPluginUnusedImports from 'eslint-plugin-unused-imports'
import eslintPluginImport from 'eslint-plugin-import'
import eslintPluginVue from 'eslint-plugin-vue'
import eslintParserVue from 'vue-eslint-parser'
import eslintParserTypeScript from '@typescript-eslint/parser'

// Configuration principale
const mainConfig = {
  files: [
    'tests/**/*.{ts,tsx}',
    'pages/**/*.vue',
    'components/**/*.vue',
    'composables/**/*.{ts,tsx}',
    'modules/**/*.{ts,tsx}',
    'stores/**/*.{ts,tsx,vue}',
    'plugins/**/*.{ts,tsx}',
    'layouts/**/*.vue',
    'middleware/**/*.{ts,tsx}',
    'services/**/*.{ts,tsx}',
    'models/**/*.{ts,tsx}',
    'enums/**/*.{ts,tsx}',
    'interfaces/**/*.{ts,tsx}',
    'types/**/*.{ts,tsx}',
    'filters/**/*.{ts,tsx}',
    'utils/**/*.{ts,tsx}',
    'directives/**/*.{ts,tsx}',
    'common/**/*.{ts,tsx,vue}',
  ],
  plugins: {
    '@typescript-eslint': eslintPluginTypeScript,
    'eslint-plugin-prettier': eslintPluginPrettier,
    'eslint-plugin-unused-imports': eslintPluginUnusedImports,
    'eslint-plugin-jsdoc': eslintPluginJSDoc,
    '@stylistic-eslint-plugin': eslintPluginStylistic,
    'eslint-plugin-vue': eslintPluginVue,
    'eslint-plugin-import': eslintPluginImport,
  },
  rules: {
    /* RAJOUTER LES RULES APRES FACTORISATION DU PROJET POUR NUXT */
  },
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
        project: ['./tsconfig.json'],
      },
    },
  },
  languageOptions: {
    parser: eslintParserVue,
    parserOptions: {
      extraFileExtensions: ['.vue'],
      parser: eslintParserTypeScript,
      project: './tsconfig.json',
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    globals: {
      browser: true,
      node: true,
    },
  },
}

// Configuration pour l'ignorance globale
// Bug issue : https://github.com/eslint/eslint/issues/17400
const ignoreConfig = {
  ignores: [
    '.nuxt/**',
    'tests/unit/test-reports/**',
    '.output/**',
    'dist/**',
    'dist-ssr/**',
    'node_modules/**',
    '.data/**',
    '.nitro/**',
    '.cache/**',
  ],
}

/**
 * @type {import("eslint").Linter.Config}
 *
 * Exportation combinée des configurations
 * eslint.config.{js,mjs,cjs} nouvelle syntaxe depuis la version >= 8.57
 */
//export default [mainConfig, ignoreConfig, eslintPluginJSDoc.configs['flat/recommended'], eslintConfigPrettier]
export default [mainConfig, ignoreConfig, eslintConfigPrettier]
