import smarthr from 'eslint-config-smarthr'
import perfectionist from 'eslint-plugin-perfectionist'
import storybook from 'eslint-plugin-storybook'

import localRules from './eslint-local-rules/index.js'
import {
  SORT_IMPORTS_OPTIONS,
  SORT_JSX_PROPS_OPTIONS,
  SORT_NAMED_IMPORTS_OPTIONS,
} from './lint-shared-options.mjs'
import smarthrUi from './packages/smarthr-ui/eslint/index.js'

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  ...smarthr,
  // HINT: smarthr-ui のコンポーネントを前提にしたルールは、このリポジトリが公開している推奨設定(smarthr-ui/eslint)を使う
  // - eslint-config-smarthr より後に指定する(同名の smarthr/xxx を無効にするため)
  smarthrUi.configs.recommended,
  ...storybook.configs['flat/recommended'],
  {
    plugins: {
      'local-rules': localRules,
      perfectionist,
    },
    rules: {
      'local-rules/best-practice-for-functions-deps': 'error',
      'local-rules/best-practice-for-use-latest': 'error',
      'local-rules/best-practice-for-use-layout-effect-ref': 'error',
      'local-rules/prohibit-namespace-import-export': 'error',
      'local-rules/require-client': 'error',
      // HINT: importの並びは perfectionist で検査する(import/order は oxlint に無く、sort-imports は oxlint で自動修正できないため)
      'import/order': 'off',
      'sort-imports': 'off',
      'perfectionist/sort-imports': ['error', SORT_IMPORTS_OPTIONS],
      'perfectionist/sort-named-imports': ['error', SORT_NAMED_IMPORTS_OPTIONS],
      'perfectionist/sort-jsx-props': ['error', SORT_JSX_PROPS_OPTIONS],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          fixStyle: 'inline-type-imports',
        },
      ],
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
        },
      ],
      'jsx-a11y/anchor-is-valid': 'error',
      'jsx-a11y/click-events-have-key-events': 'error',
      'jsx-a11y/label-has-associated-control': [
        'error',
        {
          controlComponents: ['Input', 'InputWithTooltip'],
        },
      ],
      'jsx-a11y/mouse-events-have-key-events': 'error',
      'jsx-a11y/no-noninteractive-element-interactions': [
        'error',
        { img: ['onLoad', 'onError'], form: ['onKeyDown'] },
      ],
      'jsx-a11y/no-noninteractive-element-to-interactive-role': [
        'error',
        {
          menu: ['menu'],
        },
      ],
      'jsx-a11y/no-static-element-interactions': 'error',
      'jsx-a11y/role-has-required-aria-props': 'error',
      'react-hooks/exhaustive-deps': [
        'error',
        {
          additionalHooks: 'useLayoutEffectRef',
        },
      ],
      // HINT: 将来eslint-config-smarthr側にデフォルトで含まれる予定。
      //  正式に取り込まれたタイミングでこの行は削除する
      'no-implicit-coercion': 'error',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'tailwind-variants',
              importNames: ['VariantProps'],
              message:
                'VariantPropsの利用は禁止されています。tvのvariants定義に依存せず、明示的な型定義を使用してください。',
            },
            {
              name: 'react',
              importNames: ['ComponentProps'],
              message:
                'ComponentPropsの利用は禁止されています。refの有無を明示するため、ComponentPropsWithRefまたはComponentPropsWithoutRefを使用してください。',
            },
          ],
        },
      ],
      'smarthr/a11y-anchor-has-href-attribute': [
        'error',
        {
          checkType: 'allow-spread-attributes',
        },
      ],
      'smarthr-ui/a11y-input-has-name-attribute': [
        'error',
        {
          checkType: 'allow-spread-attributes',
        },
      ],
      'smarthr-ui/best-practice-for-interactive-element': [
        'error',
        {
          additionalInteractiveComponentRegex: ['RichTextEditor'],
        },
      ],
      'smarthr/best-practice-for-tailwind-variants': 'error',
      'smarthr/best-practice-for-rest-parameters': 'error',
      'smarthr/best-practice-for-unnesessary-early-return': 'error',
      'smarthr/best-practice-for-unstable-dependencies': [
        'error',
        {
          additionalTargetHooks: ['useLayoutEffectRef'],
          additionalUnstableNames: [
            'icon',
            'prefix',
            'suffix',
            'footer',
            'subActionArea',
            'options',
            'items',
            'ref',
            '/Ref$/',
            '/^on[A-Z]/',
          ],
        },
      ],
      'smarthr/best-practice-for-lazy-variable': ['error', { fix: true }],
      'smarthr/best-practice-for-no-unnecessary-variable': [
        'error',
        {
          fix: false,
          maxComplexity: 3,
        },
      ],
      // HINT: eslint-config-smarthrはTODOとしてwarn導入中(2026/11)だが、smarthr-ui独自では
      // ブラウザの自動翻訳機能によるクラッシュ対策として重要なためerrorに引き上げる
      'smarthr-ui/require-safe-browser-translation': 'error',
    },
  },
  {
    files: ['packages/charts/**', 'packages/rich-text-editor/**'],
    rules: {
      'local-rules/require-client': 'off',
    },
  },
  {
    ignores: [
      'sandbox/',
      'storybook-static/',
      'packages/smarthr-ui/esm/',
      'packages/smarthr-ui/lib/',
    ],
  },
  {
    files: [
      '**/*.test.ts',
      '**/*.test.tsx',
      '**/__tests__/**',
      '**/*.stories.tsx',
      'packages/smarthr-ui/.storybook',
    ],
    rules: {
      'smarthr/best-practice-for-lazy-variable': 'off',
      'smarthr/best-practice-for-no-unnecessary-variable': 'off',
      'smarthr/best-practice-for-tailwind-variants': 'off',
      'smarthr/require-i18n-text': 'off',
      'local-rules/require-client': 'off',
      'local-rules/best-practice-for-use-layout-effect-ref': 'off',
      // HINT: javascript: URLのサニタイズ処理を検証するテストでは、無害化されることを
      // 確認するために意図的にjavascript: URLの文字列リテラルを書く必要があるため無効化する
      'no-script-url': 'off',
    },
  },
  {
    files: ['**/*.stories.tsx', 'packages/smarthr-ui/.storybook'],
    rules: {
      'smarthr-ui/a11y-form-control-in-form': 'off',
      'smarthr-ui/a11y-heading-in-sectioning-content': 'off',
    },
  },
  {
    // HINT: rich-text-editorのテストは、エディタ単体の挙動を検証するため、FormControlをform要素で囲まない
    // (form要素で囲むと、Enterキーでの送信など、検証の対象ではない挙動が加わるため)
    files: ['packages/rich-text-editor/**/*.test.tsx'],
    rules: {
      'smarthr-ui/a11y-form-control-in-form': 'off',
    },
  },
  {
    // HINT: VRT(視覚回帰テスト)のstories・テストファイルは全パターンを網羅して
    // 検証する目的上、通常は冗長になる記法(デフォルト値と同じ値の明示、単一キーのみの
    // object指定等)をあえて使う必要があるため、記法チェック系ルールのみ対象外にする
    files: ['**/VRT*.stories.tsx', '**/*.test.tsx'],
    rules: {
      'smarthr-ui/best-practice-for-default-props': 'off',
      'smarthr-ui/best-practice-for-object-props': 'off',
    },
  },
]
