// @ts-check
const eslint = require('@eslint/js');
const { defineConfig } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

module.exports = defineConfig([
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],

      // JavaScript
      eqeqeq: ['error', 'always'], // === et !== obligatoires
      curly: ['error', 'all'], // accolades obligatoires sur if/else/for
      'no-console': ['warn', { allow: ['warn', 'error'] }], // pas de console.log oublié
      'no-else-return': 'error', // pas de else inutile après un return

      // TypeScript
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }, // _param autorisé
      ],
      '@typescript-eslint/no-non-null-assertion': 'warn', // limiter les "!"
      '@typescript-eslint/member-ordering': 'error', // ordre : champs, constructeur, méthodes

      // Angular
      '@angular-eslint/prefer-signals': 'error', // input()/output() plutôt que @Input/@Output
      '@angular-eslint/prefer-inject': 'error', // inject() plutôt que l'injection par constructeur
      '@angular-eslint/prefer-output-readonly': 'error', // output() non réassignable
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {
      '@angular-eslint/template/prefer-control-flow': 'error', // @if/@for plutôt que *ngIf/*ngFor
      '@angular-eslint/template/prefer-self-closing-tags': 'error', // <app-x /> au lieu de <app-x></app-x>
      '@angular-eslint/template/button-has-type': 'error', // type="button" explicite (évite les submit involontaires)
      '@angular-eslint/template/no-any': 'error', // pas de $any() dans les templates
      '@angular-eslint/template/attributes-order': 'warn', // ordre des attributs : structurels, inputs, outputs…
    },
  },
]);