import { fileURLToPath } from 'node:url'

import smarthr from 'oxlint-config-smarthr'

import {
  SORT_IMPORTS_OPTIONS,
  SORT_JSX_PROPS_OPTIONS,
  SORT_NAMED_IMPORTS_OPTIONS,
} from './lint-shared-options.mjs'
import smarthrUi from './packages/smarthr-ui/eslint/oxlint.js'

import type { OxlintConfig } from 'oxlint'

// このリポジトリの lint(oxlint)の設定
// HINT: 以前は ESLint(eslint-config-smarthr)で行っていた検査を、oxlint に移したもの
// - overrides の files は、このファイルの場所(リポジトリのルート)からのパスで判定される。そのため、各パッケージではなくルートに置いている
// - ルール名の接頭辞は、ESLint と異なるものがある(@typescript-eslint/ → typescript/、react-hooks/ → react/)。
//   コード中の oxlint-disable コメントは、ESLint での名前(@typescript-eslint/xxx・react-hooks/xxx)のままでも、oxlint が解釈する
// - コード中で検知を無効にするコメントは、oxlint-disable で書く。smarthr-ui/xxx を指すものだけは eslint-disable で書く
//   (ESLint でも実行しているため。oxlint は eslint-disable も解釈する。理由は eslint.config.mjs のコメントを参照)
// - ESLint(eslint.config.mjs)は、smarthr-ui が公開しているルール(smarthr-ui/xxx)を ESLint 上でも実行して確かめるためだけに残している。
//   smarthr-ui/xxx のオプションや、ファイルごとの無効化を変更する際は、eslint.config.mjs にも同じ変更を加えること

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
  // HINT: oxlint が既定で有効にするルール(correctness)は、無効にせずそのまま使う
  // - 既定の重大度は warn で、検知があっても lint は成功する。見落とさないよう error にしている
  // - 意図した実装が検知される場合は、ルールを無効にせず、その箇所に理由を書いて oxlint-disable する
  categories: { correctness: 'error' },
  jsPlugins: [
    { name: 'smarthr-ui', specifier: './packages/smarthr-ui/eslint/index.js' },
    { name: 'local-rules', specifier: './eslint-local-rules/index.js' },
    { name: 'perfectionist', specifier: 'eslint-plugin-perfectionist' },
    { name: 'storybook', specifier: 'eslint-plugin-storybook' },
  ],
  ignorePatterns: [
    // HINT: 検査の対象は TypeScript のファイル(.ts・.tsx)だけにし、JavaScript のファイルは対象外にする
    // (ESLint で検査していたときの対象と同じ。eslint.config.mjs も同じ対象にしている)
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
    // HINT: 次のルールは、eslint-config-smarthr では有効だが、このリポジトリでは検査していない(以前は ESLint で検査していた)
    // - import/no-useless-path-segments: oxlint に実装が無い。冗長なパス(./../x など)が書かれることはまれなため、検査しないことを受け入れている
    // - react/require-render-return など、クラスコンポーネントや古い API だけが対象のルール: oxlint-config-smarthr には追加されていない
    // - no-implicit-globals: oxlint-config-smarthr には追加されていない。import・export を持たないファイルだけが対象で、検査する意味が薄いため、
    //   このリポジトリでも指定していない
    // HINT: oxlint-config-smarthr は sort-imports を有効にしているが、このリポジトリでは import の並びを perfectionist で検査している
    'sort-imports': 'off',
    // HINT: ここから15個は、oxlint が既定で有効にするルール(correctness)のうち、型情報が必要なもの
    // - 型情報つきの実行(oxlint-tsgolint)は、oxlint-config-smarthr が有効にしている(options.typeAware)。
    //   ESLint の dot-notation・no-return-await に相当する typescript/dot-notation・typescript/return-await も、oxlint-config-smarthr の指定で検査される
    // - oxlint-config-smarthr は、oxlint が既定で有効にする型情報つきのルールをすべて無効にしている(https://github.com/kufu/tamatebako/issues/1880)。
    //   このリポジトリでは、検知が無いもの・検知に対応したものから、先に有効にしている
    // - TODO: oxlint-config-smarthr で有効化されたら、この記述を削除する
    // - 型情報が必要なルールは、すべて有効にした(https://github.com/kufu/smarthr-ui/issues/7986)
    'typescript/no-array-delete': 'error',
    'typescript/no-duplicate-type-constituents': 'error',
    'typescript/no-for-in-array': 'error',
    'typescript/no-meaningless-void-operator': 'error',
    'typescript/no-redundant-type-constituents': 'error',
    'typescript/no-unsafe-unary-minus': 'error',
    'typescript/require-array-sort-compare': 'error',
    // 待っていない Promise を検知する。意図して待たない場合は、その箇所に理由を書いて oxlint-disable する
    // (void を付ける書き方は、no-void で検知されるため使わない)
    'typescript/no-floating-promises': 'error',
    // 文字列にすると [object Object] になりうる値を、文字列の連結・テンプレート文字列・toString() に使っている箇所を検知する。
    // 実際には文字列・数値しか来ない箇所は、その箇所に理由を書いて oxlint-disable する
    'typescript/no-base-to-string': 'error',
    'typescript/restrict-template-expressions': 'error',
    // Promise(thenable)ではない値への await を検知する。
    // テストの act は、同期のコールバックを渡した場合も、await すると実行時の動きが変わる(次のタスクまで待ち、予約された更新を処理する)。
    // await を外さず、コールバックを async にして、型のうえでも Promise を返す形にする
    'typescript/await-thenable': 'error',
    // スプレッド構文で展開すると意図しない結果になりうる値(クラスのインスタンス・関数・Promise・文字列など)の展開を検知する
    'typescript/no-misused-spread': 'error',
    // setTimeout・setInterval などに、文字列でコードを渡している箇所を検知する。
    // 型情報を使わない no-implied-eval(oxlint-config-smarthr が有効にしている)とは別のルールで、
    // 型から文字列と分かる値(変数・関数の戻り値など)を渡している箇所も検知する
    'typescript/no-implied-eval': 'error',
    // 既定値を指定しても使われることが無い箇所(型のうえで undefined にならない引数・分割代入の既定値)を検知する。
    // charts は無効にしている(下の overrides を参照)
    'typescript/no-useless-default-assignment': 'error',
    // メソッドを、オブジェクトから切り離して参照している箇所(分割代入・変数への代入など)を検知する。呼び出したときに this が失われるため。
    // - 自前の型は、this を使わない関数を、メソッドの記法(f(): void)ではなく関数のプロパティの記法(f: () => void)で書く
    // - 公開している型で、すでにメソッドの記法で書かれているものは、記法を変えずに this: void を明示する(f(this: void): void)。
    //   関数のプロパティの記法に変えると、引数の型の比較が厳密になり、利用側で引数の型を狭めて書いたモックなどが型エラーになるため
    // - 外部の型定義がメソッドの記法の場合は、切り離さずに obj.f(…) の形で呼ぶ
    'typescript/unbound-method': 'error',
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
    // HINT: storybook/no-uninstalled-addons は、既定では「oxlint を実行したディレクトリの package.json」を見る。
    // lint-staged はリポジトリのルートで、各パッケージの lint はパッケージのディレクトリで oxlint を実行するため、
    // どこから実行しても同じ結果になるように、パッケージごとに package.json の場所を絶対パスで指定している
    ...['smarthr-ui', 'charts'].map((name) => ({
      files: [`packages/${name}/.storybook/main.{js,cjs,mjs,ts}`],
      rules: {
        'storybook/no-uninstalled-addons': [
          'error',
          {
            packageJsonLocation: fileURLToPath(
              new URL(`./packages/${name}/package.json`, import.meta.url),
            ),
          },
        ],
      },
    })),
    {
      files: ['packages/charts/**', 'packages/rich-text-editor/**'],
      rules: {
        'local-rules/require-client': 'off',
      },
    },
    {
      // HINT: typescript/no-useless-default-assignment は、tsconfig の strictNullChecks が有効であることを前提にしている。
      // charts の tsconfig.json は strict: false のため、すべてのファイルで
      // 「This rule requires the `strictNullChecks` compiler option to be turned on」というエラーになる(実際の違反ではない)
      // - TODO: charts の tsconfig で strict(strictNullChecks)を有効にしたら、この指定を削除する
      files: ['packages/charts/**'],
      rules: {
        'typescript/no-useless-default-assignment': 'off',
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
