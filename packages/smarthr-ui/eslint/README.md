# smarthr-ui/eslint

smarthr-ui のコンポーネントを前提にした ESLint のルールと、その推奨設定です。smarthr-ui のバージョンに合ったルールを、smarthr-ui の更新だけで利用できます。

- ルールの一覧と、各ルールの説明は [rules](./rules) を参照してください
- ルール名は `smarthr-ui/xxx` です

## 使い方

smarthr-ui を利用しているパッケージの設定に、推奨設定を取り込みます。

### ESLint

```js
// eslint.config.mjs
import smarthr from 'eslint-config-smarthr'
import smarthrUi from 'smarthr-ui/eslint'

export default [...smarthr, smarthrUi.configs.recommended]
```

### oxlint

```ts
// oxlint.config.ts
import { defineConfig } from 'oxlint'
import smarthr from 'oxlint-config-smarthr'
import smarthrUi from 'smarthr-ui/oxlint'

export default defineConfig({
  extends: [smarthr, smarthrUi],
})
```

- 既に `oxlint.config.ts` がある場合は、その `extends` に追加してください
- `.oxlintrc.json` を利用している場合は、設定を `oxlint.config.ts` に移し、`.oxlintrc.json` を削除してください。同じディレクトリに両方のファイルがあると、oxlint はエラーになります
- oxlint は 1.59.0 以上が必要です
- `eslint-plugin-smarthr` は 6.38.0 以上(`oxlint-config-smarthr` は 0.1.36 以上)が必要です
  - `smarthr-ui/oxlint` は、後述の `smarthr/xxx` を無効にします。oxlint は、プラグインに存在しないルールを設定すると、無効の指定でも設定の読み込みに失敗するため、対象のルールがすべて揃っているバージョンが必要です
  - バージョンが古い場合、`Rule 'xxx' not found in plugin 'smarthr'` というエラーになります
- `smarthr-ui/oxlint` は、`oxlint-config-smarthr` と併せて利用してください（後述の `smarthr/xxx` を無効にする指定が、`oxlint-config-smarthr` が読み込むプラグインを前提にしているため）

### 重大度・オプションを変更する

推奨設定のあとに、`smarthr-ui/xxx` の名前で指定します。

```js
export default [
  ...smarthr,
  smarthrUi.configs.recommended,
  {
    rules: {
      'smarthr-ui/component-name': 'off',
    },
  },
]
```

## 注意点

- 推奨設定は、`eslint-config-smarthr` / `oxlint-config-smarthr` より**後**に指定してください。前に指定すると、後述の `smarthr/xxx` を無効にする指定が上書きされ、同じ内容が二重に報告されたり、移行を案内するエラーが表示され続けたりします
- 設定ファイルは、smarthr-ui を依存に持つパッケージに置いてください。`smarthr-ui/eslint`・`smarthr-ui/oxlint` は設定ファイルの位置から解決されるため、smarthr-ui を依存に持たない場所（モノレポのルートなど）に置くと読み込めません
- lint を実行するディレクトリに、`compilerOptions.paths` を定義した `tsconfig.json` が必要です。一部のルールが、実行するディレクトリの `tsconfig.json` から `compilerOptions.paths` を参照するためです。見つからない場合は、エラーになります
  - `compilerOptions.paths` は、その `tsconfig.json` に直接定義してください。`extends` で継承した定義は参照されません
  - 実行するディレクトリに `.eslintrc.js` または `.eslintrc` があり、`parserOptions.project` が指定されている場合は、`tsconfig.json` ではなく、指定されているファイルが参照されます。詳細は [a11y-prohibit-sectioning-content-in-form の前提条件](./rules/a11y-prohibit-sectioning-content-in-form/README.md#前提条件) を参照してください
  - モノレポのルートなど、`tsconfig.json` が無いディレクトリから実行する場合は注意してください
- 1つの設定で利用できる smarthr-ui は1つです。ワークスペースごとに異なるバージョンの smarthr-ui を利用している場合は、ワークスペースごとに設定を置いてください
- 新しいルールは `warn` で追加され、一定期間のあと `error` に変更されます

## eslint-plugin-smarthr の `smarthr/xxx` からの移行

これらのルールは、以前は [eslint-plugin-smarthr](https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr) が `smarthr/xxx` という名前で提供していました。

1. 上記のとおり、推奨設定を取り込みます。推奨設定は、同名の `smarthr/xxx` を無効にするため、同じ内容が二重に報告されることはありません
2. 設定や `eslint-disable` コメントで指定しているルール名を、`smarthr/xxx` から `smarthr-ui/xxx` に変更します。対象は [rules](./rules) にあるルールのみです（それ以外の `smarthr/xxx` は、引き続き eslint-plugin-smarthr が提供します）

### ルール名の置換

ルール名は、smarthr-ui に含まれるスクリプトで置換できます。置換するファイル・ディレクトリを指定して実行してください。

```sh
# 置換される箇所を確認する(ファイルは変更しません)
node node_modules/smarthr-ui/eslint/migrate-rule-names.js --dry-run src eslint.config.mjs

# 置換する
node node_modules/smarthr-ui/eslint/migrate-rule-names.js src eslint.config.mjs
```

- 対象は、拡張子が `js` / `jsx` / `ts` / `tsx` / `mjs` / `cjs` / `mts` / `cts` / `json` / `jsonc` のファイルです。`node_modules` などのディレクトリは対象外です
- smarthr-ui に移行したルールの名前だけを置換します。oxlint の設定で使われる `eslint-plugin-smarthr/xxx` の形式も、`smarthr-ui/xxx` に置換します
- 置換後に、lint を実行して結果を確認してください
