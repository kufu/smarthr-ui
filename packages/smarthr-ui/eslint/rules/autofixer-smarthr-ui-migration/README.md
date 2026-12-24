# smarthr/autofixer-smarthr-ui-migration

smarthr-ui のバージョン間の移行を支援する自動修正ルールです。

オプションで移行元・移行先のバージョンを指定することで、該当するバージョンの変更（破壊的変更や推奨される書き方への置き換えなど）を検出し、自動修正します。

**重要:** このルールは一時的な使用を想定しています。移行完了後は無効化してください。

## 実行する順序

このルールの移行の定義（`versions/vXX-to-vYY/`）は、プロダクトにインストールされているsmarthr-uiに含まれるものが使われます。

そのため、**先にsmarthr-uiを移行先のバージョンに更新してから**、このルールを設定して自動修正を実行してください。smarthr-uiを更新する前に、インストールされているバージョンより新しいバージョンへの移行を指定すると、先にsmarthr-uiを更新するよう促すエラーが報告されます。

### 一度に移行できるのは10メジャーバージョンまで

smarthr-uiが持っている移行の定義は、**直近10メジャーバージョン分**です（例: v105 のsmarthr-uiは、v95→v96 から v104→v105 までを持っています）。それより古いバージョンからの移行を指定すると、段階的に移行するよう促すエラーが報告されます。

10メジャーバージョンより離れている場合は、途中のバージョンを経由して、次の手順を繰り返してください。

1. smarthr-uiを、現在のバージョンから10メジャーバージョン以内のバージョンに更新する
2. このルールを設定し、自動修正を実行する（例: v98 から v108 へ更新した場合は `{ "from": "98", "to": "108" }`）
3. 移行先のバージョンに到達するまで、1〜2を繰り返す

### 一度に実行できない組み合わせ

移行ルールの組み合わせによっては、10メジャーバージョン以内でも一度に実行できないことがあります。その場合、自動修正は実行されず、分割して実行する手順がエラーメッセージに表示されます。表示された手順に従って、段階的に実行してください。

現在は、v95→v96 と v96→v97 を同時に実行できません（v96→v97 が検出のみのルールのため）。たとえば v95 から v105 へ移行する場合は、次のように分けて実行します。

1. `{ "from": "95", "to": "96" }` を設定し、自動修正を実行する
2. `{ "from": "96", "to": "105" }` を設定し、自動修正を実行する

検出のみのルール（サポートされているバージョンの表を参照）が報告した箇所は、各バージョンの移行ガイドに従って手動で修正してください。

## オプション

このルールは `from` と `to` オプションの指定が必須です。

```javascript
{
  "rules": {
    "smarthr/autofixer-smarthr-ui-migration": ["error", { "from": "104", "to": "105" }]
  }
}
```

### 複数バージョンのスキップ

複数のバージョンをまたぐ移行も可能です（例: `100` → `103`）。この場合、存在する移行ルールを自動的に適用し、実装されていないバージョンについては警告を表示します。

```javascript
{
  "rules": {
    // 100→101と102→103のルールが適用される（101→102がない場合は警告）
    "smarthr/autofixer-smarthr-ui-migration": ["error", { "from": "100", "to": "103" }]
  }
}
```

### smarthr-ui の alias を使用している場合

プロジェクトで smarthr-ui を独自のパスから re-export している場合（例: `@/components/parts/smarthr-ui`）、`smarthrUiAlias` オプションを指定することで、alias ファイル内のコンポーネント定義も自動修正の対象になります。

#### 前提条件

このオプションを使用するには、`tsconfig.json` で paths 設定が必要です：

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
    "smarthr/autofixer-smarthr-ui-migration": [
      "error",
      {
        "from": "97",
        "to": "98",
        "smarthrUiAlias": "@/components/parts/smarthr-ui"
      }
    ]
  }
}
```

#### 動作

このオプションを指定すると、以下が検出の対象になります。

1. **`smarthr-ui` からの直接 import**（`smarthrUiAlias` 指定に関わらず常に対象）
   ```typescript
   import { useDevice } from 'smarthr-ui'
   ```

2. **alias パスからの import**（`smarthr-ui` からの import と同じように扱われます）
   ```typescript
   import { useDevice } from '@/components/parts/smarthr-ui'
   ```

3. **alias ファイル内のコード**（`smarthrUiAlias` で指定されたパス配下のファイル）

具体的に何が検出・自動修正されるかは、バージョンごとの移行ガイドを参照してください。

#### alias ファイルとして扱われる範囲

`smarthrUiAlias` で指定されたパス配下のすべてのファイルが対象になります。

**ディレクトリ形式:**
```
@/components/parts/smarthr-ui/
├── index.tsx               # ✅ 対象
├── ActionDialog.tsx        # ✅ 対象
└── dialogs/
    └── MessageDialog.tsx   # ✅ 対象（サブディレクトリも含む）
```

**単一ファイル形式:**
```
@/components/parts/smarthr-ui.tsx   # ✅ 対象
```

## サポートされているバージョン

各バージョンの破壊的変更の詳細と対応内容については、リンク先の移行ガイドを参照してください。直近10メジャーバージョン分より古い移行ルールは、削除しています。

| バージョン | 詳細 |
|-----------|------|
| `95` → `96` | [移行ガイド](./versions/v95-to-v96/README.md) |
| `96` → `97` | [移行ガイド](./versions/v96-to-v97/README.md)（検出のみ） |
| `97` → `98` | [移行ガイド](./versions/v97-to-v98/README.md)（検出のみ） |
| `98` → `99` | [移行ガイド](./versions/v98-to-v99/README.md) |
| `99` → `100` | [移行ガイド](./versions/v99-to-v100/README.md) |
| `100` → `101` | [移行ガイド](./versions/v100-to-v101/README.md) |
| `101` → `102` | [移行ガイド](./versions/v101-to-v102/README.md) |
| `102` → `103` | [移行ガイド](./versions/v102-to-v103/README.md) |
| `103` → `104` | [移行ガイド](./versions/v103-to-v104/README.md)（コードの書き換え不要） |
| `104` → `105` | [移行ガイド](./versions/v104-to-v105/README.md)（コードの書き換え不要） |

## 使用方法

### eslint-config-smarthr を使用している場合

`.eslintrc.js` または `eslint.config.js` でルールを有効化してください:

```javascript
module.exports = {
  extends: ['smarthr'],
  rules: {
    'smarthr/autofixer-smarthr-ui-migration': ['error', { from: '104', to: '105' }],
  },
}
```

### 個別に使用する場合

```javascript
module.exports = {
  plugins: ['smarthr'],
  rules: {
    'smarthr/autofixer-smarthr-ui-migration': ['error', { from: '104', to: '105' }],
  },
}
```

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
module.exports = {
  extends: ['smarthr'],
  rules: {
    // v105 への移行完了後はコメントアウトまたは削除
    // 'smarthr/autofixer-smarthr-ui-migration': ['error', { from: '104', to: '105' }],

    // v106 への移行時は、smarthr-uiを更新してから新しいオプションを設定
    // 'smarthr/autofixer-smarthr-ui-migration': ['error', { from: '105', to: '106' }],
  },
}
```

## 制限事項

このルールは**あくまで機械的に対応できる箇所を自動修正するもの**です。以下の点に注意してください：

### 自動修正の限界

- **100%の移行を保証するものではありません**
- 複雑なコード（変数経由での属性設定、動的な値など）は自動修正されない場合があります
- 一部のケースは検出のみでエラーを表示し、手動対応が必要です

### 独自のsmarthr-uiラッパーを持つプロジェクトでの使用

このルールは `import { Component } from 'smarthr-ui'` のように**直接smarthr-uiからインポートしているコード**を主な対象としています。

独自のsmarthr-uiラッパー（例: `@/components/parts/smarthr-ui`）を使用しているプロジェクトでは、`smarthrUiAlias` オプションを指定してください。ただし、ラッパーが属性名やコンポーネント名を変えて公開している場合は、自動修正の対象にならない、または修正後にラッパー側の調整が必要になることがあります。その場合は手動で対応してください。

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
