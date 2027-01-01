# smarthr-ui/autofixer-smarthr-ui-migration

smarthr-ui のバージョン間の移行を支援する自動修正ルールです。

オプションで移行元・移行先のバージョンを指定することで、該当するバージョンの変更（破壊的変更や推奨される書き方への置き換えなど）を検出し、自動修正します。

**重要:** このルールは一時的な使用を想定しています。移行完了後は無効化してください。

## 実行する順序

このルールの移行の定義（`versions/vXX-to-vYY/`）は、プロダクトにインストールされているsmarthr-uiに含まれるものが使われます。

そのため、**先にsmarthr-uiを移行先のバージョンに更新してから**、このルールを設定して自動修正を実行してください。smarthr-uiを更新する前に、インストールされているバージョンより新しいバージョンへの移行を指定すると、先にsmarthr-uiを更新するよう促すエラーが報告されます。

### 一度に移行できるのは10メジャーバージョンまで

smarthr-uiが持っている移行の定義は、**直近10メジャーバージョン分**です（例: v106 のsmarthr-uiは、v96→v97 から v105→v106 までを持っています）。それより古いバージョンからの移行を指定すると、段階的に移行するよう促すエラーが報告されます。

10メジャーバージョンより離れている場合は、途中のバージョンを経由して、次の手順を繰り返してください。

1. smarthr-uiを、現在のバージョンから10メジャーバージョン以内のバージョンに更新する
2. このルールを設定し、自動修正を実行する（例: v98 から v108 へ更新した場合は `{ "from": "98", "to": "108" }`）
3. 移行先のバージョンに到達するまで、1〜2を繰り返す

### 一度に実行できない組み合わせ

移行ルールの組み合わせによっては、10メジャーバージョン以内でも一度に実行できないことがあります。その場合、自動修正は実行されず、分割して実行する手順がエラーメッセージに表示されます。表示された手順に従って、段階的に実行してください。

現在、該当する組み合わせはありません。

検出のみのルール（サポートされているバージョンの表を参照）が報告した箇所は、各バージョンの移行ガイドに従って手動で修正してください。

## オプション

このルールは `from` と `to` オプションの指定が必須です。

```javascript
{
  "rules": {
    "smarthr-ui/autofixer-smarthr-ui-migration": ["error", { "from": "105", "to": "106" }]
  }
}
```

### 複数バージョンのスキップ

複数のバージョンをまたぐ移行も可能です（例: `100` → `103`）。この場合、存在する移行ルールを自動的に適用し、実装されていないバージョンについては警告を表示します。

```javascript
{
  "rules": {
    // 100→101と102→103のルールが適用される（101→102がない場合は警告）
    "smarthr-ui/autofixer-smarthr-ui-migration": ["error", { "from": "100", "to": "103" }]
  }
}
```

### smarthr-ui の alias を使用している場合

プロジェクトで smarthr-ui を独自のパスから re-export している場合（例: `@/components/parts/smarthr-ui`）、`smarthrUiAlias` オプションを指定すると、一部の移行ルールで alias パスからの import を検出できます。

現在、このオプションで動作が変わるのは、次の移行ルールです。

- **v98→v99**: alias パスから `useIntl` を import しているファイルが、移行の対象として検出されるようになります
- **v105→v106**: alias パスから import・re-export している、削除されたアイコンとリネームされたコンポーネントが検出されるようになります。alias パスから import している `TextLink`・`HelpLink`・`UpwardLink` の、空文字列の `href` も検出されるようになります

```typescript
// smarthrUiAlias を指定しなくても検出される
import { useIntl } from 'smarthr-ui'

// smarthrUiAlias: '@/components/parts/smarthr-ui' を指定すると検出される
import { useIntl } from '@/components/parts/smarthr-ui'
```

それ以外の移行ルールは、このオプションを指定しても動作が変わりません。

- コンポーネントの属性などを対象にする移行ルールは、JSXのコンポーネント名で判定するため、import元に関わらず検出されます
- v97→v98 の `useDevice`・`useDecorator` は、`smarthr-ui` から直接importしている場合だけ検出されます（alias パスからの import は検出されません）
- alias ファイル内のコードを書き換えるのは、v105→v106 の移行ルールだけです（alias ファイルが公開している名前を置き換えます）

#### 前提条件

alias のファイル（smarthr-ui を re-export しているファイル）かどうかの判定に、lint を実行するディレクトリの `tsconfig.json` の paths 設定（`@/*`）を使用します。

paths 設定から求めたパスに一致しない場合は、alias のパスの一部（`@/components/parts/smarthr-ui` であれば `components/parts/smarthr-ui`）がファイルのパスに含まれるかどうかでも判定します。`tsconfig.json` が無い場合や、paths 設定が無い場合は、この判定だけを行います。

そのため、paths 設定の有無に関わらず、alias と同じパスを含む別のファイル（例: `tests/components/parts/smarthr-ui.tsx`）も、alias のファイルとして扱われます。

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

#### 使用方法

```javascript
{
  "rules": {
    "smarthr-ui/autofixer-smarthr-ui-migration": [
      "error",
      {
        "from": "98",
        "to": "99",
        "smarthrUiAlias": "@/components/parts/smarthr-ui"
      }
    ]
  }
}
```

## サポートされているバージョン

各バージョンの破壊的変更の詳細と対応内容については、リンク先の移行ガイドを参照してください。直近10メジャーバージョン分より古い移行ルールは、削除しています。

| バージョン | 詳細 |
|-----------|------|
| `96` → `97` | [移行ガイド](./versions/v96-to-v97/README.md)（検出のみ） |
| `97` → `98` | [移行ガイド](./versions/v97-to-v98/README.md)（検出のみ） |
| `98` → `99` | [移行ガイド](./versions/v98-to-v99/README.md) |
| `99` → `100` | [移行ガイド](./versions/v99-to-v100/README.md) |
| `100` → `101` | [移行ガイド](./versions/v100-to-v101/README.md) |
| `101` → `102` | [移行ガイド](./versions/v101-to-v102/README.md) |
| `102` → `103` | [移行ガイド](./versions/v102-to-v103/README.md) |
| `103` → `104` | [移行ガイド](./versions/v103-to-v104/README.md)（コードの書き換え不要） |
| `104` → `105` | [移行ガイド](./versions/v104-to-v105/README.md)（コードの書き換え不要） |
| `105` → `106` | [移行ガイド](./versions/v105-to-v106/README.md) |

## 使用方法

smarthr-ui が公開する推奨設定(`smarthr-ui/eslint`)を取り込んだうえで、このルールを有効にしてください。推奨設定の取り込み方は、[smarthr-ui/eslint の README](../../README.md) を参照してください。

```javascript
// eslint.config.mjs
import smarthr from 'eslint-config-smarthr'
import smarthrUi from 'smarthr-ui/eslint'

export default [
  ...smarthr,
  smarthrUi.configs.recommended,
  {
    rules: {
      'smarthr-ui/autofixer-smarthr-ui-migration': ['error', { from: '105', to: '106' }],
    },
  },
]
```

### 推奨設定を使用せず、個別に使用する場合

```javascript
// eslint.config.mjs
import smarthrUi from 'smarthr-ui/eslint'

export default [
  {
    plugins: { 'smarthr-ui': smarthrUi },
    rules: {
      'smarthr-ui/autofixer-smarthr-ui-migration': ['error', { from: '105', to: '106' }],
    },
  },
]
```

### eslint-plugin-smarthr 経由で使用している場合

smarthr-ui が公開する推奨設定を取り込んでいないプロダクトでは、`eslint-plugin-smarthr`(6.38.0 以上 7.0.0 未満)が、このルールを `smarthr/autofixer-smarthr-ui-migration` という名前で提供しています。その場合は、ルール名を読み替えて設定してください。

## 自動修正の実行

```bash
# 自動修正を実行
eslint --fix .

# または
npm run lint:fix
```

## 移行後の対応

移行が完了したら、このルールを無効化またはオプションを更新してください:

```javascript
// eslint.config.mjs
export default [
  ...smarthr,
  smarthrUi.configs.recommended,
  {
    rules: {
      // v106 への移行完了後はコメントアウトまたは削除
      // 'smarthr-ui/autofixer-smarthr-ui-migration': ['error', { from: '105', to: '106' }],

      // v107 への移行時は、smarthr-uiを更新してから新しいオプションを設定
      // 'smarthr-ui/autofixer-smarthr-ui-migration': ['error', { from: '106', to: '107' }],
    },
  },
]
```

## 制限事項

このルールは**あくまで機械的に対応できる箇所を自動修正するもの**です。以下の点に注意してください：

### 自動修正の限界

- **100%の移行を保証するものではありません**
- 複雑なコード（変数経由での属性設定、動的な値など）は自動修正されない場合があります
- 一部のケースは検出のみでエラーを表示し、手動対応が必要です

### 独自のsmarthr-uiラッパーを持つプロジェクトでの使用

このルールは `import { Component } from 'smarthr-ui'` のように**直接smarthr-uiからインポートしているコード**を主な対象としています。

独自のsmarthr-uiラッパー（例: `@/components/parts/smarthr-ui`）を使用しているプロジェクトでは、ラッパーが属性名やコンポーネント名を変えて公開している場合、自動修正の対象にならない、または修正後にラッパー側の調整が必要になることがあります。その場合は手動で対応してください。`smarthrUiAlias` オプションで検出できる範囲については、[smarthr-ui の alias を使用している場合](#smarthr-ui-の-alias-を使用している場合)を参照してください。

### 移行完了後に必要な作業

自動修正を実行した後は、必ず以下を実施してください：

1. **手動での確認と修正**
   - 自動修正されなかったエラーを確認し、手動で対応
   - コードレビューで変更内容を確認

2. **表示確認**
   - VRT（Visual Regression Testing）での確認
   - 実際の画面で表示崩れがないか目視確認
   - 機能的に問題がないか動作確認

各バージョンの具体的な制限事項については、移行ガイドを参照してください。
