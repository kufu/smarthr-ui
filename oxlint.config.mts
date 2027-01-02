import smarthr from 'oxlint-config-smarthr'

import {
  SORT_IMPORTS_OPTIONS,
  SORT_JSX_PROPS_OPTIONS,
  SORT_NAMED_IMPORTS_OPTIONS,
} from './lint-shared-options.mjs'
import smarthrUi from './packages/smarthr-ui/eslint/oxlint.js'

import type { OxlintConfig } from 'oxlint'

// ESLint(eslint.config.mjs)と並走させるための oxlint の設定
// HINT: 検査の内容は eslint.config.mjs に合わせている。ルールを追加・変更する際は、両方に同じ変更を加えること
// - overrides の files は、このファイルの場所(リポジトリのルート)からのパスで判定される。そのため、各パッケージではなくルートに置いている
// - ルール名の接頭辞は、ESLint と異なるものがある(@typescript-eslint/ → typescript/、react-hooks/ → react/)
// - oxlint に無いルール(import/order・no-restricted-syntax など)は、ESLint だけが検査する

const STATIC_ELEMENT_INTERACTION_HANDLERS = [
  'onFocus',
  'onBlur',
  'onKeyDown',
  'onKeyPress',
  'onKeyUp',
  'onClick',
  'onContextMenu',
  'onDoubleClick',
  'onDrag',
  'onDragEnd',
  'onDragEnter',
  'onDragLeave',
  'onDragOver',
  'onDragStart',
  'onDrop',
  'onMouseDown',
  'onMouseEnter',
  'onMouseLeave',
  'onMouseMove',
  'onMouseOut',
  'onMouseOver',
  'onMouseUp',
]

const STORIES = ['**/*.stories.tsx', 'packages/smarthr-ui/.storybook/**']

const config: OxlintConfig = {
  // HINT: smarthr-ui のコンポーネントを前提にしたルールは、このリポジトリが公開している推奨設定(smarthr-ui/oxlint)を使う
  // - oxlint-config-smarthr より後に指定する(同名の smarthr/xxx を無効にするため)
  // - 推奨設定は plugin を 'smarthr-ui/eslint' という名前で指定しているが、ルートの package.json は smarthr-ui を依存に持たないため、
  //   設定ファイルの場所(ルート)からは解決できない。そのため、推奨設定からは plugin の指定を外し、
  //   下の jsPlugins で、リポジトリ内の実装へのパスを指定している
  extends: [smarthr, { ...smarthrUi, jsPlugins: [] }],
  plugins: ['typescript', 'import', 'react', 'jsx-a11y'],
  // HINT: oxlint が既定で有効にするルール(correctness)は、無効にせずそのまま使う(ESLint では検査していないルールを含む)
  // - 既定の重大度は warn で、検知があっても lint は成功する。見落とさないよう error にしている
  // - 意図した実装が検知される場合は、ルールを無効にせず、その箇所に理由を書いて oxlint-disable する
  categories: { correctness: 'error' },
  // HINT: 型情報が必要なルールを実行する(oxlint-tsgolint を使う)。ファイルごとに、最寄りの tsconfig.json が使われる
  // - 有効にしないと、型情報が必要なルールは、設定していても警告なしで実行されない
  options: { typeAware: true },
  jsPlugins: [
    { name: 'smarthr-ui', specifier: './packages/smarthr-ui/eslint/index.js' },
    { name: 'local-rules', specifier: './eslint-local-rules/index.js' },
    { name: 'perfectionist', specifier: 'eslint-plugin-perfectionist' },
    { name: 'storybook', specifier: 'eslint-plugin-storybook' },
  ],
  ignorePatterns: [
    // HINT: ESLint の検査対象(各パッケージの lint:eslint が指定している .ts・.tsx)に合わせ、JavaScript のファイルは対象外にする
    '**/*.{js,cjs,mjs,jsx}',
    'sandbox/',
    'storybook-static/',
    'packages/smarthr-ui/esm/',
    'packages/smarthr-ui/lib/',
  ],
  rules: {
    'local-rules/best-practice-for-functions-deps': 'error',
    'local-rules/best-practice-for-use-latest': 'error',
    'local-rules/best-practice-for-use-layout-effect-ref': 'error',
    'local-rules/prohibit-namespace-import-export': 'error',
    'local-rules/require-client': 'error',
    'perfectionist/sort-imports': ['error', SORT_IMPORTS_OPTIONS],
    'perfectionist/sort-named-imports': ['error', SORT_NAMED_IMPORTS_OPTIONS],
    'perfectionist/sort-jsx-props': ['error', SORT_JSX_PROPS_OPTIONS],
    'typescript/consistent-type-definitions': ['error', 'type'],
    'typescript/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
    'typescript/no-import-type-side-effects': 'error',
    'typescript/no-unused-vars': [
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
      { controlComponents: ['Input', 'InputWithTooltip'] },
    ],
    'jsx-a11y/mouse-events-have-key-events': 'error',
    'jsx-a11y/no-noninteractive-element-interactions': [
      'error',
      { img: ['onLoad', 'onError'], form: ['onKeyDown'] },
    ],
    'jsx-a11y/no-noninteractive-element-to-interactive-role': ['error', { menu: ['menu'] }],
    // HINT: 対象のイベントを、ESLint(eslint-plugin-jsx-a11y)の既定と同じにしている
    // - oxlint の既定は onClick・onMouseDown・onMouseUp・onKeyPress・onKeyDown・onKeyUp の6つだけで、onFocus などを付けた要素が検知されない
    'jsx-a11y/no-static-element-interactions': [
      'error',
      { handlers: STATIC_ELEMENT_INTERACTION_HANDLERS },
    ],
    'jsx-a11y/role-has-required-aria-props': 'error',
    'react/exhaustive-deps': ['error', { additionalHooks: 'useLayoutEffectRef' }],
    // HINT: td・th は操作要素として扱われるため、中身からラベルを探せるよう設定している
    // - depth: 中身を探す深さ。td > Button > Icon のような構造を辿れるよう、既定(2)より深くしている
    // - controlComponents: 操作要素として扱うコンポーネント。それ自身が検査の対象になる(中身の無い <Button /> などが検知される)。
    //   td・th の中身を探すときには、ラベルとして数えられなくなる(指定しない場合は、中身のコンポーネントがラベルとして数えられ、<td><Button /></td> が検知されない)
    'jsx-a11y/control-has-associated-label': [
      'error',
      { depth: 3, controlComponents: ['Button', 'UnstyledButton', 'AnchorButton', 'TextLink'] },
    ],
    // HINT: ここから2つは、eslint-config-smarthr での設定に合わせるための指定(oxlint-config-smarthr の設定が、ESLint での実際の検査と異なるもの)
    // - no-redeclare: ESLint では TypeScript のファイルで無効になっている(型と値を同じ名前で宣言している箇所が検知されるため)
    'no-redeclare': 'off',
    // - jsx-curly-brace-presence: ESLint では children を検査しない(children: 'ignore')
    'react/jsx-curly-brace-presence': [
      'error',
      { props: 'never', children: 'ignore', propElementValues: 'always' },
    ],
    // HINT: ここから9つは、eslint-config-smarthr では有効(または error)だが、oxlint-config-smarthr では有効になっていない(または warn の)ルール
    // - oxlint-config-smarthr 側で対応されたら、ここでの指定は削除する
    // - import/no-useless-path-segments は oxlint に実装が無く、ESLint だけが検査している
    'arrow-body-style': ['error', 'as-needed'],
    'object-shorthand': ['error', 'properties'],
    'prefer-arrow-callback': 'warn',
    'prefer-regex-literals': 'error',
    'no-implicit-globals': 'error',
    'no-implied-eval': 'error',
    'react/require-render-return': 'error',
    'prefer-const': ['error', { destructuring: 'all', ignoreReadBeforeAssign: true }],
    'prefer-spread': 'error',
    'no-implicit-coercion': 'error',
    // HINT: ここから2つは、型情報が必要なルール(ESLint の dot-notation・no-return-await に相当する検査)
    // - typescript/dot-notation は oxlint-config-smarthr が有効にしている。ここでは指定していないが、型情報つきの実行で検査される
    // - typescript/return-await の 'in-try-catch' は、ESLint の no-return-await が検知する箇所をすべて検知する。
    //   加えて、try の中で await せずに Promise を return している箇所も検知する(例外を catch できないため)
    'typescript/return-await': ['error', 'in-try-catch'],
    // HINT: ここから7つは、oxlint が既定で有効にするルール(correctness)のうち、型情報が必要なもの
    // - 型情報つきの実行を導入した時点で検知があるため、一時的に無効にしている(件数は、導入時点での3パッケージの合計)
    // - TODO: 1つずつ有効にする(https://github.com/kufu/smarthr-ui/issues/7986)
    // - 検知が無かったルール(typescript/no-array-delete・no-for-in-array など)は、無効にせず、そのまま有効にしている
    'typescript/no-floating-promises': 'off', // 21件
    'typescript/no-base-to-string': 'off', // 10件
    'typescript/restrict-template-expressions': 'off', // 9件
    'typescript/await-thenable': 'off', // 57件
    'typescript/no-misused-spread': 'off', // 1件
    'typescript/unbound-method': 'off', // 60件
    'typescript/no-useless-default-assignment': 'off', // 46件(chartsのみ。tsconfigでstrictNullChecksが無効のため、全ファイルでエラーになる)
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
    'smarthr/a11y-anchor-has-href-attribute': ['error', { checkType: 'allow-spread-attributes' }],
    'smarthr-ui/a11y-input-has-name-attribute': ['error', { checkType: 'allow-spread-attributes' }],
    'smarthr-ui/best-practice-for-interactive-element': [
      'error',
      { additionalInteractiveComponentRegex: ['RichTextEditor'] },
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
      { fix: false, maxComplexity: 3 },
    ],
    'smarthr-ui/require-safe-browser-translation': 'error',
  },
  overrides: [
    // HINT: eslint-plugin-storybook の推奨設定(flat/recommended)と同じ内容
    // - 推奨設定は ESLint 用の形式のため、oxlint では同じ内容を書いている。eslint-plugin-storybook を更新した際は、差が無いか確認すること
    {
      files: ['**/*.stories.{ts,tsx,js,jsx,mjs,cjs}', '**/*.story.{ts,tsx,js,jsx,mjs,cjs}'],
      rules: {
        'react/rules-of-hooks': 'off',
        'storybook/await-interactions': 'error',
        'storybook/context-in-play-function': 'error',
        'storybook/default-exports': 'error',
        'storybook/hierarchy-separator': 'warn',
        'storybook/no-redundant-story-name': 'warn',
        'storybook/no-renderer-packages': 'error',
        'storybook/prefer-pascal-case': 'warn',
        'storybook/static-csf-properties': 'error',
        'storybook/story-exports': 'error',
        'storybook/use-storybook-expect': 'error',
        'storybook/use-storybook-testing-library': 'error',
      },
    },
    {
      files: ['**/.storybook/main.{js,cjs,mjs,ts}'],
      rules: { 'storybook/no-uninstalled-addons': 'error' },
    },
    {
      files: ['packages/charts/**', 'packages/rich-text-editor/**'],
      rules: {
        'local-rules/require-client': 'off',
      },
    },
    {
      files: ['**/*.test.ts', '**/*.test.tsx', '**/__tests__/**', ...STORIES],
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
      files: STORIES,
      rules: {
        'smarthr-ui/a11y-form-control-in-form': 'off',
        'smarthr-ui/a11y-heading-in-sectioning-content': 'off',
        // HINT: 表示の確認のために、中身の無いセル(td・th)を書くことがある
        'jsx-a11y/control-has-associated-label': 'off',
      },
    },
    {
      // HINT: テストでは、コンポーネントの外の変数に、コンポーネント内の関数(stateの更新関数など)を代入して、テストから呼び出すことがある
      files: ['**/*.test.ts', '**/*.test.tsx', '**/__tests__/**'],
      rules: {
        'react/globals': 'off',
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
  ],
}

export default config
