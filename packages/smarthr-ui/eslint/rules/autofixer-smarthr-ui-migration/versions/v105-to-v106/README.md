# smarthr-ui v105 → v106 移行ガイド

smarthr-ui v106 での破壊的変更に対応する移行ルールです。

## 設定

```json
{
  "rules": {
    "smarthr-ui/autofixer-smarthr-ui-migration": ["error", { "from": "105", "to": "106" }]
  }
}
```

## 対応する変更

### 1. 一部のアイコンを削除（代替あり）

以下のアイコンが削除されました。代替のアイコンに置き換えてください。

| 削除されたアイコン | 代替のアイコン |
|---|---|
| `FaChevronDownIcon` | `FaAngleDownIcon` |
| `FaChevronLeftIcon` | `FaAngleLeftIcon` |
| `FaChevronRightIcon` | `FaAngleRightIcon` |
| `FaPenIcon` | `FaPencilIcon` |
| `FaPenToSquareIcon` | `FaPencilIcon` |
| `FaUserLargeIcon` | `FaUserIcon` |

**Before:**

```tsx
import { Button, FaPenIcon } from 'smarthr-ui'

const EditButton = () => <Button prefix={<FaPenIcon />}>編集</Button>
```

**After:**

```tsx
import { Button, FaPencilIcon } from 'smarthr-ui'

const EditButton = () => <Button prefix={<FaPencilIcon />}>編集</Button>
```

**自動修正:** ✅ 可能（importと、同じファイル内で参照している箇所をまとめて置き換えます）

ただし、以下の場合は検出のみです。手動で修正してください。

- `export { FaPenIcon } from 'smarthr-ui'` のように、importせずにre-exportしている場合
- 代替のアイコンと同じ名前の、別の変数やimportがファイル内にある場合

アイコンの形が変わるため、置き換え後に表示を確認してください。

### 2. `FaFloppyDiskIcon` を削除（代替なし）

代替のアイコンはありません。別のアイコンを使用するか、アイコンを使わない表現に変更してください。

**自動修正:** ❌ 検出のみ

## 検出できないケース

以下は検出されません。該当する場合は、手動で修正してください。

- `import * as UI from 'smarthr-ui'` のように名前空間としてimportし、`<UI.FaPenIcon />` のように使用している場合
- smarthr-uiを独自のパスからre-exportしていて、`smarthrUiAlias` オプションを指定していない場合（[smarthr-ui の alias を使用している場合](../../README.md#smarthr-ui-の-alias-を使用している場合)を参照）

## escape hatch className の変更はありません

`smarthr-ui-` で始まる className に変更はありません。CSS/SCSS/styled-components の修正は不要です。

## 参考

- [smarthr-ui v106.0.0 リリースノート](https://github.com/kufu/smarthr-ui/releases/tag/smarthr-ui-v106.0.0)
