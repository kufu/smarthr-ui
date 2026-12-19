# @smarthr-ui/rich-text-editor

SmartHR UI のリッチテキストエディタ。[Tiptap](https://tiptap.dev/) をベースにしています。

`smarthr-ui` 本体とは別のパッケージ・別のバージョンとして公開しています。エディタの修正を、本体のバージョンを動かさずに適用・差し戻しできるようにするためです。

## インストール

```sh
pnpm add @smarthr-ui/rich-text-editor
```

`smarthr-ui` / `react` / `react-dom` / `react-intl` は peerDependencies です。利用アプリ側で入れてください。React は 19 系のみ対応します。

依存に含まれる `happy-dom` は、`RichTextViewer` に HTML を渡してサーバーで描画するときにだけ使います（`@tiptap/html` のサーバー向けの実装が使用）。ブラウザ向けのバンドルには入りませんが、インストールはされます。

## 使い方

```tsx
import 'smarthr-ui/smarthr-ui.css'
import '@smarthr-ui/rich-text-editor/styles.css'

import { RichTextEditor, RichTextViewer } from '@smarthr-ui/rich-text-editor'
```

props と使い方の例は [Storybook の利用ガイド](https://story.smarthr-ui.dev/?path=/docs/editor-docs--docs) にまとめています。

### 表示だけのページ

表示だけのページでは、`@smarthr-ui/rich-text-editor/viewer` から `RichTextViewer` を読み込んでください。

```tsx
import '@smarthr-ui/rich-text-editor/styles.css'

import { RichTextViewer } from '@smarthr-ui/rich-text-editor/viewer'
```

### CSS の読み込み順

`smarthr-ui.css` とエディタの CSS は、どちらを先に読み込んでも構いません。エディタの CSS のクラスは `shr-rte-` で始まり、本体の `shr-` のクラスとは別の規則です。要素への規則（`body`・`a`・`button` など）と色の CSS 変数（`--shr-color-*` など）は本体と同じ値を両方が持つため、2つの間の順序は結果に影響しません。ただし、エディタのビルドに使った smarthr-ui と、読み込む smarthr-ui のバージョンで色の値が異なる場合は、後に読み込んだ CSS の値がページ全体に効きます。smarthr-ui とエディタは、どちらも最新のバージョンにそろえてください。

アプリ独自に要素へ指定するスタイル（`a { color: … }` など）は、エディタの CSS より後に読み込んでください。先に読み込むと、エディタの CSS に含まれる要素への規則で上書きされます。クラスで指定するスタイル（styled-components・Tailwind など）は影響を受けません。

`className` でエディタの見た目を上書きする場合、エディタが指定しているプロパティ（文字色・行送りなど）は、エディタの CSS より後に読み込まれる CSS で指定してください。`smarthr-ui.css` にしか無いクラスを渡しても、読み込み順によってはエディタのクラスが優先されます。

エディタの CSS には全体に効く reset（preflight）は含まれません。本体と同じプリセット（`preflight: false`）で生成しているため、要素への規則は `smarthr-ui.css` にあるものと同じです。

### Provider

翻訳・テーマ・環境（モバイル判定）は本体のものを使います。本体の `IntlProvider` と `EnvironmentProvider` の内側に置いてください。エディタ専用の Provider はありません。

```tsx
import { EnvironmentProvider, IntlProvider } from 'smarthr-ui'
import { RichTextEditor } from '@smarthr-ui/rich-text-editor'

const App = () => (
  <IntlProvider locale="ja">
    <EnvironmentProvider>
      <RichTextEditor />
    </EnvironmentProvider>
  </IntlProvider>
)
```

`EnvironmentProvider` は必須です。無いとツールバーを描画するときにエラーになります。`readOnly` や `hideToolbar` でツールバーを出していない間はエラーにならず、ツールバーを出したときに初めて起きるため、ツールバーを出さない画面でも置いてください。モバイル判定に使い、モバイルではツールバーのツールチップを描画しません。

## 開発

リポジトリルートから `pnpm rte <script>` で実行します。

lint の型チェックとテストは、本体のビルド成果物（`lib`）を参照します。本体を変更したら、先に `pnpm ui build` を実行してください。CSS のビルドは本体のプリセットをソース（`../smarthr-ui/src/smarthr-ui-preset`）から読むため、本体のビルドを必要としません。

```sh
pnpm rte lint        # eslint / knip / prettier / tsc
pnpm rte lint:tsc    # 型チェックのみ
pnpm rte exec vitest run
pnpm rte build       # ESM / CJS / 型定義 / CSS
```

Storybook は本体パッケージのものに相乗りしています。`pnpm ui dev` で起動すると、このパッケージのストーリーも表示されます。

## 既知の制約

### smarthr-ui の Dropdown の中に置いた場合

`Dropdown` の中にエディタを置くと、ツールバーで開いたドロップダウン（見出しや文字色の選択など）の中をクリックしたときに、外側の `Dropdown` が閉じます。`Dialog` の中に置いた場合は起きません。

### 動画を含む本文を古い版で開いた場合

動画を含む本文は、動画に対応した版のエディタと `RichTextViewer` で開いてください。古い版は動画を表示せず、利用者にも知らせません。古い版のエディタで開いて保存すると、動画は本文から消え、元に戻せません。`features` に `video` を入れる前に、その本文を読み書きするすべての画面でこのパッケージを更新してください。

### 幅全体の背景色を含む本文を古い版で開いた場合

幅全体の背景色（`blockBackgroundColor`）を含む本文は、この機能に対応した版のエディタと `RichTextViewer` で開いてください。古い版は背景色を表示せず、古い版のエディタで開いて保存すると背景色は消えます。`features` に `blockBackgroundColor` を入れる前に、その本文を読み書きするすべての画面でこのパッケージを更新してください。

### 翻訳

日本語以外は未翻訳で、日本語にフォールバックします。文言の差し替え口は用意していません。
