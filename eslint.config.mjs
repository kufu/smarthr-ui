import tseslint from 'typescript-eslint'

import smarthrUi from './packages/smarthr-ui/eslint/index.js'

// smarthr-ui が公開しているルール(packages/smarthr-ui/eslint/、利用側では smarthr-ui/eslint)を、ESLint で実行するための設定
// HINT: このリポジトリの lint は oxlint(oxlint.config.mts)で行っている。ESLint は、次の確認のためだけに残している
// - 利用プロダクトの多くは、このルールを ESLint で使う。ESLint 上で実際に動くことを確かめる
// - このリポジトリのコードに対して、意図どおりに検知する(検知が無い)ことを確かめる
// そのため、smarthr-ui/xxx 以外のルール(eslint-config-smarthr など)は読み込んでいない
// - smarthr-ui/xxx のオプションと、ファイルごとの無効化は、oxlint.config.mts と同じ内容にしている。変更する際は、両方に同じ変更を加えること

// HINT: コード中の eslint-disable コメントの多くは、oxlint で検査しているルール(この設定では読み込んでいない plugin のルール)を指している。
// ESLint は、定義の無いルールを eslint-disable コメントで指定するとエラーにするため、名前だけを持つ、何も検査しない plugin を登録している
// - eslint-disable コメントで新しい plugin のルールを指定して、ESLint が「Definition for rule … was not found」と報告した場合は、ここに追加する
const PLUGIN_NAMES_ONLY_FOR_DISABLE_COMMENTS = [
  '@typescript-eslint',
  'import',
  'jsx-a11y',
  'local-rules',
  'perfectionist',
  'react',
  'react-hooks',
  'smarthr',
  'storybook',
]
const NOOP_RULE = { create: () => ({}) }
const NOOP_PLUGIN = {
  // どの名前のルールを参照されても、何も検査しないルールを返す
  rules: new Proxy({}, { get: () => NOOP_RULE, has: () => true }),
}

/**
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  {
    ignores: [
      'sandbox/',
      '**/storybook-static/',
      'packages/*/esm/',
      'packages/*/lib/',
      // HINT: oxlint と同じく、TypeScript のファイルだけを対象にする
      '**/*.{js,cjs,mjs,jsx}',
    ],
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: Object.fromEntries(
      PLUGIN_NAMES_ONLY_FOR_DISABLE_COMMENTS.map((name) => [name, NOOP_PLUGIN]),
    ),
    linterOptions: {
      // HINT: oxlint で検査しているルールのための eslint-disable コメントは、この設定では使われない。不要なコメントとして報告しない
      reportUnusedDisableDirectives: 'off',
    },
  },
  // HINT: 推奨設定は、eslint-plugin-smarthr の同名のルール(smarthr/xxx)を無効にする指定を含む(この設定では、もともと何も検査しない)
  smarthrUi.configs.recommended,
  {
    rules: {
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
      // HINT: 推奨設定では warn で導入中だが、ブラウザの自動翻訳機能によるクラッシュ対策として重要なため、このリポジトリでは error にしている
      'smarthr-ui/require-safe-browser-translation': 'error',
    },
  },
  {
    files: ['**/*.stories.tsx', 'packages/smarthr-ui/.storybook/**'],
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
