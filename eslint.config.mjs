import tseslint from 'typescript-eslint'

import smarthrUi from './packages/smarthr-ui/eslint/index.js'

// smarthr-ui が公開しているルール(packages/smarthr-ui/eslint/、利用側では smarthr-ui/eslint)を、ESLint で実行するための設定
// HINT: このリポジトリの lint は oxlint(oxlint.config.mts)で行っている。ESLint は、次の確認のためだけに残している
// - 利用プロダクトの多くは、このルールを ESLint で使う。ESLint 上で実際に動くことを確かめる
// - このリポジトリのコードに対して、意図どおりに検知する(検知が無い)ことを確かめる
// そのため、smarthr-ui/xxx 以外のルール(eslint-config-smarthr など)は読み込んでいない
// - smarthr-ui/xxx のオプションと、ファイルごとの無効化は、oxlint.config.mts と同じ内容にしている。変更する際は、両方に同じ変更を加えること
// - コード中で検知を無効にするコメントは、smarthr-ui/xxx を指すものだけ eslint-disable で書く(oxlint も eslint-disable を解釈するため、両方に効く)。
//   それ以外のルールは oxlint-disable で書く。ESLint は、定義の無いルールを eslint-disable コメントで指定すると
//   「Definition for rule … was not found」のエラーにするため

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
