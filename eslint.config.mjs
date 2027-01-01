import smarthr from 'eslint-config-smarthr'
import perfectionist from 'eslint-plugin-perfectionist'
import storybook from 'eslint-plugin-storybook'

import bestPracticeForFunctionsDeps from './eslint-local-rules/best-practice-for-functions-deps.js'
import bestPracticeForUseLatest from './eslint-local-rules/best-practice-for-use-latest.js'
import bestPracticeForUseLayoutEffectRef from './eslint-local-rules/best-practice-for-use-layout-effect-ref.js'
import requireClient from './eslint-local-rules/require-client.js'
import smarthrUi from './packages/smarthr-ui/eslint/index.js'

// HINT: importの並びを、これまで使っていた import/order・sort-imports と同じ順に保つための指定
// - 文字コード順に比べる(大文字が小文字より先に来る。perfectionist の 'alphabetical'・'natural' ではこの順にならない)
// - '/' だけは、もっとも小さい文字として扱う。import/order はパスを '/' で区切った要素ごとに比べていたため、
//   そのままの文字コード順では 'react/jsx-runtime' と 'react-dom' などの順が入れ替わってしまう。
//   型のimportで './x' を '../x' より先に書いている既存の並びも、この指定で保たれる
const IMPORT_SORT_OPTIONS = {
  type: 'custom',
  alphabet: `/${Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCharCode(i + 0x20))
    .join('')
    .replace('/', '')}`,
  order: 'asc',
  ignoreCase: false,
  specialCharacters: 'keep',
}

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
      'local-rules': {
        rules: {
          'best-practice-for-functions-deps': bestPracticeForFunctionsDeps,
          'best-practice-for-use-latest': bestPracticeForUseLatest,
          'best-practice-for-use-layout-effect-ref': bestPracticeForUseLayoutEffectRef,
          'require-client': requireClient,
        },
      },
      perfectionist,
    },
    rules: {
      'local-rules/best-practice-for-functions-deps': 'error',
      'local-rules/best-practice-for-use-latest': 'error',
      'local-rules/best-practice-for-use-layout-effect-ref': 'error',
      'local-rules/require-client': 'error',
      // HINT: importの並びは perfectionist で検査する(import/order は oxlint に無く、sort-imports は oxlint で自動修正できないため)
      'import/order': 'off',
      'sort-imports': 'off',
      'perfectionist/sort-imports': [
        'error',
        {
          ...IMPORT_SORT_OPTIONS,
          // HINT: '@/' で始まるaliasは、親階層のimportの前に、独立したグループとして置く(import/order の pathGroups と同じ)
          internalPattern: ['^@/.+'],
          newlinesBetween: 1,
          sortSideEffects: false,
          groups: [
            'value-builtin',
            'value-external',
            'value-internal',
            'value-parent',
            'value-sibling',
            'value-index',
            'type-import',
            // HINT: package.json の imports で定義した '#xxx' は、型のimportより後ろに置く(import/order での位置と同じ)
            'value-subpath',
            'unknown',
            // HINT: 副作用のためのimport(import './x.css' など)は並べ替えない(sortSideEffects: false)。
            // グループとして指定しておかないと、副作用のためのimportが続く箇所でも、パスの種類(親・同階層など)が変わるたびに空行を求められる
            { group: 'side-effect', newlinesInside: 'ignore' },
          ],
        },
      ],
      'perfectionist/sort-named-imports': ['error', IMPORT_SORT_OPTIONS],
      'perfectionist/sort-jsx-props': [
        'error',
        {
          type: 'unsorted',
          groups: [
            'key',
            'as',
            'namedAs',
            'ref',
            'namedRef',
            'role',
            'type',
            'id',
            'htmlFor',
            'form',
            'name',
            'required',
            'disabled',
            'readOnly',
            'value',
            'checked',
            'linkAttribute',
            'unknown',
            'tabIndex',
            'title',
            'styleType',
            'size',
            'width',
            'decoration',
            'className',
            'style',
            'ariaAttribute',
            'dataAttribute',
            'functions',
            'setCallback',
            'onCallback',
            'handleCallback',
            'prefix',
            'headerLike',
            'trigger',
            'children',
            'items',
            'button',
            'suffix',
          ],
          customGroups: [
            { groupName: 'key', elementNamePattern: '^key$' },
            { groupName: 'as', elementNamePattern: '^as$' },
            { groupName: 'namedAs', elementNamePattern: '^.+As$' },
            { groupName: 'ref', elementNamePattern: '^ref$' },
            { groupName: 'namedRef', elementNamePattern: '^.+Ref$' },
            { groupName: 'role', elementNamePattern: '^role$' },
            { groupName: 'type', elementNamePattern: '^type$' },
            { groupName: 'id', elementNamePattern: '(^id|Id)$' },
            { groupName: 'htmlFor', elementNamePattern: '^htmlFor$' },
            { groupName: 'form', elementNamePattern: '^form$' },
            { groupName: 'name', elementNamePattern: '^name$' },
            { groupName: 'required', elementNamePattern: '^required$' },
            { groupName: 'disabled', elementNamePattern: '^disabled(Reason)?$' },
            { groupName: 'readOnly', elementNamePattern: '^readOnly$' },
            { groupName: 'value', elementNamePattern: '^(value|defaultValue)$' },
            { groupName: 'checked', elementNamePattern: '^(checked|selected(.+)?)$' },
            { groupName: 'linkAttribute', elementNamePattern: '^(href|target|rel)$' },
            { groupName: 'tabIndex', elementNamePattern: '^tabIndex$' },
            { groupName: 'title', elementNamePattern: '^title$' },
            { groupName: 'styleType', elementNamePattern: '^(styleType|variant)$' },
            { groupName: 'size', elementNamePattern: '^size$' },
            { groupName: 'setCallback', elementNamePattern: '^set[A-Z]' },
            { groupName: 'width', elementNamePattern: '((^w|W)idth|(^h|H)eight)$' },
            {
              groupName: 'decoration',
              elementNamePattern: '^(color|wide|weight|leading|triggerType|innerMargin|padding)$',
            },
            { groupName: 'className', elementNamePattern: '(^c|C)lassName(s)?$' },
            { groupName: 'style', elementNamePattern: '^style$' },
            { groupName: 'ariaAttribute', elementNamePattern: '^aria' },
            { groupName: 'dataAttribute', elementNamePattern: '^data-' },
            { groupName: 'functions', elementNamePattern: '^functions$' },
            { groupName: 'onCallback', elementNamePattern: '^on[A-Z]' },
            { groupName: 'handleCallback', elementNamePattern: '^handle[A-Z]' },
            { groupName: 'prefix', elementNamePattern: '^(prefix|icon)$' },
            { groupName: 'headerLike', elementNamePattern: '^(header|heading|label|legend)$' },
            { groupName: 'trigger', elementNamePattern: '^trigger$' },
            { groupName: 'children', elementNamePattern: '^(children|message)$' },
            { groupName: 'items', elementNamePattern: '((^i|I)tems|(^o|O)ptions)$' },
            { groupName: 'button', elementNamePattern: 'Button$' },
            {
              groupName: 'suffix',
              elementNamePattern: '(^suffix|^footer|^subActionArea|Message)$',
            },
          ],
        },
      ],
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
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportAllDeclaration',
          message: 'export * は使用できません。明示的なexportを使用してください。',
        },
        {
          selector: 'ExportNamedDeclaration[specifiers.0.type="ExportNamespaceSpecifier"]',
          message: 'export * as は使用できません。個別にimportしてオブジェクトを構築してください。',
        },
        {
          selector: 'ImportNamespaceSpecifier',
          message: 'import * as は使用できません。個別にimportしてください。',
        },
      ],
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
