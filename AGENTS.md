# AGENTS.md

このファイルは、Claude Code (claude.ai/code) などのAIコーディングエージェントがこのリポジトリで作業する際のガイドです。

## 取り扱い注意事項

このリポジトリは public です。作業中に他のプライベートリポジトリ（社内の別プロダクト、非公開のコードベースなど）の名前や内容に言及する必要が生じても、PR本文・コミットメッセージ・コードコメント・Issueなど公開される場所には書かないでください。

## プロジェクト概要

SmartHR UI は、SmartHR の全アプリケーションで使用される React コンポーネントライブラリです。pnpm モノレポ構成で、3つのパッケージがあります：
- **`packages/smarthr-ui`** — メインの UI コンポーネントライブラリ（npm に `smarthr-ui` として公開）
- **`packages/charts`** — チャートコンポーネント（npm に `@smarthr/smarthr-ui-charts` として公開）
- **`packages/rich-text-editor`** — リッチテキストエディタコンポーネント（npm に `@smarthr-ui/rich-text-editor` として公開）

## よく使うコマンド

各パッケージへのコマンドはルートのショートカット `pnpm ui`（smarthr-ui）または `pnpm charts`（charts）で実行します：

```sh
# セットアップ
pnpm install

# smarthr-ui の Storybook 起動（ポート 6006）
pnpm ui dev

# charts の Storybook 起動（ポート 6007）
pnpm charts dev

# 全テスト実行（ウォッチモード）
pnpm ui test

# 単一テストファイルの実行
pnpm ui test -- --run src/components/Button/Button.test.tsx

# パターンに一致するテストの実行
pnpm ui test -- --run -t "Button"

# リポジトリ専用のlintルール（eslint-local-rules/）のテスト実行
pnpm test:eslint-local-rules

# Lint（oxlint, knip, prettier, tsc を並列実行）
pnpm ui lint

# smarthr-ui が公開しているルール（packages/smarthr-ui/eslint/）を、ESLint で実行（CIでも実行される。後述の「lintの構成」を参照）
pnpm lint:eslint-smarthr-ui-rules

# フォーマット（自動修正。oxlint の --fix と prettier）
pnpm ui format

# ビルド
pnpm ui build

# Storybook ストーリーの雛形生成
pnpm ui scaffold:storybook
```

## アーキテクチャ

### スタイリング: Tailwind CSS + tailwind-variants
コンポーネントは **Tailwind CSS v3** と **tailwind-variants (`tv`)** を使用してバリアントベースのスタイリングを行います。Tailwind プリセットは `packages/smarthr-ui/src/smarthr-ui-preset.ts` に定義されており、カスタムデザイントークン（色、スペーシング、フォントサイズ、シャドウ、z-index、幅）を含みます。コンポーネントは `tv()` でクラス名を生成します（CSS-in-JS ではありません）。

利用者はスタイル適用のために `smarthr-ui/smarthr-ui.css` をインポートする必要があります。styled-components には依存していません。

### コンポーネント構成
各コンポーネントは `packages/smarthr-ui/src/components/<ComponentName>/` に配置され、以下のファイルで構成されます：
- `ComponentName.tsx` — 実装（`forwardRef`、`memo`、`tv()` を使用）
- `ComponentName.test.tsx` — Vitest + Testing Library テスト
- `stories/` — Storybook ストーリー（`*.stories.tsx`）と VRT ストーリー（`VRT*.stories.tsx`）
- `index.ts` — バレルエクスポート

すべての公開コンポーネントは `packages/smarthr-ui/src/index.ts` から再エクスポートされます。

### 国際化（i18n）
コンポーネントは `src/intl/` のカスタム i18n システムを使用します。ユーザー向けテキストは `<Localizer>` または `useIntl()` でラップします。ロケールファイルは `src/intl/locales/` にあります。`react-intl` は peer dependency です。

### テーマ
デザイントークンは `src/themes/` に定義され、`createTheme()` で公開されます。`ThemeProvider` と Tailwind プリセットの両方がこれらのトークンを使用します。

### テスト
- **フレームワーク**: Vitest（jsdom 環境）
- **ライブラリ**: @testing-library/react, @testing-library/user-event, @testing-library/jest-dom
- **ビジュアルリグレッション**: Chromatic（VRT ストーリーは `VRT` プレフィックス付き）

## lintの構成

lint は **oxlint** で行っています（設定はルートの `oxlint.config.mts`。各パッケージの `lint:oxlint`）。

- 共通の設定として `oxlint-config-smarthr`、smarthr-ui のコンポーネントを前提にしたルールとして、このリポジトリが公開している推奨設定（`smarthr-ui/oxlint`）を取り込んでいる
- リポジトリ専用のルール（`eslint-local-rules/`）、`eslint-plugin-smarthr`、`eslint-plugin-perfectionist`（importの並び・JSXの属性の並び）、`eslint-plugin-storybook` は、ESLintのルールの形式のまま、oxlintのJS pluginとして実行している
- 型情報が必要なルール（`typescript/dot-notation` など）は、`oxlint-tsgolint` で実行している（`oxlint-config-smarthr` が有効にしている）
- コード中で検知を無効にするコメントは、次のように使い分ける。いずれも、理由を `--` のあとに書くこと
  - `smarthr-ui/xxx` のルール: `eslint-disable`（`eslint-disable-next-line` など）。ESLintでも実行しているため（後述）。oxlintは `eslint-disable` コメントも解釈するので、両方に効く
  - それ以外のルール（`jsx-a11y/xxx`・`react-hooks/xxx`・`@typescript-eslint/xxx`・`smarthr/xxx`・`local-rules/xxx` など）: `oxlint-disable`（`oxlint-disable-next-line` など）。ESLintでは `smarthr-ui/xxx` しか実行しておらず、ESLintは、定義の無いルールを `eslint-disable` コメントで指定すると「Definition for rule … was not found」のエラーにするため
  - `smarthr-ui/xxx` とそれ以外を同じ箇所で無効にする場合は、コメントを2つに分ける。`-next-line` のコメントを2行重ねると、上のコメントは下のコメントの行を指してしまい効かないため、片方を行末の `-line` にする（例: `Tooltip/client/Tooltip.tsx`）
- oxlintが既定で有効にするルール（correctness）は、無効にしない。意図した実装が検知される場合は、ルールを無効にせず、その箇所に理由を書いて無効にする
- 自動修正（`pnpm ui format`、コミット時の lint-staged）は、`oxlint --fix` を1回だけ実行する。oxlintの `--fix` は、1回の実行で1巡しか修正しない（ESLintは、修正が無くなるまで内部で繰り返していた）。そのため、ある修正によって別の違反が生まれる場合（`import { FC } from 'react'` を `import { type FC } from 'react'` に直した結果、`typescript/no-import-type-side-effects` に違反する、など）は、1回では直りきらない。これはoxlintの仕様として受け入れ、繰り返す仕組みは持たない
  - コミット時は、`oxlint --fix` のあとに、`--fix` なしでもう一度検査している。`--fix` つきの実行が報告するのは修正前のコードに対する検知だけで、直りきっていなくても成功で終わることがあるため。違反が残っていれば、その内容を表示してコミットが中断される
  - コミットが中断された場合、lint-stagedは途中までの修正を元に戻す。`pnpm ui format` を実行する（1回で直りきらなければ、もう一度実行する）か、表示された違反を手で直してから、コミットし直す
  - 自動では修正されない、よく起きる例
    - 型だけを import する行（`import { type FC } from 'react'`）: `typescript/no-import-type-side-effects` に違反する。ESLintでは自動で修正されていたが、oxlintでは提案扱いの修正で、`--fix-suggestions` を付けないと適用されない（提案扱いの修正は、意図と違う書き換えになりうるため、適用していない）。`import type { FC } from 'react'` と書く
    - 同じモジュールからの import の重複: `import/no-duplicates` が検知するが、oxlintは自動ではまとめない。1つの import にまとめる

**ESLintを残している箇所**

ESLintは、次の2つのためだけに残しています。

- `pnpm lint:eslint-smarthr-ui-rules`（設定は `eslint.config.mjs`）: smarthr-ui が公開しているルール（`packages/smarthr-ui/eslint/`）を、ESLint上でも実行する。利用プロダクトの多くは、このルールをESLintで使うため、ESLint上で実際に動くことと、このリポジトリのコードに対して意図どおりに検知することを確かめている。`smarthr-ui/xxx` 以外のルールは実行しない
- ルールのテスト（`pnpm ui test:eslint-rules`、`pnpm test:eslint-local-rules`）: ESLintの `RuleTester` で実行している

## コード規約

以下のうちリポジトリ専用のlintルール（`eslint-local-rules/`。ESLintのルールの形式で書き、oxlintで実行している）で機械的に検知されるものは、エラーメッセージ自体に理由と対処法が書かれています。各ルールの検知範囲・設計意図は`eslint-local-rules/README.md`にまとめてあるので、違反した時点でそちらを参照してください。本書では、ルールでは検知できない設計判断（何が安定した値か、どう分割すべきかなど）を中心に解説します。

### 命名規則

#### イベントハンドラー
- **外部公開コンポーネントが属性として受け取る** → `onXxx` 形式
- **内部で定義するハンドラ** → `handleXxx` 形式
- **内部コンポーネントが受け取る** → `handleXxx` 形式
- **透過的に渡す場合** → `onXxx` 形式のまま保つ（リネームしない）

**判断基準**: 外部公開コンポーネントとは、`packages/smarthr-ui/src/index.ts` からexportされているコンポーネント

```tsx
// ✅ 外部公開コンポーネント（packages/smarthr-ui/src/index.tsからexportされている）
export const Button: FC<{ onClick?: () => void }> = ({ onClick }) => {
  const handleClick = () => {
    // 内部処理
    onClick?.()
  }
  return <InternalButton handleClick={handleClick} />
}

// ✅ 内部コンポーネント（packages/smarthr-ui/src/index.tsからexportされていない）
const InternalButton: FC<{ handleClick?: () => void }> = ({ handleClick }) => {
  return <button onClick={handleClick}>Click</button>
}

// ✅ 透過的に渡す場合（何も処理を加えずそのまま渡す）
export const Wrapper: FC<{ onClick?: () => void }> = ({ onClick }) => {
  // onClickをそのまま渡す場合は名称を変えない
  return <InternalComponent onClick={onClick} />
}
```

### コンポーネント
- クライアントコンポーネントには `'use client'` ディレクティブを付与
- コンポーネントサイズ: 大文字のサイズ値を使用（例: `'S'`、`'M'`、`'L'`）

#### smarthr-uiの変更がESLintルールに波及する場合

smarthr-uiのコンポーネント名・属性・デフォルト値などを前提にしたESLintルールは、`packages/smarthr-ui/eslint/` で管理し、推奨設定と併せて `smarthr-ui/eslint`（oxlint用の推奨設定は `smarthr-ui/oxlint`）として公開している。利用プロダクトは、この推奨設定を自身のESLint・oxlintの設定に取り込み、`smarthr-ui/xxx` という名前のルールとして使う（使い方は `packages/smarthr-ui/eslint/README.md` を参照）。そのため、smarthr-uiの変更に伴うルールの変更は、**同じPRで `packages/smarthr-ui/eslint/` を更新すれば、smarthr-uiのリリースと同時に利用プロダクトへ届く**。

**公開コンポーネントのデフォルト値（デフォルトprops）を変更する場合**

`eslint/rules/best-practice-for-default-props` が持つ `DEFAULT_PROPS` 定義を更新すること。対象は特定のコンポーネントに限らず、デフォルト値を持つpropsがあるコンポーネント全般が対象になりうる。このルールはデフォルト値と同じpropsの明示的指定を検出・自動削除するもので、デフォルト値をハードコードして保持しているため、乖離すると誤ったfix提案（変更後のデフォルト値を知らずに古い値として削除を促す等）をしてしまう。

**破壊的変更（コンポーネント名・propsのリネーム等）を行う場合**

`eslint/rules/autofixer-smarthr-ui-migration` に新しいバージョン移行ルール（`versions/vXX-to-vYY/`）を追加すること。このルールは利用プロダクト側がバージョンを跨いで移行する際に、破壊的変更を自動修正するためのもの。追加を怠ると、利用プロダクト側にこのPRの破壊的変更に対する自動修正手段が提供されないままになる。

移行ルールについては、次の点に注意すること。

- 移行ルールは、**直近10メジャーバージョン分だけ**を保持する。新しいバージョンの移行ルールを追加するときは、同じPRでもっとも古いバージョンの移行ルールを削除する（手順は `eslint/rules/autofixer-smarthr-ui-migration/DEVELOPER.md` の「保持するversionの範囲」を参照）
- 移行ルールは、利用プロダクトにインストールされているsmarthr-uiに含まれるものが使われる。そのため利用プロダクトは「smarthr-uiを更新する → ルールを設定して自動修正を実行する」の順で使う。一度に移行できるのは10メジャーバージョンまでで、それより離れている場合は途中のバージョンを経由する

**ルールを新規に追加する・重大度を変更する場合**

`eslint/index.js` の `rules` と `SEVERITIES`（ルールごとの重大度）に追加する。ESLint用の推奨設定（`smarthr-ui/eslint` の `configs.recommended`）と、oxlint用の推奨設定（`smarthr-ui/oxlint`）は、この2つから生成している。`LEGACY_SMARTHR_RULE_NAMES`（`eslint-plugin-smarthr` から移行したルールの一覧）には追加しないこと。

- **新しいルールは `warn` で導入し、問題がなければ `error` に変更する。** `error` で追加すると、利用プロダクトがsmarthr-uiを更新しただけでlintが失敗するようになるため。`warn` で導入する際は、`error` に変更する時期の目安をコメントで残す（例: `// TODO: 2026/12にwarn導入。問題なければerrorに変更予定`）

**`eslint-plugin-smarthr`（`kufu/tamatebako`）との関係**

以前は、`eslint-plugin-smarthr` が同じルールを `smarthr/xxx` という名前で提供していた。`eslint-plugin-smarthr` 7.0.0 以降は、これらのルールを持たない。

- `eslint-plugin-smarthr` は、同名の `smarthr/xxx` を「実行されると必ずエラーになる案内用のルール」として残している。`eslint-config-smarthr`・`oxlint-config-smarthr` は、それらを有効にしている（推奨設定の取り込み忘れに気づけるようにするため）
- 推奨設定は、`smarthr/xxx` を無効にする（`eslint/index.js` の `LEGACY_SMARTHR_RULE_NAMES`）。推奨設定を取り込んだプロダクトでは、案内用のルールは実行されず、`smarthr-ui/xxx` のルールが使われる
- `LEGACY_SMARTHR_RULE_NAMES` は移行のための一覧で、ルールを新しく追加する際に追加してはいけない

案内用のルールを削除する際は、**先にsmarthr-ui側の無効にする指定を削除し、そのsmarthr-uiが利用プロダクトに行き渡ってから、`eslint-plugin-smarthr` 側のルールを削除する**。oxlintは、プラグインに存在しないルールを設定すると、無効（`off`）の指定でも設定の読み込みに失敗するため、順序が逆になると利用プロダクトのlintが実行できなくなる。同じ理由で、新しく追加したルールを `smarthr/xxx` の名前で無効にしてはいけない。

**`eslint-plugin-smarthr` 6.x を利用しているプロダクトについて**

推奨設定を取り込まず、`eslint-plugin-smarthr` 6.x を使い続けているプロダクトでは、`eslint-plugin-smarthr`（6.38.0 以上）が、lint対象のファイルが利用しているsmarthr-uiからルールを読み込み、`smarthr/xxx` の実体として使う。この経路には、次の制約がある。

- ルールの新規追加と重大度の変更は届かない（ルール名と重大度を `eslint-plugin-smarthr`・`eslint-config-smarthr` 側が持っているため）
- `meta`（オプションの `schema`、`fixable` など）の変更が届くのは、`eslint-plugin-smarthr` が kufu/tamatebako#1830 を含むバージョン以降の場合のみ。それより前のバージョン（6.38.x）との組み合わせでは、自動修正（fix）や提案（suggest）を新たに追加すると、ESLintが例外を投げてlintが失敗する

**ルールのドキュメント**

各ルールのドキュメントは `packages/smarthr-ui/eslint/rules/<rule-name>/README.md` で管理している（npmパッケージには含めていない）。ルールの検知対象・オプション・自動修正の内容を変更する場合は、同じPRでREADMEも更新すること。`autofixer-smarthr-ui-migration` は、バージョンごとの移行ガイド（`versions/vXX-to-vYY/README.md`）と開発者向けの資料（`DEVELOPER.md` など）も同じディレクトリにある。

**ルールのテスト**

```sh
pnpm ui test:eslint-rules
```

`eslint/` 配下はCommonJSで、テストは `node:test` で実行する（`eslint/test/<rule-name>.js`）。

**このリポジトリ自身のコードへの適用**

`packages/smarthr-ui/eslint/` のルールは、このリポジトリのコードに対して、oxlint（`pnpm ui lint` など）と ESLint（`pnpm lint:eslint-smarthr-ui-rules`）の両方で実行している。オプションや、ファイルごとの無効化を変更する場合は、`oxlint.config.mts` と `eslint.config.mjs` の両方を変更すること。

#### `'use client'` を付けるべきかの判定

判定は **Next.js の React Server Components を基準**とします。Next.js はサーバ側のモジュールを `react-server` 条件で解決するため、React の `react-server` ビルドが export する API のみが Server Component で使えます。それ以外を使う場合は `'use client'` が必要です。

**RSC の境界と Next.js の初回 SSR は別の話**

`'use client'` は「サーバの `react-server` グラフで評価されない」ことを保証しますが、**サーバで一切実行されないという意味ではありません**。Next.js App Router は初回ロード時に Client Component も含めて HTML を生成するため、`'use client'` があってもモジュールスコープの `window` / `document` はサーバで評価され `ReferenceError` になります。

| | RSC グラフ（`react-server`） | 初回 SSR |
|---|---|---|
| `'use client'` なし | 評価される | 評価される |
| `'use client'` あり | **評価されない** | **評価される** |

つまり `'use client'` はブラウザ専用 API を守りません。そちらは `typeof window !== 'undefined'` のガードや `useEffect` 内での実行で対処します。

**Server Component で使える**

```text
Children Fragment Profiler StrictMode Suspense cache cacheSignal
captureOwnerStack cloneElement createElement createRef forwardRef
isValidElement lazy memo use useCallback useDebugValue useId useMemo version
```

`useMemo` `useCallback` `useId` `forwardRef` `memo` は使えます。

**使えない**

`useState` `useRef` `useEffect` `useLayoutEffect` `useContext` `useReducer` `useSyncExternalStore` `useImperativeHandle` `createContext`

このリストは`eslint-local-rules/require-client`が参照しているものと同じで、コンポーネントファイル（ファイル名が大文字始まり）でこれらを呼び出しているのに`'use client'`が無い場合は機械的に検知されます（詳細は`eslint-local-rules/README.md`参照）。ただし後述の「モジュールスコープでの呼び出しに注意」「ローカルの hook」「外部パッケージの判定」など、ルールでは検知できない判断が必要な場面も多くあります。

export 一覧は実際のビルドから確認できます。

```sh
node -e "const m=require('./node_modules/.pnpm/react@'+require('react/package.json').version+'/node_modules/react/cjs/react.react-server.development.js'); console.log(Object.keys(m).sort().join(' '))"
```

**判定の手順**

対象ファイルの import を1つずつ評価します。

1. **`react` からの import** — 上記の使える一覧に含まれるか。型のみの import（`import type`、インラインの `type` 修飾子）は実行時に影響しないため対象外
2. **ローカルの hook（`use*`）** — 実装を辿り、client 専用 API を使っていないか確認する。`import` だけでなく `export ... from` による再エクスポートも辿ること
3. **ローカルのコンポーネント** — `'use client'` を持つ client component は、Server Component から**レンダリングする分には問題ない**。境界がそこで切れるため
4. **外部パッケージ** — 後述

**外部パッケージの判定**

`createContext` などの文字列があるかだけで判断してはいけません。**実装がガードされているかまで読むこと。**

`react-icons@5.7.0` が実例です。`createContext` を使いますが両方ともガードされており、Server Component で動作します。

```js
// lib/iconContext.mjs — undefinedになるだけでthrowしない
export var IconContext = React.createContext && React.createContext(DefaultContext)

// lib/iconBase.mjs — undefinedならDefaultContextで描画。useContextではなくConsumer
return IconContext !== undefined
  ? React.createElement(IconContext.Consumer, null, conf => elem(conf))
  : elem(DefaultContext)
```

`package.json` の `exports` に `react-server` 条件があるか、dist に `'use client'` があるかも判断材料になりますが、無いからといって使えないとは限りません。

**モジュールスコープでの呼び出しに注意**

判定軸は「hook かどうか」ではなく、**モジュール評価時に client 専用 API を呼ぶか**です。

```ts
// ❌ モジュールスコープで呼ぶ。importされた時点でreact-serverビルドでは例外
const ThemeContext = createContext<CreatedTheme>(createTheme())
// TypeError - React.createContext is not a function

// ✅ 関数内で呼ぶ。呼び出さなければ評価されない
export const useOnce = (callback) => { const innerRef = useRef({ executed: false, callback }); ... }
```

前者は `'use client'` による境界が必須です。`'use client'` を持つモジュールは Server Component 側から実体を評価されず、参照だけが渡されるため、モジュールスコープの処理が保護されます。

**境界をどこに置くか**

公開しているかどうかに関係なく、**そのファイル自身が client 専用 API を使っているか**で個別に判断します。モジュールスコープ、または関数内で client 専用 API を呼ぶファイルには、そのファイル自身に `'use client'` を付けます。

呼び出し元がすでに `'use client'` を持っていて境界の内側にある場合、そのファイルへの追加は動作上は冗長になりますが、間違いではありません。「呼び出し元を辿って境界の要否を判定する」よりも、ファイル単体を見て機械的に判断できることを優先します。

```tsx
// ✅ 呼び出し元(DialogContent.tsx)がすでに 'use client' を持っていても、
// useRef を使うこのファイル自身にも 'use client' を付ける
'use client'

import { useRef } from 'react'

export const DialogOverlapCenter: FC<Props> = (...) => {
  const nodeRef = useRef<HTMLDivElement>(null)
  ...
}
```

**client 境界が必要なモジュールは `client/` に閉じ込める**

コンポーネントから client 専用の処理を切り出したら、`client/` サブディレクトリにまとめます。`client/` は**境界の必要性を表す**ものであり、中身がすべて `'use client'` を持つという意味ではありません。`'use client'` を持つファイルが `client` ディレクトリ配下に置かれているかは`eslint-local-rules/require-client`が機械的に検知しますが、`components/`/`hooks/`への分割要否や`client/index.ts`を作ってよいかはルールでは検知できないため、以降の記述で判断してください。

**デフォルトは `client/` 直下にフラットに配置する。`components/` `hooks/` という下位区分は作らない。**

```text
Table/
├── index.ts                      公開バレル
├── Table.tsx                     'use client' 無し = Server Component でも使える
└── client/
    ├── index.ts                  公開する分だけ re-export
    ├── CheckboxTh.tsx             'use client' 有
    ├── AutoColSpanTd.tsx          'use client' 有。同ディレクトリの useTableHeadCellCount を使う
    └── useTableHeadCellCount.ts   'use client' 無。client component（AutoColSpanTd）からしか呼ばれない
```

hook を含め `client/` 配下のモジュールは、すべて `client/` 内の component 経由でしか到達されないのが通常です。この場合、component 自身がすでに client グラフに属しているため、隣に hook を置いても「`components/` と `hooks/` を合流させる `client/index.ts` を作ってはいけない」（後述）の転記問題は起きません。したがって `components/` `hooks/` に分ける理由がなく、フラットに置きます。

**例外: `components/` `hooks/` の下位区分が必要になるケース**

hook が `client/` 内の component を経由せず、**Server Component からも直接 import されうる**場合（＝呼び出し元がその hook 専用の独立した参照経路を持つ場合）は分割が必要です。

現時点で、この構成を取っているコンポーネントはありません（コンポーネント配下の `client/` にある hook は、いずれも同じ `client/` 内のモジュールからしか import されていません）。以下は説明のための仮の例で、`'use client'` を持たない `Foo.tsx` 自身が hook（`useFoo`）を直接呼ぶ場合の構成です。

```text
Foo/                              ※ 仮の例。実在しない
├── index.ts                      公開バレル
├── Foo.tsx                       'use client' 無し。useFoo を直接呼ぶ
└── client/
    ├── components/               各ファイルに 'use client' を付ける
    │   ├── index.ts
    │   ├── FooContext.ts         モジュールスコープで createContext
    │   └── FooFragment.tsx
    └── hooks/                    'use client' は付けない
        ├── index.ts
        └── useFoo.ts
```

過去には `SectioningContent` がこの構成を取っていましたが、該当の hook が通常の関数 `isSectioningContent`（`client/` の外の `SectioningContent/isSectioningContent.ts`）に置き換わりました。現在は、`'use client'` を持たない `SectioningContent.tsx` が `client/` 直下の `SectioningFragment`（`'use client'` 有）を使うフラット配置です。

この場合 `client/index.ts` を一つにまとめると、`Foo.tsx` が `hooks` 側だけを import しても `components` 側の依存（`createContext` など）が転記されてしまうため、`components/` と `hooks/` を別バレルに分けて経路を切り離す必要があります。

**判断基準**

- hook が `client/` 内の component からしか呼ばれない → フラットに置く（`Table` パターン）
- hook が `client/` 内の component を経由しない独立した参照経路を持つ（Server Component から直接 import されうる）→ `components/` `hooks/` に分ける（現時点で該当するコンポーネントは無い）

- `client/` 配下で `'use client'` を持つファイル・持たないファイルが混在してよい。ファイル自身が client 専用 API を使っているかどうかで個別に判断する（前述の原則どおり）
- **`components/` `hooks/` に分けた場合は、両者を合流させる `client/index.ts`（分けたバレルをまとめる集約バレル）を作らない**（後述）。フラットに置く場合は、`client/index.ts` を一つ置いてよい（後述の例外）

`'use client'` を外せたコンポーネントは「Server Component になる」わけではありません。ディレクティブを持たないモジュールは server / client 双方のグラフで評価されるため、**Server Component からも Client Component からも使える**状態になります。制約が減るだけで、利用者側の使い方は変わりません。

**`components/` と `hooks/` を合流させる `client/index.ts` を作ってはいけない**

対象は、前述の例外（`components/` `hooks/` に分ける構成）で、両方を re-export する `client/index.ts` です。`client/index.ts` という名前のファイルすべてを禁止するものではありません。現在リポジトリにある `client/index.ts` は、いずれも後述のフラット配置のもので、この禁止の対象ではありません。

rollup は `preserveModules: true` でもバレルを平坦化し、import 元を実体へ直リンクします。このとき**バレルが依存する他モジュールの外部依存が、呼び出し側へ副作用 import として転記されます。**

`client/index.ts` が `components` と `hooks` を両方 re-export すると、Server Component が `components` だけを参照していても `hooks` 側の依存が混入します。

次の出力は、`SectioningContent` が `client/components/`・`client/hooks/` の構成を取り、hook 側が styled-components に依存していた当時のものです。現在の構成では再現できません。

```js
// client/index.ts がある場合の lib/components/SectioningContent/SectioningContent.js（当時）
import { forwardRef } from 'react';
import './client/components/LevelContext.js';
import { SectioningFragment } from './client/components/SectioningFragment.js';
import 'styled-components';    // ← hooks 側の依存が転記される
```

`components` と `hooks` を別バレルに保てば合流点が無くなり、これは発生しません。

なお `smarthr/require-barrel-import` は「最寄りのバレル」経由を要求します。`client/index.ts` があるとそれが最寄りと判定されて経由が強制されるため、作った時点でこの問題を避けられなくなります。存在しなければ `client/components/index.ts` と `client/hooks/index.ts` がそれぞれ最寄りになります。

**例外: `Table` パターンのようにフラット配置する場合**

前述のとおり hook が `client/` 内の component からしか呼ばれない場合は `components/` `hooks/` に分けず `client/index.ts` を一つだけ置きます。これは「componentsとhooksの合流点を作らない」という目的に反しません。`client/` 内で宣言した hook は client 内の component から相対 import で直接参照されるだけで、`client/` の外から参照されることは原則ありません。したがって `client/index.ts` から hook が re-export されることはなく（例外は、前述の hook が Server Component からも直接 import されうる場合のみ）、`client/index.ts` は実質「component 用バレル」としてのみ機能します。

**例外: `client/index.ts` が component のみを re-export する場合**

`client/index.ts` が re-export する対象は、原則として component のみです。`client/` 内で宣言した hook は client 専用の内部実装であり、同じ `client/` 内の component から相対 import で直接参照されるだけで、`client/` の外から参照されることは原則ありません（例外は、前述の hook が `client/` 内の component を経由せず Server Component からも直接 import されうる場合のみ）。対象が公開 component か非公開 component かは無関係で、component をいくつ re-export しても構いません。

`DefinitionListItem` の `client/ItemWrapper.tsx`（非公開 component、`useTheme` を使うため `'use client'` あり）が実例です。

```text
DefinitionList/
├── index.ts                      公開バレル
├── DefinitionListItem.tsx         'use client' 無し。client/ItemWrapper を使う
└── client/
    ├── index.ts                  componentのみre-export（ItemWrapper）
    └── ItemWrapper.tsx            'use client' 有。非公開component
```

rollup ビルド出力で `DefinitionListItem.js` が `client/index.js` を経由せず `client/ItemWrapper.js` に直リンクされること、`node --conditions react-server` での評価が成功することを実測済みです。

この原則の例外として、現在、component 以外を re-export している `client/index.ts` が次の2つあります。どちらも、re-export しているファイル自身が `'use client'` を持っています。

- `src/intl/client/index.ts` — component（`Localizer`・`IntlProvider` など）に加えて、公開 hook（`useIntl`・`useLocalize`・`useDateFormat`・`useAvailableLocales`）を re-export している。これらの hook は `src/index.ts` から公開しているため、`client/` の外から参照できる必要がある
- `SectioningContent/client/index.ts` — `SectioningFragment` に加えて、`LevelContext`（`createContext` の戻り値）を re-export している。`LevelContext` は `Heading/client/Heading.tsx` からも参照されている

**component を複数 re-export すると副作用 import が転記されることがあるが、実害はない**

`client/index.ts` が component を複数 re-export している場合、ある component のモジュールスコープの副作用（`createContext` 呼び出しなど）が、それを使っていない呼び出し側にまで副作用 import として転記されることがあります。`Portal`（`client/Portal.tsx`）と `NestablePortal`（`client/NestablePortal.tsx`、`createContext` をモジュールスコープで呼ぶ）を同じ `client/index.ts` から re-export していた際、`Portal` だけを使う `LoadingStatus.tsx` の rollup ビルド出力に `import '../Portal/client/NestablePortal.js';` という副作用 import が転記されることを実測しました（`NestablePortal` は現在は存在しません）。

現在の構成では、`SectioningContent` で同じ転記を確認できます。`SectioningContent.tsx` は `./client` から `SectioningFragment` だけを import していますが、`client/index.ts` が `LevelContext`（`client/LevelContext.ts`、`createContext` をモジュールスコープで呼ぶ）も re-export しているため、rollup ビルド出力の `SectioningContent.js` に `import './client/LevelContext.js';` という副作用 import が転記されます。

この転記に実害はありません。`package.json` の `sideEffects` 宣言（副作用を持つファイルとして列挙しているのは CSS・`configureTwMerge`・`lib/index.js`・`lib/index.cjs` だけで、それ以外の `lib/` 配下のモジュールは side-effect-free として扱われる）により、Next.js 等のバンドラ（Turbopack/webpack）が副作用 import をツリーシェイクで除去するためです。`sandbox/next`（`smarthr-ui: workspace:*`）で実測したところ、`client/index.ts` を作った状態でも `next build` / `next dev` は問題なく成功し、対象コンポーネントは Server Component として描画され、RSC 側の依存一覧（`page.js.nft.json`）に余分な依存は含まれませんでした。

素の `node --conditions react-server` で当該ファイルを直接評価すると転記された依存でエラーになることがありますが、これはバンドラを経由しない直接評価でのみ顕在化するものであり、Next.js 等の実利用環境では問題になりません。したがって `client/index.ts` は component をいくつ re-export しても構わず、転記の有無を気にしてバレルを分割する必要はありません。

**共有 hook（`src/hooks/`）の場合**

`src/hooks/` 配下は複数コンポーネントから使う共有 hook の置き場です。ここでも **client 環境でしか動作しない hook は `client/` にまとめます。**

```text
src/hooks/
├── useLatest.ts              Server Component でも動く
├── useObjectAttributes.ts    Server Component でも動く
├── useResponseStatus.ts      Server Component でも動く
└── client/
    ├── useEnvironment/       'use client' 有（モジュールスコープで createContext）
    ├── useLayoutEffectRef.ts 'use client' 無（useRef を使うため client 環境が必要）
    └── ...
```

判断軸は `'use client'` の有無ではありません。`useLayoutEffectRef` のようにディレクティブを持たない hook も、`useRef` を使う以上 Server Component からは呼び出せないため `client/` の対象です。逆に `useLatest`（`useMemo` のみ）や `useObjectAttributes`（`isValidElement` のみ）、`useResponseStatus`（`useMemo` のみ）は Server Component でも動くため `client/` に置きません。

コンポーネント配下と違い `components/` / `hooks/` の下位区分は設けません。`src/hooks/` 自体が hook の置き場であり、重ねる意味がないためです。

**client 環境が必要な hook は、すべて `client/` へ移動済みです。** `src/hooks/` 直下に残っているのは `useLatest`・`useObjectAttributes`・`useResponseStatus` の3件で、いずれも Server Component で使える API だけを使っています。

**バレルには付けない**

`src/index.ts` に付けるとライブラリ全体が client 扱いになります。再エクスポートのみで境界ではないため、付けてはいけません。

**境界はグラフとして評価する**

個別ファイルに `'use client'` があるかだけを見てはいけません。**境界は直近の親である必要がなく、上位にあれば足ります。**

```text
Table/client/useTableHeadCellCount.ts  ← AutoColSpanTd.tsx（'use client' 有）
Menu.tsx  ← MobileHeader.tsx  ← AppHeader.tsx（'use client' 有）
```

いずれも client グラフ内にあるため、モジュールスコープの処理がサーバ側で評価されることはありません。

判定するには、バレル（`src/index.ts`）から `'use client'` を跨がずに到達できるモジュールの集合（サーバグラフ）を求め、その中で client 専用 API を使うものを探します。

- **モジュールスコープで呼ぶもの** — import された時点で例外。必ず修正が必要
- **hook** — モジュールスコープでは何も実行しない。呼び出し元が client グラフ内なら問題ない
- **コンポーネント** — 実際にレンダリングされる経路を確認する。バレルからの再エクスポートだけなら問題ない

**ビルド出力での確認**

rollup は `preserveModules: true` を使っており、ディレクティブはモジュール単位で出力に保持されます。

```sh
cd packages/smarthr-ui && npx rollup --config rollup.esm.config.js
head -1 lib/<対象>.js   # "use client"; が先頭に来る
```

ディレクティブの有無だけでなく、**出力の import 文も必ず確認してください。** ソース上は経由していないモジュールの依存が、バレルの平坦化によって転記されている場合があります。

```sh
grep -n '^"use client"\|^import' lib/components/<対象>.js
```

**RSC として評価できるかの実測**

素の node は `'use client'` を無視して全モジュールを評価するため、そのままでは Next.js の挙動を再現できません。`'use client'` を持つモジュールを stub に差し替えるローダーを噛ませると再現できます。

```js
// loader.mjs
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

export async function load(url, ctx, next) {
  if (url.startsWith('file:') && /\.(js|mjs)$/.test(url)) {
    const src = await readFile(fileURLToPath(url), 'utf8')
    if (/^\s*["']use client["']/.test(src)) {
      const names = [...src.matchAll(/export\s*\{([^}]*)\}/g)].flatMap((m) =>
        m[1].split(',').map((s) => s.trim().split(/\s+as\s+/).pop()).filter(Boolean),
      )
      const body = [...new Set(names)].map((n) => `export const ${n} = '__client_ref__';`).join('\n')
      return { format: 'module', shortCircuit: true, source: body || 'export {};' }
    }
  }
  return next(url, ctx)
}
```

```sh
node --conditions react-server --experimental-loader ./loader.mjs \
  -e "import('<絶対パス>/lib/components/<対象>.js').then(()=>console.log('OK'),(e)=>console.log('THROW',e.message))"
```

**ツリーシェイクで落ちるかの実測**

`export ... from` による re-export はバンドラが落とせるため、素の node で THROW してもそれだけでは実害の判定になりません。実際にバンドルして混入を確認します。

```sh
esbuild entry.mjs --bundle --format=esm --platform=node --conditions=react-server \
  --external:react --external:react-dom --external:react/jsx-runtime --outfile=out.js
grep -c 'styledComponentId' out.js   # 0 なら落ちている
```

副作用 import（`import 'styled-components'`）は `package.json` の `sideEffects` 宣言に依存して落ちるかが決まるため、**そもそも出力に出さない構成にするのが安全です。**

**注意が必要なもの**

- `styled-components@5.3.11` — モジュールスコープで `createContext` を呼びガードが無いため、`react-server` 条件で import した時点で `TypeError` になる。これを import する経路があると Server Component にできない

  RSC に対応するのは **v6.3.0 以降**。v6.0〜v6.2 は未対応で、実測でも `v6.2.0` は `TypeError`、`v6.3.0` は成功する。`StyleSheetManager` の RSC 対応はさらに後の v6.4.0 から。なお smarthr-ui は styled-components に依存していないので、実装やビルド出力に再び持ち込まないこと
- ブラウザグローバル（`window` `document` `navigator`）— `typeof window !== 'undefined'` でガードされていれば SSR では落ちないが、Server Component では常に else 側に倒れる。挙動として許容できるか判断が必要
- **関数を props で渡している箇所** — Server Component は通常の関数をシリアライズできないため、host 要素にも Client Component にも渡せない

  ```tsx
  // ❌ どちらもServer Componentでは不可
  <button onClick={handleClick}>...</button>
  <ClientButton onClick={handleClick} />
  ```

  例外として、`'use server'` で定義した **Server Function はこの制約の対象外です**。フレームワークが参照に変換するため、Client Component の props としてはもちろん、host 要素のイベントハンドラにそのまま渡しても（Server Component 自身が書いた `<button onClick={serverAction}>` であっても）問題なく動作し、クリック時にサーバへのリクエストとして実行されます。

  実測（Next.js 16.3.1 / React 19.2.8）: Server Component が直接レンダーした `<button onClick={someServerAction}>` をクリックしたところ、サーバ側のログに実行結果が出力されることを確認しました。Client Component を経由させる必要はありません。

  この挙動は `onClick`/`button` に限らないことも実測済みです。`<form onSubmit={serverAction}>`・`<input onChange={serverAction}>`・`<div onKeyDown={serverAction}>` のいずれも同様にサーバへのリクエストとして実行されることを確認しています。Server Function は Flight プロトコルで関数参照そのものをシリアライズする仕組みのため、DOM 要素の種類やイベントの種類には依存しません。

  また値が `undefined` なら成立します。props 経由で受け取った関数をそのまま渡している形（`onClick={onClick}` など）は、利用者が渡さなければ問題になりません。`TextLink` が `'use client'` なしで `onClick` を扱っているのがこの形です

**検証**

`'use client'` の削除は DOM に影響しないため、`innerHTML` を比較して同一であることを確認します。

#### ブラウザの自動翻訳機能によるクラッシュ対策

条件によって出現/消失するテキストが「要素でラップされていない生のテキスト（`Localizer`/`FormattedMessage` 等、実体としてテキストノードしか生成しないコンポーネント）」である場合、ブラウザの自動翻訳機能（Google翻訳等）がテキストノードを別要素（`<font>` 等）に書き換えた後、React が `removeChild`/`insertBefore` で例外を起こしクラッシュする既知の問題がある（詳細: https://github.com/facebook/react/issues/11538 ）。

**親要素の唯一の子であっても安全にはならない。** React が例外を起こさないのは、文字列・数値リテラルを親要素の直下に単独で置く場合のみ（この場合 `textContent` で直接書き換え、`removeChild` 自体を行わないため）。`Localizer` のようなコンポーネントは唯一の子であっても `removeChild` が呼ばれて例外を起こす（実機検証で確認済み）。

該当箇所は、まずマークアップを見直す。意味づけ・スタイルのために要素で囲むべきテキストであれば適切な要素で囲む（`span` に限らず、テキストと一緒に出入りする要素であれば問題ない）。現状のマークアップが正しい場合は `src/components/SafeBrowserTranslation` で包み、意味づけ・スタイルのための要素ではないことを明確にする。いずれの場合も、要素は条件分岐の内側に置く。`<span>{loading && <Localizer ... />}</span>` のように条件分岐の外側を囲んでも、テキストノード自体が出入りすることは変わらないため解決しない。機械的に検知できる範囲は `smarthr-ui/require-safe-browser-translation`（`packages/smarthr-ui/eslint/` で管理し、推奨設定で有効にしている）が強制するため、判定基準・検知パターンの詳細は `packages/smarthr-ui/eslint/rules/require-safe-browser-translation/README.md` を参照。

```tsx
// ❌ Localizerは親の唯一の子であってもクラッシュしうる
{loading && <Localizer id="..." defaultText="処理中" />}

// ✅ SafeBrowserTranslationで包み、Reactが増減させる対象を常に存在し続ける要素ノードにする
{loading && (
  <SafeBrowserTranslation>
    <Localizer id="..." defaultText="処理中" />
  </SafeBrowserTranslation>
)}
```

**`useState` 等で内容が動的に変わる場合、`SafeBrowserTranslation` に `key` が必要なことがある。** 中身が動的に変わるケース（`DraggableArea` のドラッグ位置アナウンスなど）で `key` が無いと、React は同じ要素を再利用しテキストノードの値だけを更新しようとするが、ブラウザ翻訳で元のノードが書き換えられていると更新が検知されない（`LiveRegion` の `MutationObserver` 等）。内容を一意に表す値を `SafeBrowserTranslation` 自体の `key`（`Localizer` 側ではない）に設定し、要素ごと再生成させることで解決する。

```tsx
// ✅ 位置が変わるたびにkeyも変わり、SafeBrowserTranslationが再生成される
<SafeBrowserTranslation key={`${top}:${left}`}>
  <Localizer id="..." defaultText="上から{top}px、左から{left}px" values={{ top, left }} />
</SafeBrowserTranslation>
```

この判断（内容が動的に変わるかどうか、`key` が必要かどうか）は実行時の振る舞いに依存するため ESLint ルールでは機械的に検知できず、レビューで確認する必要がある。

**`SafeBrowserTranslation` は、出入りするテキストを直接囲む位置で使う。** 条件分岐（`&&`・三項演算子・`if` による `return` 等）や `map` メソッドの内側以外にある場合、ESLint ルールが検知する。テキストが出入りしない、もしくは親の要素と一緒に出入りする場合（`<p><SafeBrowserTranslation>text</SafeBrowserTranslation></p>` 等）は不要なため削除し、別の場所の条件分岐によって出入りする場合はその内側に移動する。`useState` 等に `SafeBrowserTranslation` を含む `ReactNode` そのものを保持する必要がある場合（計算が複雑で呼び出し側に委ねられない等）は、`key` に使う値だけをstateに保持しレンダー側で組み立てる形に書き換えられないかをまず検討する。それでもなお意図的にその位置で使う場合は、理由を書いた上で `eslint-disable-next-line` する。

**`SafeBrowserTranslation` に `key` 以外の属性を指定しない。** 「意味づけ・スタイルのための要素ではない」ことを明確にするためのコンポーネントのため、`className` や `aria-*` 等が必要な場合は `span` などの適切な要素を使う。

**`Icon` 等、確実に要素であるコンポーネントのみを `SafeBrowserTranslation` で包まない。** `Icon` が `alt` でテキストを持つ場合も、そのテキストは常に要素（`VisuallyHiddenText` 等）でラップされて提供されるため、裸のテキストノードとして出入りすることはない。`Icon` 自体が条件分岐で出入りする場合も、要素ごとマウント/アンマウントされるだけで安全なため、`SafeBrowserTranslation` は不要。ESLint ルールが検知する。

**出入りする要素の直後にある、常に表示されるテキストもクラッシュの原因になる。** `<button>{icon && <Icon />}保存</button>` のような場合、React は `<Icon />` を「保存」のテキストノードの手前に挿入しようとするが、そのテキストノードがブラウザ翻訳で置き換えられていると `insertBefore` で例外を起こす。この場合は常に表示されるテキスト側を `SafeBrowserTranslation` で囲む。このパターンは ESLint ルールでは検知できないため、レビューで確認する必要がある。

### コンポーネントのブラックボックス原則

他のコンポーネントを使用する際は、そのコンポーネントの**公開インターフェース（props）のみ**を知っている前提でコードを書きます。内部実装（DOM構造・CSS実装の詳細など）を前提としたコードは可能な限り書きません。

```tsx
// ❌ ClusterがdisplayなどのCSSでどう実装されているかを前提にした外部からのスタイル
const Foo = () => (
  <Cluster className="shr-items-center" />
)

// ✅ Clusterのpropsを使って意図を伝える
const Foo = () => (
  <Cluster align="center" />
)
```

**理由:** smarthr-ui は不特定多数が更新するパブリックなモジュールであり、実装の詳細をカプセル化することで、あるコンポーネントの内部変更が他のコンポーネントに影響しない状態を保ち、開発しやすくする。

**例外: 同ディレクトリ内のローカルコンポーネント**

`src/index.ts` からexportされていないローカルコンポーネントは、同じディレクトリ内の他のファイルからその内部仕様を知っていても構いません。

例えば `Combobox/ItemButton.tsx` は外部にexportされていませんが、`Combobox/useListbox.tsx` はその props インターフェースや DOM 構造を前提としたコードを書いて良いです。

```tsx
// ✅ 同ディレクトリのローカルコンポーネントの仕様を知っている前提でOK
// useListbox.tsx が ItemButton の id 属性でオプションを特定する
return latest.options.find((o) => o.id === el.id) ?? null
```

この例外が成立する理由は、ローカルコンポーネントとその利用者が同じスコープ（ディレクトリ）内で管理されており、内部変更の影響範囲が同ディレクトリに限定されるためです。

### カスタムフックの切り出し

1つのファイルからしか利用されていないcustom hookは作成せず、利用元のコンポーネントに直接実装します。

```tsx
// ❌ SortDropdown.tsxからしか使われていないのに別ファイルに切り出す
// useSortDropdown.ts
export const useSortDropdown = (props: Props) => {
  // ...
  return { selectedLabel, checkedOrder, functions }
}

// SortDropdown.tsx
export const SortDropdown: FC<Props> = (props) => {
  const { selectedLabel, checkedOrder, functions } = useSortDropdown(props)
  // ...
}

// ✅ 利用元のコンポーネントに直接実装する
// SortDropdown.tsx
export const SortDropdown: FC<Props> = (props) => {
  const [selectedLabel, setSelectedLabel] = useState(...)
  const [checkedOrder, setCheckedOrder] = useState(...)
  const functions = useMemo(() => ({ ... }), [...])
  // ...
}
```

**理由:**
- ファイルを分割しても再利用性が生まれるわけではなく、ロジックが追いにくくなるだけの分割損になる
- 複数のコンポーネントから利用される見込みが立った時点で切り出せば十分
- フックに切り出すと、コンポーネント側からはフックの戻り値（`state`・`functions` など）しか参照できなくなるため、本来 `useMemo`/`useCallback`/`useEffect` の依存配列に含めなくても良いはずの値（`useRef` の `ref` オブジェクトなど、同一コンポーネント内であれば参照の安定性が明らかな値）まで、フックの戻り値経由になることで依存配列に含めざるを得なくなる場合がある

**例外1:** 複数のコンポーネント・ファイルから実際に利用されているカスタムフック（例: `useLatest`, `useMergeRefs`, `useOnce` など `src/hooks/` 配下の汎用フック）はこの限りではありません。

**例外2:** 同ディレクトリ内の複数コンポーネントから利用されるカスタムフックも対象外です。例えば `Disclosure/client/useDisclosure.ts` は、同じディレクトリの `DisclosureContent.tsx` と `DisclosureTrigger.tsx` の両方から利用されているため、切り出しが妥当です。

**テストについて:** ロジックにテストが必要な場合、フック単体をテストするのではなく、まず利用元のコンポーネント経由でテストできないか検討します。コンポーネント経由のテストは実際の利用形態（DOM操作やユーザー操作）に近く、フック単体のテストより実体に即した検証ができます。

### コミット
- Conventional Commits 形式。commitlint (`@commitlint/config-conventional`) で検証される
  - commitlint が受け付ける type: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `ci`, `perf`, `style`, `build`, `revert`
  - **PR タイトルに使える type は `feat`, `fix`, `docs`, `chore`, `style`, `refactor`, `perf`, `test` のみ**。PR タイトルは `.github/workflows/titleCheck.yml` で検査され、`ci`・`build`・`revert` は commitlint を通っても、この検査で失敗する。squash merge では PR タイトルがコミットタイトルになり、release-please はそれを読むため、`ci`・`build` にあたる変更の PR タイトルは `chore` にする
  - scope: 任意。コンポーネント名を入れる（例: `fix(DropZone):`, `feat(StepFormDialog)!:`）
  - `!` 付きで破壊的変更を示す（例: `refactor!:`, `refactor(InformationPanel)!:`）
  - subject は日本語で記述（`subject-case` ルールは無効化されている）
  - リリースは release-please で管理。`feat` → minor、`fix` → patch、`!` → major

### スタイリング

#### classNamesの定数化
tailwind-variants (`tv()`) で生成したクラス名は、引数や依存配列が空の場合は`useMemo`ではなく定数として定義します：

```typescript
// ✅ 引数なし・依存配列なしの場合は定数化
const CLASS_NAMES = (() => {
  const { trigger, contentBody, contentButton } = classNameGenerator()

  return {
    trigger: trigger(),
    contentBody: contentBody(),
    contentButton: contentButton(),
  }
})()

// ❌ 不要なuseMemo
const classNames = useMemo(() => {
  const { trigger, contentBody, contentButton } = classNameGenerator()

  return {
    trigger: trigger(),
    contentBody: contentBody(),
    contentButton: contentButton(),
  }
}, [])  // 空の依存配列
```

**命名規則:**
- **メインのコンポーネント**: `CLASS_NAMES`
- **サブコンポーネントやヘルパー関数内**: `XXX_CLASS_NAMES`（例: `ITEM_CLASS_NAMES`, `HEADER_CLASS_NAMES`）

複数の定数化されたclassNamesが同一ファイル内に存在する場合、衝突を避けるため接頭辞を付けて区別します。

**理由:**
- 引数・依存配列がない場合、`useMemo`のオーバーヘッドが無駄
- 即時関数（IIFE）で中間変数をスコープから隔離
- `const`で再代入を防止

#### classNamesのuseMemo依存配列の最適化

`classNames` の `useMemo` には、ユーザー提供の `className` などの**安定した値のみ**を依存配列に含めます。state・props を問わずユーザー操作で変化し得る値は、CSS属性セレクタを使ってスタイルを表現し、依存配列から除外します。

```typescript
// ❌ 頻繁に変化する isExpanded・disabled を依存配列に含める
const classNames = useMemo(() => ({
  wrapper: wrapper({ focused: isExpanded, disabled, className }),
  inputWrapper: inputWrapper({ hidden: !isExpanded }),
}), [isExpanded, disabled, className])

// ✅ CSS属性セレクタで表現し、依存配列から除外
// classNameGenerator の base に記述:
//   'has-[[role=combobox][aria-expanded=true]]:shr-focus-indicator'
//   'has-[[role=combobox]:disabled]:shr-cursor-not-allowed'
const classNames = useMemo(() => ({
  wrapper: wrapper({ className }),
}), [className])
```

**判断基準:**
- **依存配列から除外する（CSS属性セレクタで表現）**: state・props を問わず、ユーザー操作で変化し得る値
  - `isExpanded`（open/close のたびに変化）
  - `disabled`（フォーム上の操作で入力可否が切り替わる場合など）
- **依存配列に含める**: ユーザー提供の `className`（任意の値が入るためセレクタ化できない）、`size`（実用上、一度表示されたコンポーネントのサイズがユーザー操作で変わる可能性はかなり低い）

**CSS属性セレクタの選び方:**
- 対象要素に既存のARIA属性がある場合 → `:has([aria-expanded=true])` など
- 対象要素に `disabled` 属性がある場合 → `:has([role=combobox]:disabled)` など
- 要素自身に属性を追加できる場合 → `data-[disabled]:` など（Chip・Checkboxパターン）

**理由:**
- `classNameGenerator()` の再実行コストを削減
- Reactの再レンダリング時にclassNames全体の再計算が不要になる

### パフォーマンス最適化パターン

#### unstableな値のmemo化

コンポーネントに渡すオブジェクト・配列は、そのコンポーネントが `memo` 化されているかどうかに関わらず、可能な限りメモ化して安定化します。コンポーネントの内部実装（`memo` 化の有無）は知らない前提でコードを書くためです。

毎レンダリングで新しい参照が生成されると、受け取ったコンポーネントが `React.memo` でラップされている場合に最適化が無効化され、不要な再レンダリングが発生します。

ただし **ネイティブHTML要素**（`div`, `span`, `input` など）に渡す場合は除きます。ネイティブ要素は `memo` 化されていないことが確定しているため、参照の安定化は不要です。

```tsx
// ❌ インラインオブジェクト・配列を渡すとReact.memoが無効化される可能性がある
const Foo = ({ color }: { color: string }) => (
  <SomeComponent style={{ color }} />
)

// ✅ useMemoで安定化する
const Foo = ({ color }: { color: string }) => {
  const style = useMemo(() => ({ color }), [color])
  return <SomeComponent style={style} />
}

// ✅ ネイティブHTML要素への場合はmemo化不要
const Foo = ({ color }: { color: string }) => (
  <div style={{ color }} />
)
```

**例外: `Layout` ディレクトリ以下のコンポーネント**

`src/components/Layout/` 以下のコンポーネント（`Stack`, `Cluster` など）はレイアウト用の薄いラッパーという特性上、今後も `React.memo` 化される見込みが皆無です。そのため、これらのコンポーネントに渡す `style` などのオブジェクト・配列をメモ化する必要はありません。

```tsx
// ✅ StackはLayout配下でmemo化されないため、styleのメモ化は不要
const Foo = ({ maxColumns }: { maxColumns?: number }) => (
  <Stack style={{ flexBasis: maxColumns ? `calc(100% / ${maxColumns})` : undefined }} />
)
```

#### useLatest + functions パターン
複数のイベントハンドラーやコールバックを安定化する際は、`useLatest` フックと `useMemo` で統合した `functions` オブジェクトを使用します。

**基本構造:**
```typescript
const latest = useLatest({ onChange, onSubmit, parseInput })

const functions = useMemo(
  () => ({
    handleChange: (e) => {
      // latest.onChange を使用
      latest.onChange?.(e)
    },
    handleSubmit: (e) => {
      // latest.onSubmit を使用
      latest.onSubmit?.(e)
    },
  }),
  [latest],
)
```

**外部関数のboolean化パターン:**
外部公開コンポーネントが受け取る関数propsは、利用者側でmemo化されていない可能性が高いため、boolean化して安定化します。`functions`のuseMemo依存配列に`latest`/`hasXxxx`形式以外の変数を直接含めると`eslint-local-rules/best-practice-for-functions-deps`がエラーにするため、書き方自体は強制されます（詳細・理由は`eslint-local-rules/README.md`参照）。

```typescript
// ❌ 外部から受け取る関数を直接依存配列に入れると、再レンダリング毎に再計算される
const functions = useMemo(() => ({ ... }), [onClick, hrefTemplate, latest])

// ✅ boolean化してプリミティブ値として安定化
const hasHrefTemplate = Boolean(hrefTemplate)
const functions = useMemo(
  () => ({
    actualHrefTemplate: hasHrefTemplate
      ? (pageNumber: number) => latest.hrefTemplate!(pageNumber)
      : undefined,
    handleClick: (e) => {
      if (latest.hrefTemplate) {
        // hrefTemplateが存在する場合の処理
      } else {
        // 存在しない場合の処理
      }
    },
  }),
  [hasHrefTemplate, latest],
)
```

**boolean化が必要なのは外部公開コンポーネント（`src/index.ts`からexport）が受け取る関数props**（`onClick`, `onChange`, `hrefTemplate`, `onSelectDate`など、利用者側でmemo化されていない可能性が高いもの）です。`functions.handleClick`や内部`useCallback`の結果など、内部で生成されすでにmemo化されている関数には不要です。

**共通処理の切り出しパターン:**
useMemo内で複数のハンドラーが共通の処理を使う場合、その処理を別関数として切り出します。切り出した関数は他のハンドラー内で使用でき、必要に応じてfunctionsオブジェクトのプロパティとしても返すことができます：

```typescript
const functions = useMemo(() => {
  // 共通処理を切り出し
  const dateToString = (date: Date | null) =>
    latest.formatDate ? latest.formatDate(date) : DEFAULT_DATE_TO_STRING(date)

  const stringToDate = (str?: string | null) => {
    if (!str) return null
    return latest.parseInput ? latest.parseInput(str) : parseJpnDateString(str)
  }

  const updateDate = (e: ChangeLikeEvent, newDate: Date | null) => {
    // dateToString を使用
    const formatValue = dateToString(newDate)
    // ... 複雑な処理
  }

  return {
    // 切り出した関数を外部でも使えるよう返す
    dateToString,
    stringToDate,
    // イベントハンドラーは切り出した関数を使用
    handleBlur: (e: React.FocusEvent<HTMLInputElement>) => {
      const newDate = stringToDate(e.target.value)
      updateDate(e, newDate)
    },
    handleSubmit: (e: React.FormEvent) => {
      const newDate = stringToDate(e.currentTarget.value)
      updateDate(e, newDate)
    },
  }
}, [latest])

// 外部での使用例
useEffect(() => {
  const newDate = functions.stringToDate(value)
  if (newDate) {
    inputRef.current.value = functions.dateToString(newDate)
  }
}, [value, functions])
```

このパターンにより、共通処理の重複を避け、コードの保守性を向上させます。

**重要な注意点 - 不要な関数を返さない:**
元々のコードで他のuseCallbackの依存配列に含めるためだけに作られていた中間的なuseCallbackは、functionsオブジェクトに含めないでください：

```typescript
// ❌ 元のパターン
const helperFunction = useCallback(() => {
  // 何らかの処理
}, [deps])

const mainHandler = useCallback(() => {
  helperFunction()  // helperFunctionを使用
}, [helperFunction])  // 依存配列のためだけにuseCallback化

// ✅ functionsパターンに変換（不要な関数は返さない）
const functions = useMemo(() => {
  // 内部でのみ使う関数は返さない
  const helperFunction = () => {
    // 何らかの処理
  }

  return {
    // helperFunctionは外部で使われないので含めない
    mainHandler: () => {
      helperFunction()  // 内部で使用するだけ
    },
  }
}, [deps])

// ✅ 外部でも使う場合のみ含める
const functions = useMemo(() => {
  const helperFunction = () => {
    // 何らかの処理
  }

  return {
    helperFunction,  // useEffect等で外部から使う場合は含める
    mainHandler: () => {
      helperFunction()
    },
  }
}, [deps])
```

最終的なfunctionsオブジェクトには、JSX内で使用する関数や、useEffect等で外部から参照する関数のみを含めます。

**functionsは再作成されないように作る:**

`functions` の依存配列には `latest` と、安定していることが保証できる値のみを含めます（`eslint-local-rules/best-practice-for-functions-deps`が強制）。`functions` が再作成されると、それを依存配列に持つ他の hook まで連鎖して再実行されるため、ユーザー操作で変化し得る値は依存配列に入れず、`latest` 経由で参照してください。

**注意: 「boolean化した値」の安定性は型だけでは決まらない**

boolean型であること自体は安定性を保証しません。安定しているかどうかは、そのpropが実際のコンポーネント利用シーンでどう使われるか次第です。

- `hasHrefTemplate`（関数propの有無）: 「関数は一度設定されたら設定され続ける」という実用上の特性があるため安定とみなせる
- `hasValue = value !== undefined`（値型propの有無）: 「`value`がundefinedの状態から始まり、ユーザー操作をきっかけに具体的な値になることでuncontrolledからcontrolledへ切り替わる」ようなhybridパターンでは、ユーザー操作に連動して変化しうる

同じ「propの有無を示すboolean」という形でも、安定性はpropの性質や想定される利用パターンによって変わります。判断に迷う場合は、そのコンポーネントが実際にどう使われるかを人間に確認してください。`latest`に含めてもロジック上問題がない（＝`functions`内でその値を参照する処理が、都度最新値を見ても正しく動作する）場合は、迷ったら`latest`に含める方を優先してください。`latest`に含めるコストは低く、誤って依存配列に直接含めて`functions`が不要に再生成される方がリスクが大きいためです。

```typescript
// ❌ hasValueは値型propの有無を示すbooleanであり、ユーザー操作で変化しうる
const hasValue = value !== undefined
const functions = useMemo(() => ({ ... }), [hasValue, latest])

// ✅ latestに含めて参照する
const latest = useLatest({ onClickOption, hasValue })
const functions = useMemo(() => ({ ... }), [latest])
```

**注意: この「迷ったらlatestに含める」判断基準は、`functions`のuseMemoに限らず、`latest`を使っている全てのフック(`useEffect`・`useCallback`等)の依存配列に当てはまる**

本書の別の箇所（`classNames`のuseMemo、callback refの依存配列など）では「実用上マウント後に変化する可能性がほぼない値であれば直接依存配列に含めてよい」という書き方をしていますが、これは**`latest`という選択肢がそもそも無い文脈**での判断基準です。同じコンポーネント内に既に`latest`がある場合は話が別で、値が実際に安定しているかどうかに関わらず、新しく依存配列に加える値は`latest`にまとめて参照する方を優先してください。安定した値を直接依存配列に追加すること自体がダメなのではなく、「せっかく`latest`があるのに使わない」こと自体が、後から見て意図が読み取りにくく、かつ安定性の判断を書き手・レビュワーに都度強いる原因になります。

```tsx
// ❌ idPrefixはuseId()の結果で実質不変だが、既にlatestがある文脈で直接依存配列に追加している
const latest = useLatest({ getVideoHandlers })

useEffect(() => {
  const { loadVideos } = latest.getVideoHandlers()
  // ...idPrefixを使った処理
}, [attempt, idPrefix, latest])

// ✅ idPrefixもlatestに含めて参照する
const latest = useLatest({ getVideoHandlers, idPrefix })

useEffect(() => {
  const { idPrefix } = latest
  const { loadVideos } = latest.getVideoHandlers()
  // ...
}, [attempt, latest])
```

**依存配列の順序ルール:**
functionsを他のhookの依存配列に含める場合、基本的に最後尾に配置しますが、`latest`（useLatestの結果）よりは前に配置します（`[value, isOpen, functions, latest]`の順）。`latest`自体を依存配列の最後尾に置くことは`eslint-local-rules/best-practice-for-use-latest`が強制しますが、`functions`がさらにその手前に来るべき理由はルールでは検知されません。

- functionsは基本的に再作成されないが、可能性はゼロではない
- latestは確実に再作成されない（useLatestの内部実装による保証）
- 再作成の可能性がより低いものを依存配列の後ろに配置することで、実行速度の最適化と可読性・意図の明確化を実現
  - 依存配列のチェックは前から順に行われるため、変更される可能性が高いものを前に配置すれば早期に変更を検出できる
  - 変更されにくいものを後ろに配置することで、無駄な比較処理を削減

#### イベント移譲（Event Delegation）パターン

大量の子要素に個別のイベントハンドラーを設定する代わりに、コンテナ1つにハンドラーを設定してイベントを受け取る手法です。

**使用する判断基準:**
- 子要素が多い（例: リスト、選択肢）かつ各要素のハンドラーが同種の処理をする場合

**`findDelegateTarget` の使用（`src/libs/delegate.ts`）:**

CSS selectorで対象要素を絞り込む汎用ユーティリティです。`e.target` ではなく `e.nativeEvent.composedPath()` を使うことで、イベントの実際の伝播パスのみを対象にし、発生元を正確に特定できます。

```typescript
import { findDelegateTarget } from '../../libs/delegate'

// コンテナにdelegateハンドラーを設定
<ul
  onClick={functions.handleDelegateClick}
  onMouseOver={functions.handleDelegateMouseOver}
>
  {items.map(({ id, label }) => (
    <button key={id} id={id} role="option">{label}</button>
  ))}
</ul>

// useLatest + functions パターンと組み合わせる
const functions = useMemo(() => ({
  handleDelegateClick: (e: MouseEvent) => {
    const el = findDelegateTarget<HTMLButtonElement>(e, 'button[role="option"]')
    if (!el || el.disabled) return
    const item = latest.items.find((o) => o.id === el.id)
    if (item) latest.onSelect(item)
  },
  handleDelegateMouseOver: (e: MouseEvent) => {
    const el = findDelegateTarget<HTMLButtonElement>(e, 'button[role="option"]')
    if (!el || el.disabled) return
    latest.onHover(el.id)
  },
}), [latest])
```

**命名規則:** delegateハンドラーは `handleDelegateXxx` 形式

**子要素の識別には `id` を使う:**
- `id` は `useId()` ベースで一意性が保証される
- `value` は重複の可能性があるため不適切

**`findDelegateTarget` を使わない場合にも `handleDelegateXxx` を使うケース:**

`div` や `span` のような本来インタラクティブでない要素に `onXxx` 系のハンドラーを設定する場合も、`handleDelegateXxx` 形式を使います。この場合の「delegate」は、複数の同種子要素を判別する意味ではなく、**その要素自身がインタラクティブでないため、内部の実際のインタラクティブな要素（またはその要素が表す操作対象全体）に代わってイベントを受け取っている**という意味です。

```tsx
// ✅ spanはインタラクティブでない。children側の操作をこのspanが代理で受け取っている
// oxlint-disable-next-line jsx-a11y/no-static-element-interactions
<span
  onPointerEnter={functions.handleDelegatePointerEnter}
  onFocus={functions.handleDelegateFocus}
>
  {children}
</span>
```

**判断基準:** ハンドラーを設定する対象のホスト要素（`div`/`span`など）が、それ自体としてはユーザー操作の対象ではなく、`children` や内部要素の操作を代わりに受け取っているだけの場合は `handleDelegateXxx` にする。`button`/`input` など要素自体がインタラクティブで、その要素固有の操作を処理する場合は通常の `handleXxx` のままでよい。

#### useImperativeHandle の依存配列

`useImperativeHandle` には**必ず依存配列を指定**します。省略すると毎レンダリングでReactがcleanupとして`ref(null)`を呼んだあと`ref(node)`を再実行し、callback refを使う親コンポーネントで不要な処理が毎レンダリング走ります。依存配列はfactory内で参照している値に加え、「ref対象の（再）マウントを引き起こす値」（`as`の`Component`、portalの`portalRoot`など、factory内で参照していなくても必要）を含めます。`ref`自体は含めません。

#### useMergeRefs

複数の ref（`RefObject` や callback ref）を1つの callback ref に統合したい場合は `useMergeRefs`（`src/hooks/client/useMergeRefs/useMergeRefs.ts`）を使います。

```typescript
const mergedRef = useMergeRefs(innerRef, functions.callbackRef, ref)

return <input ref={mergedRef} />
```

**外部から渡された `ref` は最後に配置する**

外部から渡された `ref` は他の内部 ref の状態に依存しない独立した存在であることがほとんどです。常に最後に配置する規約にすることで、内部 ref 同士の依存関係だけを考慮すればよくなり、可読性・汎用性が上がります。

**❌ useImperativeHandle を使うべきではないパターン: DOM ノードをそのまま外部 ref に渡すためだけの中継**

外部から渡された `ref` に、内部の DOM ノードをそのまま渡したいだけの場合（＝独自の命令的 API を提供するわけではない場合）に `useImperativeHandle` を使うのはアンチパターンです。callback ref の中で `innerRef.current = node` のように無理やり別 ref の `current` に値を詰める実装も同様に避けます。

```tsx
// ❌ callbackRefでinnerRef.currentに無理やり詰めて、useImperativeHandleで中継するだけ
const innerRef = useRef<HTMLInputElement>(null)

useImperativeHandle(ref, () => innerRef.current, [])

const functions = useMemo(
  () => ({
    handleInnerRef: (node: HTMLInputElement | null) => {
      innerRef.current = node
      if (latest.autoFocus && node) {
        node.focus()
      }
    },
  }),
  [latest],
)

return <input ref={functions.handleInnerRef} />

// ✅ useMergeRefsでrefをそのまま統合する。innerRefへの代入処理が不要になる
const functions = useMemo(
  () => ({
    callbackRef: (node: HTMLInputElement | null) => {
      if (node && latest.autoFocus) {
        node.focus()
      }
    },
  }),
  [latest],
)

const mergedRef = useMergeRefs(functions.callbackRef, ref)

return <input ref={mergedRef} />
```

このように `useMergeRefs` を使うことで、「別の ref の `current` に値を詰めるためだけの callback ref」と「外部 ref への中継のためだけの `useImperativeHandle`」の両方を排除できます。

**✅ useImperativeHandle で良いパターン: 独自の命令的 API を公開する場合**

DOM ノードそのものではなく、独自メソッドを持つオブジェクトを公開する場合は `useImperativeHandle` が適切です。この場合 `useMergeRefs` の出番はありません。

```tsx
const innerRef = useRef<HTMLDivElement | null>(null)

const focus = useCallback(() => {
  innerRef.current?.focus()
}, [])

useImperativeHandle(ref, () => ({ focus }), [focus])
```

**✅ useMergeRefs を使うそれ以外のパターン: 外部 ref・内部参照用 ref・マウント時処理用 callback ref の統合**

`CurrencyInput` のように、外部から渡される `ref`、内部で値を読み書きするための `innerRef`、マウント時に副作用を実行する callback ref を同時に使いたい場合にも `useMergeRefs` が使えます。

```tsx
const innerRef = useRef<HTMLInputElement>(null)

const functions = useMemo(() => {
  const formatValue = (formatted = '') => {
    if (innerRef.current && formatted !== innerRef.current.value) {
      innerRef.current.value = formatted
    }
  }

  return {
    callbackRef: (node: HTMLInputElement | null) => {
      if (node && latest.defaultValue !== undefined) {
        formatValue(formatCurrency(latest.defaultValue))
      }
    },
  }
}, [latest])

const mergedRef = useMergeRefs(innerRef, functions.callbackRef, ref)
```

**⚠️ 注意: ref の渡す順序が実行順序を決める**

`useMergeRefs` は渡された ref を**配列の順序どおり**に処理します。マウント時は先頭から順に `setRef` が実行され、アンマウント時はその**逆順**で cleanup が実行されます。あるrefのcallbackが別のrefの`current`に依存する場合、依存先のrefは「設定は先に・後片付けは後に」行われる必要があるため、この逆順cleanupによって、mount時に成立していた依存関係の前提がcleanup時にも保たれます。

あるコールバックが別の ref の `current` を参照する場合、参照される側の ref を**先に**渡す必要があります。上記の `CurrencyInput` の例では、`functions.callbackRef` が `innerRef.current` を読むため、`innerRef` を `functions.callbackRef` より前に渡しています。

```tsx
// ✅ innerRefが先に設定されるため、callbackRef実行時にはinnerRef.currentが利用可能
const mergedRef = useMergeRefs(innerRef, functions.callbackRef, ref)

// ❌ innerRefとcallbackRefの順序を逆にすると、callbackRef実行時点でinnerRef.currentがまだnullのまま
const mergedRef = useMergeRefs(functions.callbackRef, innerRef, ref)
```

#### callback ref + useMergeRefs の弱点と useLayoutEffectRef

`callback ref` を `useCallback` の依存配列に値を含めて作ると、その値が変化するたびに callback ref 自体が新しい参照になり、`useMergeRefs` に渡した**他の全ての ref も巻き込まれて再デタッチ→再アタッチ**されてしまいます。

```tsx
// ❌ isExpandedが変化するたびにcallbackRef自体が再生成され、
// useMergeRefsに渡したouterRefやinnerRefも巻き込まれて再アタッチされる
const callbackRef = useCallback((node: HTMLElement | null) => {
  if (!node) return
  node.setAttribute('aria-expanded', String(isExpanded))
}, [isExpanded])

const mergedRef = useMergeRefs(callbackRef, outerRef)
```

この問題への対処は、値をDOM属性として取得または表現できるかどうかで手段を使い分けます。優先順位は **固定参照のcallback ref(+ MutationObserver) → `useLayoutEffectRef`** です。`useLayoutEffectRef` は内部で `useLayoutEffect` に加えて状態管理用の `useRef` を持つ分、素の `useCallback` よりコストが重くなることが予想されるため、まずMutationObserverパターンで対応できないか検討し、それでも対応できない場合にのみ `useLayoutEffectRef` を使います。

**優先: 値をDOM属性(`value` や `aria-*` などの既存属性、または `data-*` 属性)として取得できる場合 → 固定参照のcallback ref + MutationObserver**

callback ref 自体は基本的に依存配列を持たない固定参照にし、`MutationObserver` でDOM属性の変化を監視して処理を再実行します。値がすでに要素の属性として存在する場合（`value`、`disabled`、`aria-expanded` など）はそれをそのまま監視対象にでき、存在しない場合のみ `data-*` 属性として新たに表現します。callback ref が再生成されないため、`useMergeRefs` に渡しても他の ref を巻き込みません。実例は `FormGroup.tsx` の `innerCallbackRef`(`data-auto-bind-error-input` などの変化を監視)。

**例外**: 依存配列に含める値が `latest`（useLatestの結果、常に参照が安定）や `functions`（前述の functions パターンの結果、再作成されない前提で作る）、あるいは実用上マウント後に変化する可能性がほぼない値（`size` など）であれば、依存配列に含めても再生成の実害はありません。空配列にこだわる必要はなく、値の安定性で判断してください。ただし、同じコンポーネント内に既に`latest`がある場合は、新しく加える値が安定していても`latest`にまとめることを優先してください（詳細は前述の「迷ったらlatestに含める」判断基準を参照）。

```tsx
// ✅ callbackRef自体は空配列で固定。値の変化はdata属性経由で伝える
const callbackRef = useCallback((node: HTMLElement | null) => {
  if (!node) return

  const action = () => {
    const expanded = node.getAttribute('data-expanded')
    // ...
  }

  action()

  const observer = new MutationObserver(action)
  observer.observe(node, { attributes: true, attributeFilter: ['data-expanded'] })

  return () => observer.disconnect()
}, [])

// 呼び出し側でdata属性として値を渡す
<div ref={callbackRef} data-expanded={isExpanded} />
```

**それ以外: 値をDOM属性として取得できない、または表現しにくい場合 → `useLayoutEffectRef`**

比較対象がReactの外(既存DOM要素のidなど)にある、あるいは値をわざわざdata属性化するのが不自然な場合は `useLayoutEffectRef`（`src/hooks/client/useLayoutEffectRef.ts`）を使います。通常の callback ref と同様にnodeのアタッチ/デタッチ時にactionを実行しつつ、それに加えて `dependencies` が変化した際にも(nodeを変えずに)actionを再実行します。戻り値(callback ref)自体の参照は常に安定しているため、`useMergeRefs` に渡しても依存値の変化で他のrefまで再アタッチされません。実例は `FormControl.tsx` の `layoutEffectRef`(`label.htmlFor`/`label.id` の変化を検知)。

```tsx
const layoutEffectRef = useLayoutEffectRef((node) => {
  if (!node) return
  // ...
  return () => { ... } // cleanup(任意)
}, [label.htmlFor, label.id])

const mergedRef = useMergeRefs(layoutEffectRef, outerRef)
```

**注意: `dependencies` が常に空配列の場合は使わない**

`useLayoutEffectRef` の価値は「`dependencies` 変化時にnodeを変えずにactionを再実行できる」点にあります。`dependencies` が常に `[]` なら、この再実行の恩恵がなく、mount/unmount時にactionを呼ぶだけの通常のcallback refと変わりません。この場合は素直に `useCallback(action, [])` を使ってください。`eslint-local-rules/best-practice-for-use-layout-effect-ref`が機械的に検知します（詳細は`eslint-local-rules/README.md`参照）。

#### useOnce

渡した callback を初回の呼び出しでのみ実行し、2回目以降は何もしない（`undefined` を返す）ようにラップするフックです（`src/hooks/client/useOnce/useOnce.ts`）。callback ref のように複数回呼び出される可能性がある処理を、マウント時に一度だけ実行したい場合に使います。

```tsx
const callbackRef = useOnce((node: HTMLInputElement | null) => {
  if (node && autoFocus) {
    node.focus()
  }
})

const mergedRef = useMergeRefs(callbackRef, ref)
```

**手動で実行済みフラグを管理する実装との違い:**

`useRef(false)` で実行済みフラグを自前管理する代わりに `useOnce` を使うことで、フラグの読み書きやガード条件の重複を排除できます。

```tsx
// ❌ 実行済みフラグを手動管理
const executedAutoFocus = useRef(false)

const callbackRef = (node: HTMLInputElement | null) => {
  if (node && autoFocus && !executedAutoFocus.current) {
    node.focus()
    executedAutoFocus.current = true
  }
}

// ✅ useOnceでラップし、実行済みかどうかの判定を委譲する
const callbackRef = useOnce((node: HTMLInputElement | null) => {
  if (node && autoFocus) {
    node.focus()
  }
})
```

**`useOnce` に渡す callback 内で `latest.xxx` を参照することはできない**

`local-rules/best-practice-for-use-latest` は `latest.xxx` のプロパティアクセスを `useEffect`/`useLayoutEffect`/`useCallback`/`useMemo` 内でのみ許可しており、`useOnce` は対象外です。`latest.xxx` を参照したい場合は、既存の `functions` パターン（`useMemo`）の中で callback を定義し、それを `useOnce` に渡してください。

```tsx
// ❌ useOnceに渡すcallback内で直接latestを参照
const latest = useLatest({ onFormatValue, defaultValue })

const callbackRef = useOnce((node: HTMLInputElement | null) => {
  if (node && latest.defaultValue !== undefined) {
    latest.onFormatValue?.(latest.defaultValue)
  }
})

// ✅ functionsパターンでlatestを参照するcallbackを定義し、それをuseOnceに渡す
const latest = useLatest({ onFormatValue, defaultValue })

const functions = useMemo(
  () => ({
    baseCallbackRef: (node: HTMLInputElement | null) => {
      if (node && latest.defaultValue !== undefined) {
        latest.onFormatValue?.(latest.defaultValue)
      }
    },
  }),
  [latest],
)

const callbackRef = useOnce(functions.baseCallbackRef)
```

#### useEffectではなく他の手段で可能な場合

`useEffect` は「Reactの外の世界と同期する」ための最終手段です。乱用すると処理のきっかけやタイミングが読み取りにくくなるため、以下のケースでは `useEffect` より適切な手段を優先してください。

**1. DOM要素のmount/unmountに連動する処理 → callback ref化**

```tsx
// ❌ useRef + useEffectでDOM操作（要素との結びつきがref.current経由で間接的）
const listRef = useRef<HTMLUListElement>(null)

useEffect(() => {
  if (!listRef.current) return
  const observer = new MutationObserver(callback)
  observer.observe(listRef.current, { childList: true })
  return () => observer.disconnect()
}, [])

// ✅ callback refに直接書く（要素がアタッチされた瞬間に実行されることが一目でわかる）
const callbackRef = useCallback((node: HTMLUListElement | null) => {
  if (!node) return
  const observer = new MutationObserver(callback)
  observer.observe(node, { childList: true })
  return () => observer.disconnect()
}, [])
```

**理由:** `ref.current` 経由の間接参照ではなく、要素のアタッチ/デタッチそのものにロジックを紐付けられる。

**2. マウント時に一度だけ計算する初期値 → useStateの遅延初期化**

```tsx
// ❌ 空文字でレンダー→useEffectで正しい値に更新、という無駄な二度手間
const [label, setLabel] = useState('')
useEffect(() => {
  setLabel((fields.find((f) => f.selected) || fields[0])?.label || '')
}, [])

// ✅ 遅延初期化なら初回から正しい値、計算も1回だけ
const [label] = useState(() => (fields.find((f) => f.selected) || fields[0])?.label || '')
```

**理由:** `useEffect` 版は不要な再レンダリングが発生する。遅延初期化は初回レンダリング時に1回だけ実行される。

**3. イベントに起因する遅延処理 → イベントハンドラ内でuseAnimationFrameのrequestを呼ぶ**

```tsx
// ❌ activeの変化を監視して間接的にrequestAnimationFrameを予約
useEffect(() => {
  if (active) {
    const id = requestAnimationFrame(() => onOpen?.())
    return () => cancelAnimationFrame(id)
  }
}, [active, onOpen])

// ✅ イベントハンドラ内に書けば「何がきっかけで」「何を遅延実行するか」が同じ場所にある
const openFrame = useAnimationFrame()
const handleClickTrigger = () => {
  setActive(true)
  // HINT: コンポーネントのunmount時にopenFrame.cancelを呼ぶことを忘れずに行う
  openFrame.request(() => onOpen?.())
}
```

**理由:** `useEffect` 版はstateの変化という間接的なトリガーしか手がかりがなく、どの操作に起因する処理か追いにくい。

**4. 外部ストア（ブラウザAPIなど）の購読 → useSyncExternalStore**

```tsx
// ❌ useState + useEffectでmatchMediaを購読
const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
useEffect(() => {
  const mql = window.matchMedia(query)
  const handler = () => setMatches(mql.matches)
  mql.addEventListener('change', handler)
  return () => mql.removeEventListener('change', handler)
}, [query])

// ✅ useSyncExternalStoreならReactのレンダリングサイクルと正しく同期する
const matches = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
```

**理由:** `useState` + `useEffect` の組み合わせは、外部イベントとReactの再レンダリングタイミングがズレる場合がある（tearingの原因になりうる）。ブラウザAPIやDOM状態など「Reactの外にあるミュータブルな値」を購読する場合は `useSyncExternalStore` が本来の解決手段（実例: `useMediaQueries.ts`, `Tooltip.tsx`）。

**5. props/stateから直接計算できる値 → レンダー中に計算する（or useMemo）**

```tsx
// ❌ 派生値をuseEffectでstateに同期
const [fullName, setFullName] = useState('')
useEffect(() => {
  setFullName(`${firstName} ${lastName}`)
}, [firstName, lastName])

// ✅ レンダー中にそのまま計算する（stateにする必要がない）
const fullName = `${firstName} ${lastName}`
```

**理由:** 単純な派生値のためだけに `state` と `useEffect` を使うと、レンダーが1回余分に発生し、値が一時的に古いまま表示される瞬間が生まれる。計算コストが高い場合のみ `useMemo` を使う。

#### useEffectは可能な限り1つにまとめる

`useEffect` を分けるほど、処理のきっかけと順序が追いにくくなります。同じきっかけで走るものは1つにまとめてください。

**1. 同じ依存配列のeffectは統合する**

```tsx
// ❌ isOpenを見るeffectと、リスナー登録のeffectが分かれている
useEffect(() => {
  if (isOpen) {
    setPosition({ x: 0, y: 0 })
    focusTargetRef.current?.focus()
  }
}, [isOpen])

useEffect(() => {
  document.addEventListener('focus', focusHandler, true)
  return () => document.removeEventListener('focus', focusHandler, true)
}, [])

// ✅ 1つにまとめる
useEffect(() => {
  if (isOpen) {
    setPosition({ x: 0, y: 0 })
    focusTargetRef.current?.focus()
  }

  document.addEventListener('focus', focusHandler, true)

  return () => document.removeEventListener('focus', focusHandler, true)
}, [isOpen])
```

**2. 依存配列の `latest` / `functions` は無視してよい**

どちらも再作成されない前提で作るため、再実行のきっかけになりません。

```tsx
// この2つは実質どちらも isOpen でしか再実行されない → 統合できる
useEffect(() => { ... }, [isOpen])
useEffect(() => { ... }, [isOpen, functions, latest])
```

**3. stateを介した多段構成にしない**

state の更新を待って次の effect が走る形は、レンダリングを余分に発生させ、処理の流れも追いにくくなります。次の値を先に算出し、同じ effect 内で使い切ってください。

```tsx
// ❌ stateの更新を待って次のeffectが走る3段構成
useEffect(() => {
  setDefaultPosition((current) => /* 算出 */)
}, [isOpen])

useEffect(() => {
  /* defaultPositionを見て中央寄せを計算し setCentering */
}, [isOpen, defaultPosition])

useEffect(() => {
  /* centeringを見て setDraggableBounds */
}, [isOpen, centering.top])

// ✅ 次の値を先に算出して同じeffect内で使い切る
useEffect(() => {
  const nextDefaultPosition = /* latestから算出 */
  setDefaultPosition(nextDefaultPosition)

  const nextCentering = /* nextDefaultPositionから算出 */
  setCentering(nextCentering)
  setDraggableBounds(/* nextCenteringから算出 */)
}, [isOpen, functions, latest])
```

更新関数形式（`setX((current) => ...)`）をやめ、`latest` から現在値を読んで次の値を先に確定させるのが要点です。

**4. cleanupを独立したeffectに持たせない**

```tsx
// ❌ cleanupのためだけのeffect
useEffect(() => functions.cleanup, [functions])

// ✅ 対応するeffectのcleanupにまとめる
useEffect(() => {
  // ...

  return () => {
    functions.cleanup()
    document.removeEventListener('focus', focusHandler, true)
  }
}, [isOpen, functions, latest])
```

**5. 条件分岐の内側に副作用を入れない**

統合する際、まとめた先の条件分岐の内側に入れてしまうと、その条件を満たさないケースで処理が走らなくなります。

```tsx
// ❌ 中央寄せの計算に紛れ込ませた結果、中央寄せしない場合にboundsが更新されない
if (isXCenter || isYCenter) {
  const nextCentering = /* 算出 */
  setCentering(nextCentering)
  setDraggableBounds(/* ... */)
}

// ✅ 条件に依存しない副作用はifの外に置く
let nextCentering = latest.centering

if (isXCenter || isYCenter) {
  nextCentering = /* 算出 */
  setCentering(nextCentering)
}

// HINT: 中央寄せの有無に関わらずdraggableBoundsは更新する必要がある
setDraggableBounds(/* nextCenteringから算出 */)
```

**6. early returnとcleanupの噛み合わせに注意**

早期 return は cleanup を返しませんが、effect が再実行される際には前回の cleanup が先に走ります。この組み合わせで処理が失われることがあります。

```tsx
// ❌ 2回目の実行で、前回のcleanupがcancelしたあと早期returnしてしまう
useEffect(() => {
  // 1回目: debounceをスケジュールし、cleanupにcancelを返す
  // 2回目: cleanupでcancelが実行される → 値が同じなので早期return
  //        → スケジュールが取り消されたまま何も設定されない
  if (前回と同じ) {
    return
  }

  debounced(txt)

  return debounced.cancel
}, [deps])
```

値の変化を検知したいだけなら、`useEffect` ではなく値を更新する処理側から実行する形（`requestAnimationFrame` など）を検討してください。

**統合時の検証**

effect の統合は「最終状態は同じだが途中経過が変わる」変更になりやすく、DOM の最終状態を比較するだけでは不十分です。

- 内部 state が DOM に出ない場合は、渡し先のコンポーネントをモックして prop を捕捉する
- `debounce` や `requestAnimationFrame` を挟む場合はフェイクタイマーで経過させる

## 依存関係の脆弱性対応（`pnpm audit` 失敗時）

CI の `ci/circleci: audit` が失敗した場合、以下の手順で対応する。

1. `pnpm audit` をルートで実行し、脆弱性の対象パッケージ・影響範囲・修正済みバージョンを確認する
2. 対象パッケージを `packages/smarthr-ui`・`packages/charts`・`sandbox/next` など、依存している各ワークスペースで、既存の宣言場所（`dependencies`/`devDependencies`）を維持したまま更新する
   - `devDependencies` のパッケージは `pnpm update <package> --latest` または `pnpm add -D <package>@<version>` で更新する
   - `dependencies` のパッケージ（`sandbox/next` の `next` 等）に `pnpm add -D` を使うと `devDependencies` へ移ってしまう。`pnpm update <package> --latest` または `pnpm add <package>@<version>`（`-D` を付けない）で更新する。`.circleci/config.yml` の `pnpm audit --prod` は `devDependencies` を監査対象から除外するため、宣言場所を誤ると以降その脆弱性が検出されなくなる
   - 1つのワークスペースだけ更新しても他のワークスペースの依存グラフには反映されない。`pnpm why <package>` で依存経路を確認し、`pnpm audit` の `Paths` に出てくる全ワークスペースで更新する
3. `pnpm-workspace.yaml` の `minimumReleaseAge`（新規リリースから一定期間が経つまでインストールを禁止する設定）により、最新バージョンへの更新がブロックされることがある
   - Safe-chain 等の外部ラッパー経由で `pnpm audit` を実行すると、`Safe-chain: Some package versions were suppressed during package metadata resolution due to minimum package age.` と表示されることがある。この文言は `pnpm audit` 自体の標準出力ではなく、リポジトリにも Safe-chain 関連の設定は無い。表示されなくても、新しいバージョンへの更新が反映されない場合は `minimumReleaseAge` を疑う
   - 対象パッケージの `npm view <package>@<version>` や `curl -s https://registry.npmjs.org/<package>` の `time` フィールドでリリース日時を確認し、`minimumReleaseAge`（分単位、現状10080分=7日）を超えた最も新しいバージョンを特定する
   - 修正済みバージョンのうち `minimumReleaseAge` を満たす最も古いバージョンへ、`devDependencies` なら `pnpm add -D <package>@<version>`、`dependencies` なら `pnpm add <package>@<version>` のようにバージョンを明示して更新する（`--latest` は age 制限で弾かれた場合に無言で古いバージョンへ据え置かれることがあるため、age を満たすバージョンが分かっている場合はバージョン指定が確実）
   - どうしても最新版が必要な場合のみ、`minimumReleaseAgeExclude` に `パッケージ名@バージョン` を追記して個別に除外する。その際は「`minimumReleaseAge` 経過後に削除可」のコメントを添える
4. 全ワークスペースで `pnpm audit` を再実行し、対象の脆弱性が解消されたことを確認する（`braces` など既知の `ignoreGhsas` 登録済みのものは解消確認の対象外）
5. 更新後、影響を受けた各ワークスペースで通常の検証（`oxlint`（`lint:oxlint`）、`tsc --noEmit -p tsconfig.build.json`、`vitest run`、`prettier --check`、`knip --exclude duplicates`）を行う
   - `tsc --noEmit` はプロジェクト引数（`-p tsconfig.build.json` 等）を省略するとルートの `tsconfig.json` を使ってしまい、依存先ワークスペースのソースまで型チェック対象に含めて誤ったエラーを出すことがある。各ワークスペースの `package.json` の `lint:tsc` スクリプトに書かれたコマンドをそのまま使うこと
   - 依存更新時に無関係な既存ファイルの prettier 崩れが検出されることがあるが、今回の対応スコープ外であれば修正せず据え置く
6. `minimumReleaseAgeExclude` に、今回の対応で不要になった（`minimumReleaseAge` を経過した）過去のエントリが残っていないか確認し、不要なら削除する

## スキル

- **PR作成** (`.claude/skills/pr-creator/`): PR作成時にリポジトリのテンプレートに沿った本文を生成する
